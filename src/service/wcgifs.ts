import { WebcoreB64GifAccess, WebcoreGifAccess, WebcoreGifBase64Entries, WebcoreGifEntry, WebcoreGifHandle, WebcoreGifMetadataEntries } from "../types";
import { EncodedGifIndexJson, GifIndexJson } from "../webcore";
import { WC_encodedGifs, WC_gifs, WC_globalThis, WebcoreError } from "../help";

/**
 * local GIF lookup service
 **/
export class WebcoreGifLookupService {
    /**
     * the `globalThis` property key for this class's instance
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode instance} instead
     */
    private static readonly KEY: symbol = Symbol.for("@5nkr/webcore::gif_lookup_service");

    /**
     * gets the instance for this class
     *
     * @return this class's instance
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode getInstance} instead
     */
    public static _getInstance(): WebcoreGifLookupService {
        const glob = globalThis as unknown as Record<symbol, WebcoreGifLookupService | undefined>;
        return (glob[this.KEY] ??= new WebcoreGifLookupService());
    }

    /**
     * the local instance for this class
     **/
    private static instance: WebcoreGifLookupService;

    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    public static getInstance(): WebcoreGifLookupService {
        return (this.instance ??= new WebcoreGifLookupService());
    }

    /**
     * the gif metadata entries
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode metadataEntries} instead
     **/
    private readonly access: WebcoreGifAccess;
    /**
     * the base64 gif entries
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode encodedEntries} instead
     **/
    private readonly base64Access: WebcoreB64GifAccess;

    /**
     * the metadata entries
     **/
    private readonly metadataEntries: WebcoreGifMetadataEntries;
    /**
     * the base64 encoded entries
     **/
    private readonly encodedEntries: WebcoreGifBase64Entries;

    /**
     * instance constructor
     **/
    private constructor() {
        this.access = JSON.parse(JSON.stringify(GifIndexJson)) as WebcoreGifAccess;
        this.base64Access = JSON.parse(JSON.stringify(EncodedGifIndexJson)) as WebcoreB64GifAccess;

        this.metadataEntries = WC_gifs;
        this.encodedEntries = WC_encodedGifs;
    }

    /**
     * gets metadata for a specified GIF
     *
     * @param name the GIF name
     *
     * @return the specified GIFs metadata or `undefined` if no GIF with the specified name exists
     **/
    public metadata(name: WebcoreGifHandle): WebcoreGifEntry | undefined {
        return this.db(name);
    }

    /**
     * gets encoded base64 string for a specified GIF
     *
     * @param name the GIF name
     * @param raw whether to only get the raw encoded base64 string
     *
     * @return the specified GIFs encoded base64 blob string or `undefined` if no GIF with the specified name exists
     **/
    public base64(name: WebcoreGifHandle, raw?: boolean): string | undefined {
        const db: string | undefined = this.b64db(name);
        if (!db) return undefined;
        if (typeof raw !== "undefined" && raw) return db;
        return `data:image/gif;base64,${db}`;
    }

    /**
     * creates a {@linkcode HTMLImageElement} with the specified GIF
     *
     * @param name the GIF name
     * @param transformCallbackFn custom HTML transformation callback
     *
     * @return a new {@linkcode HTMLImageElement} with the specified GIF or undefined if no GIF with the specified name exists
     *
     * @throws WebcoreError if no {@linkcode globalThis} is present or if webcore is called from an incompatible langauge or environment
     *
     * @see WebcoreGifLookupService#html
     **/
    public htmlResloved(name: WebcoreGifHandle, transformCallbackFn?: (imgElement: HTMLImageElement) => void): HTMLImageElement | undefined {
        if (WC_globalThis && WC_globalThis.document) {
            return this.html(name, WC_globalThis.document, transformCallbackFn);
        }
        throw new WebcoreError("no document instance located. attach your document instance to globalThis.document",);
    }

    /**
     * gets the specified GIF as an {@linkcode HTMLImageElement}
     *
     * @param name the GIF name
     * @param document the custom {@linkcode Document} from your environment
     * @param transformCallbackFn custom HTML transformation callback
     *
     * @return a new {@linkcode HTMLImageElement} with the specified GIF or undefined if no GIF with the specified name exists
     **/
    public html(name: WebcoreGifHandle, document: Document, transformCallbackFn?: (imgElement: HTMLImageElement) => void): HTMLImageElement | undefined {
        const b64: string | undefined = this.base64(name);
        if (b64) {
            const img: HTMLImageElement = document.createElement("img");
            img.src = b64;
            img.alt = `webcore:${name}`;
            img.title = img.alt;
            if (transformCallbackFn) {
                transformCallbackFn(img);
            }
            return img;
        }
        return undefined;
    }

    /**
     * internal function for database searching
     *
     * @see {@linkcode metadata}
     **/
    private db(name: WebcoreGifHandle): WebcoreGifEntry | undefined {
        if (typeof name !== "string") {
            console.error(`gif name must be a string`);
            return undefined;
        }
        const entry: WebcoreGifEntry | undefined = this.metadataEntries[name];
        if (!entry) {
            console.error(`could not find webcore gif with name '${name}'`);
            return undefined;
        }
        return entry;
    }

    /**
     * internal function for encoded base64 database searching
     *
     * @see {@linkcode base64}
     **/
    private b64db(name: WebcoreGifHandle): string | undefined {
        if (typeof name !== "string") {
            console.error(`gif name must be a string`);
            return undefined;
        }
        const entry: string | undefined = this.encodedEntries[name];
        if (!entry) {
            console.error(`could not find webcore gif with name '${name}'`);
            return undefined;
        }
        return entry;
    }
}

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
    static KEY = Symbol.for("@5nkr/webcore::gif_lookup_service");
    /**
     * gets the instance for this class
     *
     * @return this class's instance
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode getInstance} instead
     */
    static _getInstance() {
        const glob = globalThis;
        return (glob[this.KEY] ??= new WebcoreGifLookupService());
    }
    /**
     * the local instance for this class
     **/
    static instance;
    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    static getInstance() {
        return (this.instance ??= new WebcoreGifLookupService());
    }
    /**
     * the gif metadata entries
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode metadataEntries} instead
     **/
    access;
    /**
     * the base64 gif entries
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode encodedEntries} instead
     **/
    base64Access;
    /**
     * the metadata entries
     **/
    metadataEntries;
    /**
     * the base64 encoded entries
     **/
    encodedEntries;
    /**
     * instance constructor
     **/
    constructor() {
        this.access = JSON.parse(JSON.stringify(GifIndexJson));
        this.base64Access = JSON.parse(JSON.stringify(EncodedGifIndexJson));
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
    metadata(name) {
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
    base64(name, raw) {
        const db = this.b64db(name);
        if (!db)
            return undefined;
        if (typeof raw !== "undefined" && raw)
            return db;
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
    htmlResloved(name, transformCallbackFn) {
        if (WC_globalThis && WC_globalThis.document) {
            return this.html(name, WC_globalThis.document, transformCallbackFn);
        }
        throw new WebcoreError("no document instance located. attach your document instance to globalThis.document");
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
    html(name, document, transformCallbackFn) {
        const b64 = this.base64(name);
        if (b64) {
            const img = document.createElement("img");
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
    db(name) {
        if (typeof name !== "string") {
            console.error(`gif name must be a string`);
            return undefined;
        }
        const entry = this.metadataEntries[name];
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
    b64db(name) {
        if (typeof name !== "string") {
            console.error(`gif name must be a string`);
            return undefined;
        }
        const entry = this.encodedEntries[name];
        if (!entry) {
            console.error(`could not find webcore gif with name '${name}'`);
            return undefined;
        }
        return entry;
    }
}

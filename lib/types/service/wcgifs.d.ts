import { WebcoreGifEntry, WebcoreGifHandle } from "../types";
/**
 * local GIF lookup service
 **/
export declare class WebcoreGifLookupService {
    /**
     * the `globalThis` property key for this class's instance
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode instance} instead
     */
    private static readonly KEY;
    /**
     * gets the instance for this class
     *
     * @return this class's instance
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode getInstance} instead
     */
    static _getInstance(): WebcoreGifLookupService;
    /**
     * the local instance for this class
     **/
    private static instance;
    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    static getInstance(): WebcoreGifLookupService;
    /**
     * the gif metadata entries
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode metadataEntries} instead
     **/
    private readonly access;
    /**
     * the base64 gif entries
     *
     * @deprecated marked for removal in `1.2.0+`
     * @deprecated use {@linkcode encodedEntries} instead
     **/
    private readonly base64Access;
    /**
     * the metadata entries
     **/
    private readonly metadataEntries;
    /**
     * the base64 encoded entries
     **/
    private readonly encodedEntries;
    /**
     * instance constructor
     **/
    private constructor();
    /**
     * gets metadata for a specified GIF
     *
     * @param name the GIF name
     *
     * @return the specified GIFs metadata or `undefined` if no GIF with the specified name exists
     **/
    metadata(name: WebcoreGifHandle): WebcoreGifEntry | undefined;
    /**
     * gets encoded base64 string for a specified GIF
     *
     * @param name the GIF name
     * @param raw whether to only get the raw encoded base64 string
     *
     * @return the specified GIFs encoded base64 blob string or `undefined` if no GIF with the specified name exists
     **/
    base64(name: WebcoreGifHandle, raw?: boolean): string | undefined;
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
    htmlResloved(name: WebcoreGifHandle, transformCallbackFn?: (imgElement: HTMLImageElement) => void): HTMLImageElement | undefined;
    /**
     * gets the specified GIF as an {@linkcode HTMLImageElement}
     *
     * @param name the GIF name
     * @param document the custom {@linkcode Document} from your environment
     * @param transformCallbackFn custom HTML transformation callback
     *
     * @return a new {@linkcode HTMLImageElement} with the specified GIF or undefined if no GIF with the specified name exists
     **/
    html(name: WebcoreGifHandle, document: Document, transformCallbackFn?: (imgElement: HTMLImageElement) => void): HTMLImageElement | undefined;
    /**
     * internal function for database searching
     *
     * @see {@linkcode metadata}
     **/
    private db;
    /**
     * internal function for encoded base64 database searching
     *
     * @see {@linkcode base64}
     **/
    private b64db;
}

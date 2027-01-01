import { GifCitiesLookupService } from "./service/gifcities";
import { GlitterGraphicsLookupService } from "./service/glittergfx";
import { WebcoreGifLookupService } from "./service/wcgifs";
import { WebcoreGifBase64Entries, WebcoreGifEntry, WebcoreGifHandle, WebcoreGifMetadataEntries } from "./types";
/**
 * locally sourced GIF metadata entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_gifs} instead
 **/
export declare const GifIndexJson: any;
/**
 * locally sourced encoded base64 GIF entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_encodedGifs} instead
 **/
export declare const EncodedGifIndexJson: any;
/**
 * locally sourced GIF metadata entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_gifs} instead
 **/
export declare const RawGifs: Array<WebcoreGifEntry>;
/**
 * locally sourced encoded base64 GIF entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_encodedGifs} instead
 **/
export declare const RawEncodedGifs: Record<WebcoreGifHandle, string>;
/**
 * webcore's entrypoint class
 **/
export declare class Webcore {
    private constructor();
    /**
     * the local GIF lookup service
     *
     * use this for accessing locally sourced GIFs
     **/
    static readonly GIFS: WebcoreGifLookupService;
    /**
     * the GIF cities lookup service
     *
     * use this to search for GIFs on [gifcities.org](https://gifcities.org)
     **/
    static readonly GIF_CITIES: GifCitiesLookupService;
    /**
     * the glitter graphics lookup service
     *
     * use this to search for GIFs on [glitter-graphics.com](https://www.glitter-graphics.com)
     **/
    static glitterGraphics(endpointUrl: string): GlitterGraphicsLookupService;
    static resolved(): ResolvedWebcoreData;
}
/**
 * existing webcore data
 **/
declare class ResolvedWebcoreData {
    /**
     * @see {@linkcode WC_globalThis}
     **/
    globalThis(): typeof globalThis;
    /**
     * @see {@linkcode WC_safeFetch}
     **/
    safeFetch(endpoint: string): Promise<Response>;
    /**
     * @see {@linkcode WC_gifs}
     **/
    gifs(): WebcoreGifMetadataEntries;
    /**
     * @see {@linkcode WC_encodedGifs}
     **/
    encodedGifs(): WebcoreGifBase64Entries;
}
export {};

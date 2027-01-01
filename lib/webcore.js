import { GifCitiesLookupService } from "./service/gifcities";
import { GlitterGraphicsLookupService } from "./service/glittergfx";
import { WebcoreGifLookupService } from "./service/wcgifs";
import { WC_encodedGifs, WC_gifs, WC_globalThis, WC_safeFetch } from "./help";
/**
 * locally sourced GIF metadata entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_gifs} instead
 **/
export const GifIndexJson = [];
/**
 * locally sourced encoded base64 GIF entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_encodedGifs} instead
 **/
export const EncodedGifIndexJson = [];
/**
 * locally sourced GIF metadata entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_gifs} instead
 **/
export const RawGifs = GifIndexJson;
/**
 * locally sourced encoded base64 GIF entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_encodedGifs} instead
 **/
export const RawEncodedGifs = EncodedGifIndexJson;
/**
 * webcore's entrypoint class
 **/
export class Webcore {
    constructor() {
    }
    /**
     * the local GIF lookup service
     *
     * use this for accessing locally sourced GIFs
     **/
    static GIFS = WebcoreGifLookupService.getInstance();
    /**
     * the GIF cities lookup service
     *
     * use this to search for GIFs on [gifcities.org](https://gifcities.org)
     **/
    static GIF_CITIES = GifCitiesLookupService.getInstance();
    /**
     * the glitter graphics lookup service
     *
     * use this to search for GIFs on [glitter-graphics.com](https://www.glitter-graphics.com)
     **/
    static glitterGraphics(endpointUrl) {
        return GlitterGraphicsLookupService.getInstance(endpointUrl);
    }
    static resolved() {
        return new ResolvedWebcoreData();
    }
}
/**
 * existing webcore data
 **/
class ResolvedWebcoreData {
    /**
     * @see {@linkcode WC_globalThis}
     **/
    globalThis() {
        return WC_globalThis;
    }
    /**
     * @see {@linkcode WC_safeFetch}
     **/
    safeFetch(endpoint) {
        return WC_safeFetch(endpoint);
    }
    /**
     * @see {@linkcode WC_gifs}
     **/
    gifs() {
        return WC_gifs;
    }
    /**
     * @see {@linkcode WC_encodedGifs}
     **/
    encodedGifs() {
        return WC_encodedGifs;
    }
}

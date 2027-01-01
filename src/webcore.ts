import { GifCitiesLookupService } from "./service/gifcities";
import { GlitterGraphicsLookupService } from "./service/glittergfx";
import { WebcoreGifLookupService } from "./service/wcgifs";
import { WebcoreGifBase64Entries, WebcoreGifEntry, WebcoreGifHandle, WebcoreGifMetadataEntries } from "./types";
import { WC_encodedGifs, WC_gifs, WC_globalThis, WC_safeFetch } from "./help";

/**
 * locally sourced GIF metadata entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_gifs} instead
 **/
export const GifIndexJson: any = [];
/**
 * locally sourced encoded base64 GIF entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_encodedGifs} instead
 **/
export const EncodedGifIndexJson: any = [];
/**
 * locally sourced GIF metadata entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_gifs} instead
 **/
export const RawGifs: Array<WebcoreGifEntry> = GifIndexJson as Array<WebcoreGifEntry>;
/**
 * locally sourced encoded base64 GIF entries
 *
 * @deprecated marked for removal in `1.2.0+`
 * @deprecated use {@link WC_encodedGifs} instead
 **/
export const RawEncodedGifs: Record<WebcoreGifHandle, string> = EncodedGifIndexJson as Record<WebcoreGifHandle, string>;

/**
 * webcore's entrypoint class
 **/
export class Webcore {
    private constructor() {
    }
    /**
     * the local GIF lookup service
     *
     * use this for accessing locally sourced GIFs
     **/
    public static readonly GIFS: WebcoreGifLookupService = WebcoreGifLookupService.getInstance();
    /**
     * the GIF cities lookup service
     *
     * use this to search for GIFs on [gifcities.org](https://gifcities.org)
     **/
    public static readonly GIF_CITIES: GifCitiesLookupService = GifCitiesLookupService.getInstance();
    /**
     * the glitter graphics lookup service
     *
     * use this to search for GIFs on [glitter-graphics.com](https://www.glitter-graphics.com)
     **/
    public static glitterGraphics(endpointUrl: string): GlitterGraphicsLookupService {
        return GlitterGraphicsLookupService.getInstance(endpointUrl);
    }

    public static resolved(): ResolvedWebcoreData {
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
    public globalThis() {
        return WC_globalThis;
    }

    /**
     * @see {@linkcode WC_safeFetch}
     **/
    public safeFetch(endpoint: string): Promise<Response> {
        return WC_safeFetch(endpoint);
    }

    /**
     * @see {@linkcode WC_gifs}
     **/
    public gifs(): WebcoreGifMetadataEntries {
        return WC_gifs;
    }

    /**
     * @see {@linkcode WC_encodedGifs}
     **/
    public encodedGifs(): WebcoreGifBase64Entries {
        return WC_encodedGifs;
    }
}

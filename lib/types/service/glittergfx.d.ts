import { GlitterGraphicsEntry } from "../types";
import { WebcoreSearchResults } from "../help";
/**
 * the glitter graphics lookup service class
 **/
export declare class GlitterGraphicsLookupService {
    /**
     * the local instance for this class
     **/
    private static instance;
    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    static getInstance(endpointUrl: string): GlitterGraphicsLookupService;
    private readonly endpointUrl;
    private readonly imgCdnUrl;
    private readonly searchQueryParam;
    private constructor();
    search(query: string): Promise<WebcoreSearchResults<GlitterGraphicsEntry>>;
}

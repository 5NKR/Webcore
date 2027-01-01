import { WebcoreSearchResults } from "../help";
import { GifCitiesEntry } from "../types";
/**
 * the gifcities lookup service class
 **/
export declare class GifCitiesLookupService {
    /**
     * the local instance for this class
     **/
    private static instance;
    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    static getInstance(): GifCitiesLookupService;
    private readonly apiUrl;
    private readonly archiveOrgUrl;
    private readonly fileParam;
    private readonly searchQueryParam;
    private constructor();
    search(query: string): Promise<WebcoreSearchResults<GifCitiesEntry>>;
}

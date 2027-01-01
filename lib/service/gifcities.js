import { WC_globalThis, WC_safeFetch, WebcoreError, WebcoreSearchResults } from "../help";
/**
 * the gifcities lookup service class
 **/
export class GifCitiesLookupService {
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
        return (this.instance ??= new GifCitiesLookupService());
    }
    apiUrl;
    archiveOrgUrl;
    fileParam;
    searchQueryParam;
    constructor() {
        this.apiUrl = "https://gifcities.archive.org/api/v1";
        this.archiveOrgUrl = "https://web.archive.org/web";
        this.fileParam = "if_";
        this.searchQueryParam = "gifsearch?q=";
    }
    async search(query) {
        if (!query)
            throw new WebcoreError("invalid query provided: {}", query);
        if (WC_globalThis) {
            const response = await WC_safeFetch(`${this.apiUrl}/${this.searchQueryParam}${encodeURIComponent(query)}`);
            const entries = (await response.json());
            return new WebcoreSearchResults(entries.map((entry) => {
                const pieces = entry.gif.split("/");
                pieces[0] += this.fileParam;
                entry.gif = `${this.archiveOrgUrl}/${pieces.join("/")}`;
                return entry;
            }));
        }
        return WebcoreSearchResults.noResults();
    }
}

import { WC_globalThis, WC_safeFetch, WebcoreError, WebcoreSearchResults } from "../help";
import { GifCitiesEntry } from "../types";

/**
 * the gifcities lookup service class
 **/
export class GifCitiesLookupService {
    /**
     * the local instance for this class
     **/
    private static instance: GifCitiesLookupService;

    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    public static getInstance(): GifCitiesLookupService {
        return (this.instance ??= new GifCitiesLookupService());
    }

    private readonly apiUrl: string;
    private readonly archiveOrgUrl: string;
    private readonly fileParam: string;
    private readonly searchQueryParam: string;

    private constructor() {
        this.apiUrl = "https://gifcities.archive.org/api/v1";
        this.archiveOrgUrl = "https://web.archive.org/web";
        this.fileParam = "if_";
        this.searchQueryParam = "gifsearch?q=";
    }

    public async search(query: string): Promise<WebcoreSearchResults<GifCitiesEntry>> {
        if (!query) throw new WebcoreError("invalid query provided: {}", query);
        if (WC_globalThis) {
            const response: Response = await WC_safeFetch(`${this.apiUrl}/${this.searchQueryParam}${encodeURIComponent(query)}`);
            const entries: Array<GifCitiesEntry> = (await response.json()) as Array<GifCitiesEntry>;
            return new WebcoreSearchResults<GifCitiesEntry>(
                    entries.map((entry: GifCitiesEntry): GifCitiesEntry => {
                        const pieces: string[] = entry.gif.split("/");
                        pieces[0] += this.fileParam;
                        entry.gif = `${this.archiveOrgUrl}/${pieces.join("/")}`;
                        return entry;
                    })
            );
        }
        return WebcoreSearchResults.noResults();
    }
}

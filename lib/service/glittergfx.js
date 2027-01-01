import { WC_globalThis, WC_safeFetch, WebcoreSearchResults } from "../help";
/**
 * the glitter graphics lookup service class
 **/
export class GlitterGraphicsLookupService {
    /**
     * the local instance for this class
     **/
    static instance;
    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    static getInstance(endpointUrl) {
        return (this.instance ??= new GlitterGraphicsLookupService(endpointUrl));
    }
    endpointUrl;
    imgCdnUrl;
    searchQueryParam;
    constructor(endpointUrl) {
        this.endpointUrl = endpointUrl;
        this.imgCdnUrl = "https://img.glittergfx.com";
        this.searchQueryParam = "search?tags=";
    }
    async search(query) {
        if (!query) {
            return WebcoreSearchResults.noResults();
        }
        const results = new Array();
        if (WC_globalThis && WC_globalThis.window) {
            const response = await WC_safeFetch(`${this.endpointUrl}/${this.searchQueryParam}${encodeURIComponent(query)}`);
            const entries = Array.from(new WC_globalThis.window.DOMParser()
                .parseFromString(await response.text(), "text/html")
                .querySelectorAll("a.graphic-link")
                .values());
            for (let i = 0; i < entries.length; i++) {
                const entry = entries[i];
                if (!entry.hasChildNodes()) {
                    continue;
                }
                results.push({
                    id: i,
                    alt: entry.children[0].alt,
                    href: `${this.imgCdnUrl}${entry.getAttribute("href")}.gif`
                });
            }
        }
        return new WebcoreSearchResults(results);
    }
}

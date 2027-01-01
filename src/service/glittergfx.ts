import { GlitterGraphicsEntry } from "../types";
import { WC_globalThis, WC_safeFetch, WebcoreSearchResults } from "../help";

/**
 * the glitter graphics lookup service class
 **/
export class GlitterGraphicsLookupService {
    /**
     * the local instance for this class
     **/
    private static instance: GlitterGraphicsLookupService;

    /**
     * gets the local instance for this class
     *
     * @return this class's local instance
     **/
    public static getInstance(endpointUrl: string): GlitterGraphicsLookupService {
        return (this.instance ??= new GlitterGraphicsLookupService(endpointUrl));
    }

    private readonly endpointUrl: string;
    private readonly imgCdnUrl: string;
    private readonly searchQueryParam: string;

    private constructor(endpointUrl: string) {
        this.endpointUrl = endpointUrl;
        this.imgCdnUrl = "https://img.glittergfx.com";
        this.searchQueryParam = "search?tags=";
    }

    public async search(query: string): Promise<WebcoreSearchResults<GlitterGraphicsEntry>> {
        if (!query) {
            return WebcoreSearchResults.noResults();
        }
        const results: GlitterGraphicsEntry[] = new Array<GlitterGraphicsEntry>();
        if (WC_globalThis && WC_globalThis.window) {
            const response: Response = await WC_safeFetch(`${this.endpointUrl}/${this.searchQueryParam}${encodeURIComponent(query)}`);
            const entries: Array<Element> = Array.from<Element>(
                    new WC_globalThis.window.DOMParser()
                            .parseFromString(await response.text(), "text/html")
                            .querySelectorAll("a.graphic-link")
                            .values()
            );
            for (let i: number = 0; i < entries.length; i++) {
                const entry: Element = entries[i]!;
                if (!entry.hasChildNodes()) {
                    continue;
                }
                results.push(
                        {
                            id: i,
                            alt: (entry.children[0]! as HTMLImageElement).alt,
                            href: `${this.imgCdnUrl}${entry.getAttribute("href")}.gif`
                        }
                );
            }
        }
        return new WebcoreSearchResults<GlitterGraphicsEntry>(results);
    }
}

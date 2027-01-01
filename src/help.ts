import { WebcoreBinAccess, WebcoreGifBase64Entries, WebcoreGifMetadataEntries } from "./types";

/**
 * immutable {@linkcode globalThis} property
 **/
export const WC_globalThis = globalThis;

/**
 * error handled wrapper for the {@linkcode fetch} function
 *
 * @param endpoint the URL to fetch
 *
 * @return a validated response promise
 **/
export const WC_safeFetch: (endpoint: string) => Promise<Response> = async (endpoint: string): Promise<Response> => {
    if (typeof endpoint !== 'undefined') {
        if (WC_globalThis) {
            const response: Response = await WC_globalThis.fetch(endpoint);
            if (response.ok) {
                return response;
            }
            throw new WebcoreError(
                    `could not fetch '{}': {} ({})`,
                    endpoint,
                    response.statusText,
                    response.status,
            );
        }
    }
    throw new WebcoreError('endpoint must be defined');
};

export const WC_binFile: () => Promise<WebcoreBinAccess> = async (): Promise<WebcoreBinAccess> => {
    async function pipe(data: Uint8Array, stream: GenericTransformStream): Promise<Uint8Array> {
        const response: Response = new Response(new Blob([data as BufferSource]).stream().pipeThrough(stream));

        return new Uint8Array(await response.arrayBuffer());
    }

    const headers: Uint8Array = new Uint8Array([0x4a, 0x42, 0x4e, 0x31]);
    const url = new URL('./bin/webcore.bin', import.meta.url);
    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(`couldn't fetch webcore.bin: ${res.statusText}`);
    }

    const bin: Uint8Array = new Uint8Array(await res.arrayBuffer());

    if (!headers.every((entry: number, index: number): boolean => bin[index] === entry)) {
        console.error('not a binary file');
    }

    const json: Uint8Array = await pipe(
            bin.slice(headers.length),
            new DecompressionStream('deflate-raw')
    );

    return JSON.parse(new TextDecoder().decode(json)) as WebcoreBinAccess;
};

/**
 * locally sourced GIF metadata entries
 **/
export const WC_gifs: WebcoreGifMetadataEntries = (await WC_binFile())['Metadata'] as WebcoreGifMetadataEntries;

/**
 * locally sourced encoded base64 GIF entries
 **/
export const WC_encodedGifs: WebcoreGifBase64Entries = (await WC_binFile())['Base64'] as WebcoreGifBase64Entries;

/**
 * custom error class with a c-like message formatter
 **/
export class WebcoreError extends Error {
    /**
     * c-like message formatter for error messages
     *
     * @param msg the message template
     * @param args the args to replace message template vars with
     *
     * @return the formatted string
     */
    static fmt(msg: string, args: any[]): string {
        if (!msg.includes('{}')) return msg;
        let i: number = 0;
        return msg.replace(/{}/g, (match: string): string => {
            const formatted: any =
                    typeof args[i] !== 'undefined' ? args[i] : match;
            i++;
            return formatted;
        });
    }

    /**
     * instance constructor
     *
     * @param message the message template
     * @param args the args to replace message template vars with
     **/
    public constructor(message: string, ...args: any[]) {
        super(WebcoreError.fmt(message, args));
    }
}

/**
 * HTTP response search result wrapper
 **/
export class WebcoreSearchResults<T> implements Iterable<T> {
    /**
     * an empty placeholder instance for no search results
     *
     * @returns a new {@linkcode WebcoreSearchResults} instance with no entries
     **/
    public static noResults<T>(): WebcoreSearchResults<T> {
        return new WebcoreSearchResults(Array.of<T>());
    }

    /**
     * the search results array
     **/
    private readonly entries: Array<T>;

    /**
     * instance constructor
     *
     * @returns a new {@linkcode WebcoreSearchResults} instance
     **/
    public constructor(entries: Array<T>) {
        this.entries = entries;
    }

    /**
     * gets a search result entry by its index
     *
     * @param index the index of the search result entry
     *
     * @return the search result entry at the index or undefined if no entry exists
     **/
    public entry(index: number): T | undefined {
        return this.entries[index];
    }

    /**
     * gets the first search result entry
     *
     * @return the first search result entry or undefined if no entry exists
     **/
    public first(): T | undefined {
        return this.entries[0];
    }

    /**
     * gets the last search result entry
     *
     * @return the last search result entry or undefined if no entry exists
     **/
    public last(): T | undefined {
        return this.entries[this.entries.length - 1];
    }

    /**
     * gets a random search result entry
     *
     * @return a random search result entry or undefined if no entry exists
     **/
    public any(): T | undefined {
        if (this.entries.length > 0) {
            const random: (seed: number) => number = ((seed: number): number => {
                const str: string = seed.toString(10);

                // _xfnv1a credit: https://github.com/michaeldzjap/rand-seed/blob/master/src/Algorithms/Base.ts#L14-L27
                let h: number = 2166136261 >>> 0;
                for (let i: number = 0; i < str.length; i++) {
                    h = Math.imul(h ^ str.charCodeAt(i), 16777619);
                }
                let p: number = ((): number => {
                    h += h << 13;
                    h ^= h >>> 7;
                    h += h << 3;
                    h ^= h >>> 17;
                    return (h += h << 5) >>> 0;
                })();

                // initial impl credit: https://github.com/michaeldzjap/rand-seed/blob/master/src/Algorithms/Mulberry32.ts#L33-L37
                let t: number = (p + 0x6d2b79f5) | 0;
                t = Math.imul(t ^ (t >>> 15), t | 1);
                t ^= t + Math.imul(t ^ (t >>> 7), t | 61);

                return (t ^ (t >>> 14)) >>> 0 / 4294967296;
            });

            const seed: number = Math.abs(
                    (((1077800400000 >>> 1) << 12) ^ 1) *
                    Math.ceil(performance.now()),
            );

            return this.entry(random(seed) % this.entries.length);
        }
        return undefined;
    }

    /**
     * gets all the search result entries
     *
     * @return a copied array containing all search result entries
     **/
    public all(): Array<T> {
        return Array.from(this.entries).flat() as Array<T>;
    }

    /**
     * gets the index of the specificied search result entry
     *
     * @param entry the search result entry to get the index for
     *
     * @return the search result entry index or `-1` if no search result entry exists
     **/
    public indexOf(entry: T): number {
        return this.entries.indexOf(entry);
    }

    /**
     * gets the length of the search result entries
     *
     * @return the length of all search result entries
     **/
    public length(): number {
        return this.entries.length;
    }

    /**
     * checks if the specified search result entry is present
     *
     * @param entry the search result entry to check for
     *
     * @return `true` if the entry is present otherwise `false`
     **/
    public has(entry: T): boolean {
        const index: number = this.entries.indexOf(entry);
        if (index !== -1) {
            return this.entries.at(index) !== undefined;
        }
        return false;
    }

    /**
     * iterator function
     *
     * @return a new iterator with all the search result entries
     **/
    public [Symbol.iterator](): Iterator<T> {
        return this.entries[Symbol.iterator]();
    }
}
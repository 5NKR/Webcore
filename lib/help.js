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
export const WC_safeFetch = async (endpoint) => {
    if (typeof endpoint !== 'undefined') {
        if (WC_globalThis) {
            const response = await WC_globalThis.fetch(endpoint);
            if (response.ok) {
                return response;
            }
            throw new WebcoreError(`could not fetch '{}': {} ({})`, endpoint, response.statusText, response.status);
        }
    }
    throw new WebcoreError('endpoint must be defined');
};
export const WC_binFile = async () => {
    async function pipe(data, stream) {
        const response = new Response(new Blob([data]).stream().pipeThrough(stream));
        return new Uint8Array(await response.arrayBuffer());
    }
    const headers = new Uint8Array([0x4a, 0x42, 0x4e, 0x31]);
    const url = new URL('./bin/webcore.bin', import.meta.url);
    const res = await fetch(url);
    if (!res.ok) {
        throw new Error(`couldn't fetch webcore.bin: ${res.statusText}`);
    }
    const bin = new Uint8Array(await res.arrayBuffer());
    if (!headers.every((entry, index) => bin[index] === entry)) {
        console.error('not a binary file');
    }
    const json = await pipe(bin.slice(headers.length), new DecompressionStream('deflate-raw'));
    return JSON.parse(new TextDecoder().decode(json));
};
/**
 * locally sourced GIF metadata entries
 **/
export const WC_gifs = (await WC_binFile())['Metadata'];
/**
 * locally sourced encoded base64 GIF entries
 **/
export const WC_encodedGifs = (await WC_binFile())['Base64'];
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
    static fmt(msg, args) {
        if (!msg.includes('{}'))
            return msg;
        let i = 0;
        return msg.replace(/{}/g, (match) => {
            const formatted = typeof args[i] !== 'undefined' ? args[i] : match;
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
    constructor(message, ...args) {
        super(WebcoreError.fmt(message, args));
    }
}
/**
 * HTTP response search result wrapper
 **/
export class WebcoreSearchResults {
    /**
     * an empty placeholder instance for no search results
     *
     * @returns a new {@linkcode WebcoreSearchResults} instance with no entries
     **/
    static noResults() {
        return new WebcoreSearchResults(Array.of());
    }
    /**
     * the search results array
     **/
    entries;
    /**
     * instance constructor
     *
     * @returns a new {@linkcode WebcoreSearchResults} instance
     **/
    constructor(entries) {
        this.entries = entries;
    }
    /**
     * gets a search result entry by its index
     *
     * @param index the index of the search result entry
     *
     * @return the search result entry at the index or undefined if no entry exists
     **/
    entry(index) {
        return this.entries[index];
    }
    /**
     * gets the first search result entry
     *
     * @return the first search result entry or undefined if no entry exists
     **/
    first() {
        return this.entries[0];
    }
    /**
     * gets the last search result entry
     *
     * @return the last search result entry or undefined if no entry exists
     **/
    last() {
        return this.entries[this.entries.length - 1];
    }
    /**
     * gets a random search result entry
     *
     * @return a random search result entry or undefined if no entry exists
     **/
    any() {
        if (this.entries.length > 0) {
            const random = ((seed) => {
                const str = seed.toString(10);
                // _xfnv1a credit: https://github.com/michaeldzjap/rand-seed/blob/master/src/Algorithms/Base.ts#L14-L27
                let h = 2166136261 >>> 0;
                for (let i = 0; i < str.length; i++) {
                    h = Math.imul(h ^ str.charCodeAt(i), 16777619);
                }
                let p = (() => {
                    h += h << 13;
                    h ^= h >>> 7;
                    h += h << 3;
                    h ^= h >>> 17;
                    return (h += h << 5) >>> 0;
                })();
                // initial impl credit: https://github.com/michaeldzjap/rand-seed/blob/master/src/Algorithms/Mulberry32.ts#L33-L37
                let t = (p + 0x6d2b79f5) | 0;
                t = Math.imul(t ^ (t >>> 15), t | 1);
                t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
                return (t ^ (t >>> 14)) >>> 0 / 4294967296;
            });
            const seed = Math.abs((((1077800400000 >>> 1) << 12) ^ 1) *
                Math.ceil(performance.now()));
            return this.entry(random(seed) % this.entries.length);
        }
        return undefined;
    }
    /**
     * gets all the search result entries
     *
     * @return a copied array containing all search result entries
     **/
    all() {
        return Array.from(this.entries).flat();
    }
    /**
     * gets the index of the specificied search result entry
     *
     * @param entry the search result entry to get the index for
     *
     * @return the search result entry index or `-1` if no search result entry exists
     **/
    indexOf(entry) {
        return this.entries.indexOf(entry);
    }
    /**
     * gets the length of the search result entries
     *
     * @return the length of all search result entries
     **/
    length() {
        return this.entries.length;
    }
    /**
     * checks if the specified search result entry is present
     *
     * @param entry the search result entry to check for
     *
     * @return `true` if the entry is present otherwise `false`
     **/
    has(entry) {
        const index = this.entries.indexOf(entry);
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
    [Symbol.iterator]() {
        return this.entries[Symbol.iterator]();
    }
}

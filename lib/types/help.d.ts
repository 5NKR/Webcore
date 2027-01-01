import { WebcoreBinAccess, WebcoreGifBase64Entries, WebcoreGifMetadataEntries } from "./types";
/**
 * immutable {@linkcode globalThis} property
 **/
export declare const WC_globalThis: typeof globalThis;
/**
 * error handled wrapper for the {@linkcode fetch} function
 *
 * @param endpoint the URL to fetch
 *
 * @return a validated response promise
 **/
export declare const WC_safeFetch: (endpoint: string) => Promise<Response>;
export declare const WC_binFile: () => Promise<WebcoreBinAccess>;
/**
 * locally sourced GIF metadata entries
 **/
export declare const WC_gifs: WebcoreGifMetadataEntries;
/**
 * locally sourced encoded base64 GIF entries
 **/
export declare const WC_encodedGifs: WebcoreGifBase64Entries;
/**
 * custom error class with a c-like message formatter
 **/
export declare class WebcoreError extends Error {
    /**
     * c-like message formatter for error messages
     *
     * @param msg the message template
     * @param args the args to replace message template vars with
     *
     * @return the formatted string
     */
    static fmt(msg: string, args: any[]): string;
    /**
     * instance constructor
     *
     * @param message the message template
     * @param args the args to replace message template vars with
     **/
    constructor(message: string, ...args: any[]);
}
/**
 * HTTP response search result wrapper
 **/
export declare class WebcoreSearchResults<T> implements Iterable<T> {
    /**
     * an empty placeholder instance for no search results
     *
     * @returns a new {@linkcode WebcoreSearchResults} instance with no entries
     **/
    static noResults<T>(): WebcoreSearchResults<T>;
    /**
     * the search results array
     **/
    private readonly entries;
    /**
     * instance constructor
     *
     * @returns a new {@linkcode WebcoreSearchResults} instance
     **/
    constructor(entries: Array<T>);
    /**
     * gets a search result entry by its index
     *
     * @param index the index of the search result entry
     *
     * @return the search result entry at the index or undefined if no entry exists
     **/
    entry(index: number): T | undefined;
    /**
     * gets the first search result entry
     *
     * @return the first search result entry or undefined if no entry exists
     **/
    first(): T | undefined;
    /**
     * gets the last search result entry
     *
     * @return the last search result entry or undefined if no entry exists
     **/
    last(): T | undefined;
    /**
     * gets a random search result entry
     *
     * @return a random search result entry or undefined if no entry exists
     **/
    any(): T | undefined;
    /**
     * gets all the search result entries
     *
     * @return a copied array containing all search result entries
     **/
    all(): Array<T>;
    /**
     * gets the index of the specificied search result entry
     *
     * @param entry the search result entry to get the index for
     *
     * @return the search result entry index or `-1` if no search result entry exists
     **/
    indexOf(entry: T): number;
    /**
     * gets the length of the search result entries
     *
     * @return the length of all search result entries
     **/
    length(): number;
    /**
     * checks if the specified search result entry is present
     *
     * @param entry the search result entry to check for
     *
     * @return `true` if the entry is present otherwise `false`
     **/
    has(entry: T): boolean;
    /**
     * iterator function
     *
     * @return a new iterator with all the search result entries
     **/
    [Symbol.iterator](): Iterator<T>;
}

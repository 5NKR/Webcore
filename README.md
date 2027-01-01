# Webcore!!

[![npm downloads](https://img.shields.io/npm/dt/@5nkr/webcore?style=for-the-badge&color=8b0080&labelColor=000)](https://npmjs.com/@5nkr/webcore)
[![license](https://img.shields.io/github/license/5NKR/Webcore?style=for-the-badge&color=8b0080&labelColor=000)](https://github.com/5NKR/Webcore/blob/master/LICENSE)
[![last commit](https://img.shields.io/github/last-commit/5NKR/Webcore?style=for-the-badge&color=8b0080&labelColor=000)](https://github.com/5NKR/Webcore/commits)
[![open issues](https://img.shields.io/github/issues/5NKR/Webcore?style=for-the-badge&color=8b0080&labelColor=000)](https://github.com/5NKR/Webcore/issues)

Utilities, resources & GIFs focused on replicating and accessing the weird elements of early 2000s internet

- <a href="https://github.com/5NKR/Webcore">Webcore On GitHub ↗</a>
- <a href="https://www.npmjs.com/package/@5nkr/webcore">Webcore On NPM ↗</a>

## Roadmap

| Implemented            |         |
|------------------------|---------|
| Hypnospace Outlaw GIFs | `1.0.2` |
| GifCities API | `1.1.0` |
| Glitter Graphics API | `1.1.0` |

| Planned               |            |
|-----------------------|------------|
| Make Sweet API        | `>= 1.0.4` |
| Builtin GIFs          | `*`        |

| Unplanned           |    |
|---------------------|----|
| Unicornycopia       | ❓ |
| Tetrageddon         | ❓ |
| Desktop Explorer    | ❓ |
| Last Seen Online    | ❓ |
| Lacey's Flash Games | ❓ |

| Cancelled           | Reason   |
|-----------------------|------------|
| Animation Factory API | `a subscription service was implemented mid-late 2026. ultimately forcing all AF gif previews to be watermarked and low quality by default` |

## Installation

Installing w npm:
```sh
npm i @5nkr/webcore
```

Installing as a dev dependency:
```sh
npm i -D @5nkr/webcore
```

## Usage

All Builtin GIF names are saved as a `WebcoreGifHandle`

Pretty much all modern IDEs will auto suggest these names upon typing

### Importing webcore:
```js
import { Webcore } from '@5nkr/webcore';
```

### Getting a GIF's metadata:
```js
const gifMeta = Webcore.GIFS.metadata('skeleton-wave');

console.log(gifMeta.id); // 213
console.log(gifMeta.name); // 'skeleton-wave'
console.log(gifMeta.href); // 'src/img/gif/hypnospace/3d/skeleton-wave.gif'
console.log(gifMeta.category); // 'hypnospace:3d'
```

### Getting a GIF as an encoded Base64 string:
```js
const gifBase64 = Webcore.GIFS.base64('snake');
const gifRawBase64 = Webcore.GIFS.base64('snake', true);

console.log(gifBase64); // 'data:image/gif;base64,<GIF_BASE64_STRING>'
console.log(gifRawBase64); // '<GIF_BASE64_STRING>'
```

### Using local GIFs w HTML:
```js
const gifHtml = Webcore.GIFS.html('beerotate', document);
const gifHtmlWithCallback = Webcore.GIFS.html('beerotate', document,
    (imgElement /*HTMLImageElement*/) /*void*/ => {
        // add extra callbacks
        imgElement.setAttribute('class', 'gif');
        imgElement.id = 'beeRotateGif';

        // or clear & replace default attrs
        imgElement.removeAttribute('title');
        imgElement.alt = 'spinny bee :3';
    }
);

console.log(gifHtml.outerHTML); // '<img src="data:image/gif;base64,<GIF_BASE64_STRING>" alt="webcore:beerotate" title="webcore:beerotate" />'
console.log(gifHtmlWithCallback.outerHTML); // '<img src="data:image/gif;base64,<GIF_BASE64_STRING>" class="gif" id="beeRotateGif" alt="spinny bee :3" />'
```

## Searching with queries from implemented APIs

Webcore has implemented APIs where you can search for GIFs, from sites like `gifcities.org` and `glitter-graphics.com`

It is reccommended to use webworkers or other methods of `Future`/`Promise` handling as fetching can take a while, especially through `gifcities.org` as gifcities pulls media directly from `archive.org` pages

### Searching GIFs on GifCities:

```js
import { WebcoreSearchResults } from "@5nkr/webcore";

const results /*WebcoreSearchResults<GifCitiesEntry>*/ = await Webcore.GIF_CITIES.search('apple tree');

results.entry(/*<number>*/); // gets a result by its index
results.first(); // gets the very first result
results.last(); // gets the very last result
results.any(); // gets a random result
results.all(); // gets all results
results.indexOf(/*<GifCitiesEntry>*/); // gets the index of the specified result
results.length(); // get the length of the results
results.has(/*<GifCitiesEntry>*/); // checks if an entry is present in the results

const firstResult /*GifCitiesEntry*/ = results.first();

firstResult.url_text // the GIFs description
firstResult.weight // a number showing the rank/popularity of the GIF
firstResult.gif // the direct URL to the GIF
firstResult.checksum // the archive.org checksum of the GIF
firstResult.width // the width of the GIF in px
firstResult.height // the height of the GIF in px
firstResult.page // the archive.org page URL that the GIF got scraped from
```

### Searching GIFs on GlitterGraphics

Searching on `glitter-graphics.com` / `glittergfx.com` requires a custom server proxy origin re-route as the site has a same-origin CORS policy

The workaround entirely depends on how your devenv is set up, and which dev server you're using

### Setting up for use in Vite — Example may require tweaking:

```js
// vite.config.js (your vite config file)

import { defineConfig } from 'vite';

export default defineConfig({
    ...
    server: {
        ...
        proxy: {
            '/glitter': {
                target: 'https://www.glitter-graphics.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/glitter/, '')
            }
        }
        ...
    }
    ...
});
```

### Setting up for node-like servers (express, node, etc) — Example may require tweaking:

```sh
# 1: your main proxy, as you run it on (port 8080)
# 2: the glitter-graphics.com proxy re-route (run on a custom port, like 8081, using a path like '/glitter')
# 3: start your proxy file with node, alongside your main proxy:
node proxy.mjs
```

Then use like so:

```js
// using a node-env
const glitterGfx /*GlitterGraphicsLookupService*/ = Webcore.glitterGraphics('http://<YOUR_SERVER>:8081/glitter');
```
```js
// using a vite-env
const glitterGfx /*GlitterGraphicsLookupService*/ = Webcore.glitterGraphics('/glitter');
```
```js
const results /*WebcoreSearchResults<GlitterGraphicsEntry>*/ = await glitterGfx.search('butterfly');

results.entry(/*<number>*/); // gets a result by its index
results.first(); // gets the very first result
results.last(); // gets the very last result
results.any(); // gets a random result
results.all(); // gets all results
results.indexOf(/*<GlitterGraphicsEntry>*/); // gets the index of the specified result
results.length(); // get the length of the results
results.has(/*<GlitterGraphicsEntry>*/); // checks if an entry is present in the results

const firstResult /*GlitterGraphicsEntry*/ = results.first();

firstResult.id // the index of the GIF
firstResult.alt // a description of the GIF
firstResult.href // a direct URL to the GIF

```

## Uninstallation

Uninstalling w npm:
```sh
npm rm @5nkr/webcore
```

## Building 

Cloning the repo:
```sh
git clone https://github.com/5NKR/Webcore.git webcore && cd webcore
npm i
```

Building w npm:
```sh
npm run draft
```

The built tarball is written to `dist/5nkr-webcore-<VERSION>.tar.gz`
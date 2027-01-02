# HTTP Status Code Guide

A fast, searchable guide to HTTP status codes: what each number means in plain English, the usual causes, and what to do about it. Covers all 70 codes you are likely to meet, including Cloudflare's 52x errors.

**Live demo:** https://itsmefaijas.github.io/http-status-guide/

## Features

- Search by number (`404`, `5xx`, `52`) or by words (`cookies`, `timeout`, `upload`, `redirect`)
- Filter by class (1xx–5xx) and hide unofficial codes
- For each code: meaning, common causes, what to do, and where it is defined (RFC 9110 names, such as 413 Content Too Large and 422 Unprocessable Content)
- Clickable tags (seo, api, cache, cloudflare, …) and shareable links like `#404`
- Code to send or check each status in Express, Flask, PHP, nginx, Apache and fetch, with copy buttons
- Response checker: paste `curl -sIL` output or browser headers to see the redirect chain explained, with warnings (missing Location, Retry-After, WWW-Authenticate or Allow, http:// redirects, temporary redirects, long chains, missing security and cache headers)
- "Which code should my API return?" picker for 21 common situations
- 301, 302, 303, 307 and 308 compared side by side
- Quiz mode to learn the codes
- Works offline; one small data file

## Use the data

```js
const Statuses = require('./statuses.js');
Statuses.get(502).fix;          // "Restart the app, check upstream address and logs."
Statuses.search('rate limit');  // [ { code: 429, … } ]
```

Tests check the list against Node's built-in `http.STATUS_CODES` so no standard code is missing.

## Run locally

Open `index.html`. Tests: `node --test`.

## License

MIT © Faijas · AutoTechServe

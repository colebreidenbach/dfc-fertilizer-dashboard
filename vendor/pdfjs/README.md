# pdf.js (vendored, same-origin)

- Package: pdfjs-dist
- Version: 6.5.438
- License: Apache License 2.0 (see LICENSE)
- Copyright: Mozilla Foundation and contributors (https://github.com/mozilla/pdf.js)
- Files: pdf.min.mjs and pdf.worker.min.mjs from the official `build/` folder.

These files are served from this folder so the soil-tab PDF parser never calls a CDN and never sends a lab report off the page. The review copy does **not** inline them: together they are about 1.75 MB, which would make a single-file dashboard too large for a comfortable GitHub-connector publish (the live `index.html` is already ~1 MB). Keep them as same-origin companions.

The page must be served over HTTP with `.mjs` as `text/javascript` (or `application/javascript`). Opening the file as `file://` may block the module worker.

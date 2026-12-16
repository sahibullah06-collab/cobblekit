# CobbleKit source

Static site for cobblekit.com. Everything is generated from `src/` into `dist/`, which is what gets deployed to Cloudflare Pages.

## Layout
- `src/pages/*.html` – one file per page. The first line is a JSON comment with title, description, canonical URL and scripts.
- `src/tools.json` – the tool registry (category, URL, name, short description, color, icon). Counts, menus, the home page grid, category pages, related tools and the search index are built from it.
- `src/categories.json` – the six category pages.
- `src/related.json` – hand-picked related tools per page.
- `src/site.json` – version, base URL, currencies, optional `adsense` publisher id and `owner` details.
- `src/static/` – CSS, shared JS, page JS (`js/p/`), vendored libraries (`vendor/`), `_headers`, `_redirects`.
- `tools/content/*.py` – long-form text for tool pages; apply with `python3 -I tools/apply_content.py tools/content/pdf.py`.

## Build and check
    sh tools/check.sh      # build, check links, open every page in Chrome and fail on errors
    node tools/shots.js out mortgage-calculator:1280 pdf-tools:390   # screenshots (server on :8787)

CSS and JS URLs get a content hash (`?v=…`) automatically, so a changed file is never served stale from cache.

## Deploy
Zip the contents of `dist/` and upload it as a new deployment of the Cloudflare Pages project "cobblekit".
Keep the previous deployment id for rollback.

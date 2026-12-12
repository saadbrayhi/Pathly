---
name: pathly-seo
description: Check public route metadata, crawlability and search previews after page or URL changes.
---

1. Trace the route, parent layouts and `src/lib/baseUrl.ts`. Identify the intended public URL and indexing policy for public detail pages, search parameters and private routes.
2. Fetch a representative list, detail and missing slug. Compare status, redirects and rendered HTML for a regular browser and a crawler. Next.js can stream metadata. Inspect the final head as well as the response.
3. Verify unique titles and descriptions, absolute canonical URLs, robots directives, meaningful headings and discoverable links. Compare sitemap entries and structured data, when present, against visible content and official sources.
4. Check a shared preview's title, image and destination. Report affected URLs and expected versus actual metadata. Record any production origin checks that local routing cannot establish.

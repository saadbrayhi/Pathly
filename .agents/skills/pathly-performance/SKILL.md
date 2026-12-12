---
name: pathly-performance
description: Profile slow routes and diagnose Core Web Vitals regressions.
---

1. Select a route and a repeatable interaction. Build production output and run it on a free local port with the same database and assets for both runs. Record cache state, device and throttling.
2. Take three comparable traces per version. Inspect the LCP element and request chain, long tasks during filter or search input, layout shifts and API timings. Separate blocked external assets from application costs.
3. Follow the largest contributor. Check image sizing and discovery, client bundle boundaries, duplicate requests and per-row database queries. Change one cause and repeat.
4. Report median lab deltas and any trade-offs. When field data exists, compare the 75th percentile by device against [Core Web Vitals](https://web.dev/articles/vitals) targets of LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1. Keep lab proxies distinct from field results.

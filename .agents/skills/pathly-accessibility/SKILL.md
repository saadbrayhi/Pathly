---
name: pathly-accessibility
description: Audit WCAG 2.2 AA, keyboard interaction, semantic HTML, contrast and responsive reflow.
---

1. Start Pathly on port 3000. From the root run `node .agents/skills/pathly-accessibility/scripts/audit.mjs /` with the desired route. Requires Playwright, Chromium and axe-core. The cloud setup provides them. Use an environment with these tools available for local audits.
2. Inspect the rule IDs, counts and sample selectors at 320 and 1280 CSS pixels in light and dark themes. A nonzero exit means findings or a runner error. Review incomplete checks manually. Repeat after asynchronous content settles.
3. Walk the page by keyboard. Check skip navigation, focus order, unobscured focus, dialog escape and return, names, labels, error announcements, headings and landmarks. Verify with a screen reader when available.
4. Check 200% text zoom, 320px reflow and reduced motion. Check normal text at 4.5:1, large text and essential control graphics at 3:1, and target size at 24 CSS pixels or an applicable exception.
5. Report each issue with route, state, reproduction and [WCAG criterion](https://www.w3.org/TR/WCAG22/). A clean automated scan covers only a subset of the standard.

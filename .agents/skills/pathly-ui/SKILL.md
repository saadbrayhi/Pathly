---
name: pathly-ui
description: Refactor Next.js and Tailwind layouts, components and responsive interactions.
---

1. Identify the route in `src/app`, its shared components and consumers. Capture the current user flow, state and screenshots at 320, 768 and 1280 CSS pixels.
2. Map repeated styles to `src/app/globals.css` tokens and components in `src/components/shared`. Extract a common component only where semantics and behavior agree.
3. Trace data through the server page and interactive children. Keep state close to the control and check query keys and loading transitions when changing data flow.
4. Replay the same flow in both themes with keyboard and pointer. Check long labels, navigation, focus after dialogs, empty results and network failure. Compare screenshots and run the accessibility audit on affected routes.
5. Report the routes tested, visual differences and any behavioral regressions.

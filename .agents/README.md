# Pathly development guide

[AGENTS.md](../AGENTS.md) contains the standing instructions. The [rules](rules/) directory covers commits, web pages and server work. Each folder in [skills](skills/) contains an on-demand workflow. Open just the relevant one.

| Task | Skill |
| --- | --- |
| Reduce context for code searches | [Context](skills/pathly-context/SKILL.md) |
| Compare AI Navigator token use | [Gemini usage](skills/pathly-ai-cost/SKILL.md) |
| Refactor responsive layouts | [UI](skills/pathly-ui/SKILL.md) |
| Check WCAG 2.2 AA and reflow | [Accessibility](skills/pathly-accessibility/SKILL.md) |
| Investigate Core Web Vitals | [Performance](skills/pathly-performance/SKILL.md) |
| Verify metadata and public URLs | [SEO](skills/pathly-seo/SKILL.md) |
| Change an HTTP contract | [API](skills/pathly-api/SKILL.md) |
| Review data and access controls | [Security](skills/pathly-security/SKILL.md) |
| Start the app and run smoke checks | [QA](skills/pathly-qa/SKILL.md) |
| Review and publish a change | [Git](skills/pathly-git/SKILL.md) |

For database work, choose the relevant Prisma workflow in [skills](skills/). The [lockfile](../skills-lock.json) records third-party skills. Pathly workflows live directly in this repository.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Pathly project rules

- Check `git status -sb` before editing. Work on the requested feature branch (currently `refactor-ui-org`). Never edit, commit, merge into or push to `main`. If on `main` or detached, switch to a feature branch first. Preserve unrelated work.
- Before committing read [.agents/rules/commits.md](.agents/rules/commits.md). Use short Conventional Commit subjects.
- Keep context small. Start with filenames and focused excerpts. Load only relevant skills and references. Summarize long logs while retaining failures and exit status.
- For pages and components read [.agents/rules/web.md](.agents/rules/web.md). For APIs, data and integrations read [.agents/rules/server.md](.agents/rules/server.md).
- Task workflows live in `.agents/skills/<name>/SKILL.md`. Run checks appropriate to the change and report any unverified behavior.

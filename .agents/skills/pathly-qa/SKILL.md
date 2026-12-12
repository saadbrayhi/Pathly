---
name: pathly-qa
description: Start Pathly, smoke-test seeded routes and verify a feature change.
---

1. In the cloud checkout run `. /workspace/.pathly/env.sh` and `bash "$base/start-db.sh"`. For other setups use an isolated seeded development database. Check port 3000 and reuse an existing Pathly instance.
2. If needed start `NODE_USE_ENV_PROXY=1 npm run dev -- --webpack --hostname 0.0.0.0 --port 3000`. Run `node .agents/skills/pathly-qa/scripts/smoke.mjs` from the project root in a second terminal. It checks the homepage, database, Germany scholarship data and two failure responses.
3. Reproduce the task's user flow. Test an edge case and verify visible state and returned data. For UI changes run the accessibility audit.
4. For application changes run `npm run lint` and `npm run build -- --webpack` with the environment loaded. For tooling changes exercise the tools, including a negative case. Record exit codes, findings and skipped checks separately.

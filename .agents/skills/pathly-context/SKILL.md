---
name: pathly-context
description: Reduce coding-session token use when investigating a feature, reviewing a large diff or handing off work.
---

1. Write down the requested behavior and one check that could disprove it. Inspect `git status -sb` and `git diff --stat`.
2. From the root run `bash .agents/skills/pathly-context/scripts/focus.sh getCountries`, replacing the literal with a symbol or route. It lists at most 12 tracked source files, excluding generated code. Check untracked paths separately.
3. Follow one caller to its implementation. Use `rg -n -F 'getCountries' <file>` and read just the matching function, imports and relevant tests. Expand when a dependency or failing check demands it.
4. Save verbose output to a temporary file. Keep the command's exit code, first actionable failure and final counts. Reuse unchanged results.
5. For handoff, record the branch, files changed, decisions, checks and next blocker. Measure context reduction in lines or bytes unless actual token counts are available.

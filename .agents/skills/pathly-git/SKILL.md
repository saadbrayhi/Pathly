---
name: pathly-git
description: Prepare a focused commit or verify an authorized feature branch push.
---

1. Read `.agents/rules/commits.md`. Check `git status -sb`, `git branch --show-current` and `git diff --stat`. Compare the branch to the requested destination.
2. Group files by purpose. Inspect untracked files and existing staged work. Stage only the intended paths. Run `git diff --cached --check` and review the staged patch for generated artifacts, secrets and unrelated changes.
3. Run relevant checks. Summarize the staged result as an imperative subject and verify it with `git log -1 --format=%s` after committing.
4. For an authorized push, verify the repository and name the feature ref explicitly. Compare `git rev-parse HEAD` with `git ls-remote origin refs/heads/<branch>`. If the remote diverged, inspect its commits before reconciling.
5. Report the branch, short commit ID, checks and remaining working tree changes.

#!/usr/bin/env bash
# Limit output, not the search. Only filenames are printed.
set -eu
if [ "$#" -ne 1 ] || [ -z "$1" ]; then
  echo 'Usage: bash .agents/skills/pathly-context/scripts/focus.sh <literal>' >&2
  exit 2
fi
cd "$(git rev-parse --show-toplevel)"
matches=$(git grep -lIF -e "$1" -- src prisma/schema.prisma ':!src/generated/**') || {
  code=$?
  if [ "$code" -ne 1 ]; then exit "$code"; fi
  echo 'No tracked source matches. Check new files with git status --short.'
  exit 1
}
printf '%s\n' "$matches" | awk 'NR<=12 {print} END {if (NR>12) print NR-12 " more files. Narrow the search."}'

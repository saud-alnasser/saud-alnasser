---
status: accepted
title: AEP 5.8, as if started on it
effort: medium
time: 2h
merge: human
bypass: never
allow: []
---

# Outcome
This repository runs AEP 5.8.0 and reads as if it had started there: its pages
say what is true of the code today, and its finished efforts are in git history
instead of the tree.

# Context
Saud asked for every project on this machine to be brought to 5.8 this way,
its issues, pull requests, contexts and entrypoints included.

# Constraints
- No application code changes: nothing under `src/`, `scripts/`, `tests/`, `public/` or `docs/`.
- `AGENTS.md` changes only once Saud accepted its diff.
- No identifier in any commit: the history scan reads every one.

# Checks
- [ ] AEP's files are 5.8.0's, and `aep check` passes
- [ ] `aep upgrade` lists nothing but what waits for Saud's word
- [ ] Every decision of a finished effort that still binds stands in a page, with its reason
- [ ] `git diff --stat` against `main` shows no application code
- [ ] The integration workflow passes on the pull request

# Out of scope
The planned redesign, and any change to the site.

# Decisions

# Needs you

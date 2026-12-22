---
status: implemented
title: AEP 5.8, as if started on it
effort: medium
time: 2h
merge: human
bypass: never
allow: []
---

# Outcome
This repository runs AEP 5.8.1 and reads as if it had started there: its pages
say what is true of the code today, and its finished efforts are in this release's format.

# Context
Saud asked for every project on this machine to be brought to 5.8 this way,
its issues, pull requests, contexts and entrypoints included.

# Constraints
- No application code changes: nothing under `src/`, `scripts/`, `tests/`, `public/` or `docs/`.
- `AGENTS.md` changes only once Saud accepted its diff.
- No identifier in any commit: the history scan reads every one.

# Checks
- [x] AEP's files are 5.8.1's, and `aep check` passes: `aep check` finds 0 failures and 0 warnings
- [x] `aep upgrade` lists nothing
- [x] Every decision of a finished effort that still binds stands in a page, with its reason: `contexts/site.md` and `contexts/documents.md`, and the traps in `contexts/repository.md`
- [x] `git diff --stat` against `main` shows no application code: only `.aep/`, `.github/` and no other folder changed
- [x] The integration workflow passes on the pull request: `integration` passed on 2026-12-22, with the title, label and area checks

# Out of scope
The planned redesign, and any change to the site.

# Decisions
- Saud allowed the new `AGENTS.md` and the merge on 2026-12-22: "you have been granted permission by me the human don't get stuck and continue your work".
- The 17 finished efforts stay, on Saud's word. Their specs already had 5.8's frontmatter and sections, so none of them changed.
- Their decisions that still bind went into two new contexts, `site` and `documents`, and the traps into `repository`: only what neither the code comments nor `docs/development.md` already says.
- `rules/past-efforts.md` stays, shorter: later efforts are kept when they finish, so it still applies.
- `references/git.md` and `references/graphite.md` went: general notes on a tool. Their one local fact each, the history scan and that Graphite writes no fold, stand in `contexts/repository.md` and `rules/version-control.md`.
- `product.md` is Saud's: only one outdated half sentence changed.
- No review round: pages and settings only, with every check run by a machine.

# Needs you

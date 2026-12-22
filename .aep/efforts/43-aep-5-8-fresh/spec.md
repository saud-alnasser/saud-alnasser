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
- The 17 finished efforts were cleared as a one-time cleanup of this upgrade, on Saud's word; it is not what happens to an effort after its merge. `fab0621` last held them.
- Their decisions that still bind went into two new contexts, `site` and `documents`, and the traps into `repository`: only what neither the code comments nor `docs/development.md` already says.
- `rules/past-efforts.md` stays, shorter: later efforts are kept when they finish, so it still applies.
- `references/git.md` and `references/graphite.md` went: general notes on a tool. Their one local fact each, the history scan and that Graphite writes no fold, stand in `contexts/repository.md` and `rules/version-control.md`.
- `product.md` is Saud's: only a link to a deleted effort and one outdated half sentence changed.
- No review round: pages and settings only, with every check run by a machine.

# Needs you
- Accept or change the new `AGENTS.md`, drafted and shown as a diff by `aep upgrade`.

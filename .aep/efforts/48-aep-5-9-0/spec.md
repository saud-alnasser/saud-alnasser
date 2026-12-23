---
status: implemented
title: AEP 5.9.0
effort: low
time: "40m (AEP's files as released, each test command timed once, one gate run and one round of checks; not the wait for the human's answer)"
merge: auto              # the human's answer on 2026-12-23, written by a hook
bypass: allowed          # the human's answer on 2026-12-23, written by a hook
product: effort          # the human's answer on 2026-12-23, written by a hook
allow: []                # the human's answer on 2026-12-23, written by a hook
---

# Outcome
This repository runs AEP 5.9.0, and its settings say which tests run after each
fix, which run once on the finished change, and which take long.

# Context
The human asked for every project on this machine to move to this release: "when
it passes merge, cleanup, update, delegate upgrades to threads". 5.9.0 asks each
project to name its tests at three speeds.

# Constraints
- What this repository ships does not change.
- No page of its own is rewritten: they had this release's shape already.

# Checks
- [x] AEP's files are 5.9.0's, and `aep check` passes: 111 artifacts, 0 failures, 0 warnings
- [x] `aep upgrade` lists nothing new: it says nothing is left from an older release
- [x] `.aep/settings.md` names the tests at each speed, from commands timed here: one page's browser tests take 27 s with the build; the new gate takes 107 s; everything CI runs came to about six and a half minutes, so `long:` is empty
- [x] The repository's own gate passes: on this machine, 2026-12-23: the history scan, the type check, the build and all 1,084 browser tests, in 107 s. `main`'s gate, which had no browser tests, is what `aep land` runs until this merges

# Out of scope
Anything outside `.aep/`, and any change to the tests themselves.

# Decisions
- The gate gains the browser tests: a merge publishes the site, and `main` requires no check, so nothing else stops a broken page. To undo: take `&& pnpm test` off `gate:` in `.aep/settings.md`.
- The PDFs, Lighthouse (222 s) and the content tests stay with CI.
- No review round: AEP's files as released and a few settings, with every check run by a machine.

# Needs you

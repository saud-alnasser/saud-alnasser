---
status: implemented
title: AEP 5.13.0
effort: low
time: "30m (AEP's files as released, one gate run and one round of checks)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
took: 7m
---

# Outcome
This repository runs AEP 5.13.0, so its agents work by the current release and its Claude
project gets that release's cards.

# Context
AEP 5.13.0 came out after the last upgrade here. Its changelog says an upgrade from 5.10.1
or later needs nothing more than the files.

# Constraints
- What this repository ships does not change.
- `.aep/product.md` stays exactly as it is.

# Checks
- [x] AEP's files are 5.13.0's, and `aep check` passes: every file compared with the release and the same, 128 artifacts, 0 failures, 0 warnings
- [x] `aep upgrade` lists nothing that this upgrade needs: nothing is left from an older release; it names two files under `.github/` as worth a look, left as they are
- [x] Nothing the site is built from changed: the diff against `main` has no path outside `.aep/` and leaves `product.md` alone, and no source of the site reads `.aep/`
- [x] The repository's own gate passes: on this machine, 2026-12-24, in 367 s: the history scan, the type check, the build and the browser tests

# Out of scope
Anything outside AEP's own files.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

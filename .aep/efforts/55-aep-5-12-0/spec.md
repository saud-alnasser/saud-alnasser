---
status: implemented
title: AEP 5.12.0
effort: low
time: "30m (AEP's files as released, one gate run and one round of checks)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
took: 7m
---

# Outcome
This repository runs AEP 5.12.0, so its agents work by the current release and its Claude
project gets that release's cards.

# Context
AEP 5.11.0 and 5.12.0 came out after the last upgrade here. Both changelogs say an upgrade
from 5.10.2 needs nothing more than the files.

# Constraints
- What this repository ships does not change.
- `.aep/product.md` stays exactly as it is.

# Checks
- [x] AEP's files are 5.12.0's, and `aep check` passes: every file compared with the release and the same, 127 artifacts, 0 failures, 0 warnings
- [x] `aep upgrade` lists nothing that this upgrade needs: nothing is left from an older release; it names two files under `.github/` as worth a look, left as they are
- [x] Nothing the site is built from changed: the diff against `main` has no path outside `.aep/` and leaves `product.md` alone, and no source of the site reads `.aep/`
- [x] The repository's own gate passes: on this machine, 2026-12-24, in 135 s: the history scan, the type check, the build and the browser tests. A first run stopped before any test, when the test server took over 10 s to start on a processor other projects kept at 100%; nothing was changed for it. CI's integration run passed as well, in 9m41s

# Out of scope
Anything outside AEP's own files.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

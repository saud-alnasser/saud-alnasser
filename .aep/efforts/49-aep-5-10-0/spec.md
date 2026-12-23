---
status: implemented
title: AEP 5.10.0
effort: low
time: "20m (AEP's files as released, one gate run and one round of checks; not the wait for the human's answer)"
merge: auto              # the human's answer on 2026-12-23, written by a hook
bypass: allowed          # the human's answer on 2026-12-23, written by a hook
product: effort          # the human's answer on 2026-12-23, written by a hook
allow: []                # the human's answer on 2026-12-23, written by a hook
---

# Outcome
This repository runs AEP 5.10.0, so its changes can be worked on in T3 Code,
Claude Code or the Claude app, and moved between them.

# Context
The human asked for every project on this machine to move to this release: "when
ready, merge, update, cleanup, delegate". Its changelog asks for nothing by hand.

# Constraints
- What this repository ships does not change.
- No page of its own is rewritten: they had this release's shape already.

# Checks
- [x] AEP's files are 5.10.0's, and `aep check` passes: 114 artifacts, 0 failures, 0 warnings
- [x] `aep upgrade` lists nothing new: it says nothing is left from an older release
- [x] The repository's own gate passes: on this machine, 2026-12-23, in 91 s: the history scan, the type check, the build and all 1,084 browser tests. An earlier run failed on one test, because Windows had no network port left for the browser at that moment (`ERR_NO_BUFFER_SPACE`)

# Out of scope
Anything outside `.aep/`.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

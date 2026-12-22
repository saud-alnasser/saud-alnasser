---
status: implemented
title: AEP 5.8.3
effort: low
time: "45m (AEP's files as released, the pages it lists written again, one gate run and one round of checks)"
merge: human
bypass: never
allow: []
---

# Outcome
This repository runs AEP 5.8.3, and its own pages under `.aep/` have this
release's shape.

# Context
The human asked that every project on this machine moves to each release, "just
like before". The last one brought 5.8.2.

# Constraints
- The site does not change.
- A page keeps every requirement, reason and fact.

# Checks
- [x] AEP's files are 5.8.3's, and `aep check` passes: 103 artifacts, 0 failures, 0 warnings
- [x] `aep upgrade` lists nothing: it says nothing is left from an older release

# Out of scope
Anything outside `.aep/`.

# Decisions
- The human allowed this effort's merge once its required checks pass, asked with the question tool on 2026-12-22. Their pick was "Also past a stuck check": past a check that cannot run too, saying why.
- No review round: AEP's files as released, and pages, with every check run by a machine.

# Needs you

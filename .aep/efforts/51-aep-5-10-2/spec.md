---
status: accepted
title: AEP 5.10.2
effort: low
time: "20m (AEP's files as released, one gate run and one round of checks)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
---

# Outcome
This repository runs AEP 5.10.2, so its Claude project gets instructions that carry
a stamp and renew themselves, and hears of a fault of AEP's own in one line.

# Context
The human asked for the Claude project's instructions to be brought up to date the
way AEP does it (2026-12-23). AEP 5.10.2 writes them, and came out the same day.

# Constraints
- What this repository ships does not change.

# Checks
- [x] AEP's files are 5.10.2's, and `aep check` passes: 118 artifacts, 0 failures, 0 warnings
- [x] `aep upgrade` lists nothing new: it says nothing is left from an older release
- [ ] The repository's own gate passes

# Out of scope
Anything outside `.aep/`.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

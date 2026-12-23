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
- [x] The test of the glide to a section no longer depends on how busy the machine is: with the page's observer held back 900 ms the old test reads 27 px and fails, as it did in this effort's first gate run, and the new one passes, in both colour schemes
- [x] The repository's own gate passes: on this machine, 2026-12-23, in 99 s: the history scan, the type check, the build and all 1,084 browser tests, after a first run that failed on the one test above

# Out of scope
Anything outside `.aep/`, but for the one test the gate stopped on.

# Decisions
- No review round: AEP's files as released, with every check run by a machine, and one test's wait.
- The test in `tests/motion.spec.ts` is fixed here, since the human wants a defect fixed where it is
  found. It read the gap from a heading that had not yet risen its 12 px into place; it now waits with
  the file's own `inView`. The page was right, and the limit of 24 px stays.

# Needs you

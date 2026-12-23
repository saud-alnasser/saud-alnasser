---
status: implemented
title: AEP 5.10.2
effort: low
time: "20m (AEP's files as released, one gate run and one round of checks)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
took: 31m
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
- [x] The same glide under reduced motion is pressed on a settled page: with the bundled faces held back 400 ms the old test reads 2802 for 2814 and fails 2 times in 6, as it did when this effort first tried to land, and the new one passes 6 times in 6
- [x] The repository's own gate passes: on this machine, 2026-12-23, in 99 s: the history scan, the type check, the build and all 1,084 browser tests, after a first run that failed on the first test above. A later run failed on the second, and `aep land` runs the gate again on what merges

# Out of scope
Anything outside `.aep/`, but for the two tests the gate stopped on. The tests in
`tests/navigation.spec.ts` fail too when the faces come late, some of them even after waiting
for the faces, so whether the page itself lands off is a question for an effort of its own.

# Decisions
- No review round: AEP's files as released, with every check run by a machine, and the waits of two tests.
- The test in `tests/motion.spec.ts` is fixed here, since the human wants a defect fixed where it is
  found. It read the gap from a heading that had not yet risen its 12 px into place; it now waits with
  the file's own `inView`. The page was right, and the limit of 24 px stays.
- The second test there now waits with `settled`, as the first does: a face that came late moved the
  page 12 px after the press.

# Needs you

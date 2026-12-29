---
status: accepted
title: AEP 6
effort: medium
time: "1h (the move by AEP's own program, a comparison of every page, one gate run and one round of checks)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
---

# Outcome
This repository runs AEP 6, so its agents work by one short page and this project's own rules,
and nothing the site ships changes.

# Context
AEP 6.0.0 and 6.1.0 came out after the last upgrade. A project moves with the setup's `--from-5`,
which writes new pages from the old ones and puts `protocol.md` aside as `protocol-5.md`.

# Constraints
- What this repository ships does not change.
- `.aep/product.md` stays exactly as it is.
- The sandbox, the deny rules and every hook stay as they are.
- No check of the site is dropped. Only the step that ran version 5's own check goes.

# Checks
- [ ] The move's program ran with nothing left over: `--from-5` says the project is on version 6
- [ ] Every rule, context, reference, setting and record of version 5 is still there, compared one by one
- [ ] No line outside `.aep/` still calls version 5
- [ ] The built site is the same before and after
- [ ] The repository's own gate passes
- [ ] GitHub's checks pass on the pull request
- [ ] The way back works, tried on a copy

# Out of scope
The plugin of version 5, the wording of `.aep/product.md`, and AEP's own files.

# Decisions

# Needs you

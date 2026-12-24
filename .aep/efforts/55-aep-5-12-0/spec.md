---
status: accepted
title: AEP 5.12.0
effort: low
time: "30m (AEP's files as released, one gate run and one round of checks)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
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
- [ ] AEP's files are 5.12.0's, and `aep check` passes
- [ ] `aep upgrade` lists nothing that this upgrade needs
- [ ] Nothing the site is built from changed: the diff touches `.aep/` alone, and not `product.md`
- [ ] The repository's own gate passes

# Out of scope
Anything outside AEP's own files.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

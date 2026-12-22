---
status: accepted
title: AEP 5.8.2
effort: low
time: 30m
merge: human
bypass: never
allow: []
---

# Outcome
This repository runs AEP 5.8.2, so an agent here asks once for a permission and
keeps working.

# Context
The human, 2026-12-22: "continue your work for upgrades of projects to v5.8.1 but
when v.5.8.2 switch all projects to it". #43 brought 5.8.1.

# Constraints
- The site does not change.

# Checks
- [ ] AEP's files are 5.8.2's, and `aep check` passes
- [ ] `aep upgrade` lists nothing
- [ ] The checks pass on the pull request

# Out of scope
The site, its content and its tests.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

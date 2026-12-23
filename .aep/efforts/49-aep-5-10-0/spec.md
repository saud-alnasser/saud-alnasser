---
status: accepted
title: AEP 5.10.0
effort: low
time: "20m (AEP's files as released, one gate run and one round of checks; not the wait for the human's answer)"
merge: human
bypass: never
product: human
allow: []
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
- [ ] AEP's files are 5.10.0's, and `aep check` passes
- [ ] `aep upgrade` lists nothing new
- [ ] The repository's own gate passes

# Out of scope
Anything outside `.aep/`.

# Decisions
- No review round: AEP's files as released, with every check run by a machine.

# Needs you

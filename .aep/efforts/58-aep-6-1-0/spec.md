---
status: implemented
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
- [x] The move's program ran with nothing left over: `--from-5` says the project is on version 6
- [x] Every rule, context, reference, setting and record of version 5 is still there: 395 files on `main` compared one by one, none lost; the protocol is the same byte for byte under its new name
- [x] No line outside `.aep/` still calls version 5's program or its first page: the setup's own search named four, and each is changed or gone
- [x] The pages version 6 reads speak of jobs, and name no command of version 5: `rules.md`, the two pages in `rules/` and `notes/github.md` reworded, each rule in them kept
- [x] The built site is the same before and after: 82 files, and only the build time in the two `resume.json` files differs
- [x] The repository's own gate passes: the history scan over 147 commits, 0 type errors, the build, and 1,106 browser tests
- [x] The way back works, tried on a copy: reverting the change gives the files of `main`. The setup's `--to-5` alone does too, but for the pages reworded in `rules/`
- [x] GitHub's checks pass on the pull request: all four green on the finished move, before `main` with effort 59 was taken in; they run again on the merged result and are read before it goes in

# Out of scope
The plugin of version 5, the wording of `.aep/product.md`, and AEP's own files.

# Decisions
- The rule that merging waits for Saud, the preview and the ban on numbers stand in `rules.md` itself, since version 6 shows that page at every start and opens the others only when they apply.
- Version 5's contexts, references, skills and scripts stay, unread, because the way back needs them. `rules.md` says so.
- Finished efforts stay as they are: they are records.
- `CODEOWNERS` names the two pages that now hold the rules and the check, as it named the old ones.
- Version 5's plugin stays on. Its hook asks before a merge, a push to `main` and a force-push, and switching that off is Saud's to do.

# Needs you
- The usual answer that let new efforts merge by themselves was version 5's and ends with it. Until Saud says otherwise, every merge waits.

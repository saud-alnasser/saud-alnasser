---
status: implemented
title: The invite on its own line
effort: low
role: ui
time: "30m (one style rule and its test; most of it is waiting for CI)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
reviewed: 299be7ffd4a746c3d4795333c1280c6be3abc380
review: 1 round, nothing found
rounds: 1
took: 15m
---

# Outcome
The Arabic home page holds still on a phone while its font loads, and the sentence that
invites a visitor to pick threads stands on its own line.

# Context
Follows [[efforts/53-the-woven-portfolio/spec]], which merged with one of CI's 1,102 tests red: the
agent merged before reading the result. `/ar/` moved by 0.056 where the test allows 0.05. The
invite began in the middle of a line in the stand-in face and at the start of one in its own, about
190 pixels aside, and a layout shift counts the farthest move over everything that moved.

# Checks
- [x] The invite starts at the start of a line in both languages, on a phone and a desktop: `home.spec.ts` at 360, 390 and 1440 pixels
- [x] The Arabic home page moves less than 0.05 on a phone with a stand-in that has no Arabic: `loading.spec.ts` on GitHub's runner, which has none, in both palettes
- [x] The gate passes here, and every CI job on the pull request is green and read before the merge: 1,106 tests here and there

# Decisions
- The rule is `display: block` on the sentence, on every page width: a different break on a phone
  alone would be one more thing to keep.

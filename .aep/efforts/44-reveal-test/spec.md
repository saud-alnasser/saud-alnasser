---
status: accepted
title: A steady test for the reveal on scroll
effort: low
time: 20m
merge: human
bypass: never
allow: []
---

# Outcome
The browser test for cards that start hidden passes every time, so a red
`integration` means something is wrong.

# Context
After #43 merged, `integration` failed on `main` with 1,083 of 1,084 tests
passing. The test read a card's opacity once, while the card was still fading
out, and got `0.0085` instead of `0`. A rerun of the same commit passed.

# Constraints
- The site does not change.
- The test still fails when a card below the first screen is not hidden.

# Checks
- [ ] The test passes 40 times in a row, in both themes
- [ ] It fails when the rule that hides the cards is taken out
- [ ] The checks pass on the pull request

# Out of scope
The other tests, which already wait for the page to settle.

# Decisions
- The assertion waits for opacity `0` with Playwright's own retry. A fixed pause would be slower and could still miss.
- No review round: one assertion in one test.

# Needs you

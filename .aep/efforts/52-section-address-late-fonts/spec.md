---
status: accepted
title: Section addresses on slow connections
effort: medium
time: "1h (a small script change, its tests, one review round and two gate runs)"
merge: human            # the human wants to be asked about this one (aep open --ask)
grants: own
---

# Outcome
Someone who opens an address that names a section, such as a shared link to
`/ar/#education`, on a slow connection with nothing cached, finds that section's
heading just below the header once the page has finished, in every browser. And the
browser tests of the section links read the page after the jump, so a busy machine
no longer fails them.

# Context
Measured on 2026-12-23. The page is drawn in a fallback face, the browser jumps to the
anchor, and the bundled faces then change the height of what stands above it. Chromium
moves the page to make up for that (scroll anchoring); Safari on iOS has no scroll
anchoring. With it turned off in Chromium, 17 of 80 direct visits on Slow 4G and Slow 3G
ended off, by up to 104 px, the heading under the header. All 1,920 presses on a header link from the CV or
resume landed right, since the faces are cached by then.

# Constraints
- A reader who has scrolled, pressed or typed is never moved. Nor is one whose place the
  browser restores, on a reload or on the way back.
- One step, no animation, with reduced motion or without.
- No limit in a test is loosened.

# Checks
- [ ] A test opens each section's address with scroll anchoring off and the faces held back until after the jump, in both languages and at both sizes, finds the heading where it should stand, and fails without the change
- [ ] A test shows that a reader who scrolled before the faces came, and one who reloads further down, stay where they are
- [ ] `tests/navigation.spec.ts` passes with the faces held back 150 ms and 400 ms, where it failed before
- [ ] Every other test that reads a position or a size before the page settled is found and waits too
- [ ] The repository's own gate passes
- [ ] human: the site looks and behaves as before on the local preview

# Out of scope
Changing the faces, or how the stylesheet swaps them in.

# Decisions

# Needs you

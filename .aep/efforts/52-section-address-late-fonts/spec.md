---
status: accepted
title: Section addresses on slow connections
effort: medium
time: "1h (a small script change, its tests, one review round and two gate runs), then 2h (both review rounds found real cases the first fix missed, and its check was replaced)"
merge: human            # the human wants to be asked about this one (aep open --ask)
grants: own
reviewed: 08ea48128f88dd40e2220a5b453cabab6d6d6c26
rounds: 2
review: 2 rounds, 4 Important and 5 Nit, fixed or corrected; the last fix came after them and was tested again, not reviewed again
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
- [x] A test opens each section's address with scroll anchoring off and the faces held back until after the jump, in both languages and at both sizes, finds the heading where it should stand, and fails without the change: `tests/section-address.spec.ts`, 20 addresses in both colour schemes; the 9 addresses that end off failed 54 times in 54 without it, the heading up to 89 px behind the header, and all pass with it, three times over. On throttled connections (Slow 4G and Slow 3G, compressed as Pages does, scroll anchoring off, a short laptop window among the sizes), 27 of 72 visits to the last three sections ended off by more than 24 px without it, by up to 104 px, and none of 72 with it. Faces that arrive one by one are tested too, in three short windows where the section stands at the page's foot
- [x] A test shows that a reader who scrolled before the faces came, and one who reloads elsewhere on the page, stay where they are: the wheel, the keyboard, a press, a scroll with no input (near and far), a link that quotes a text (near and far), and a reload each have one. With the check for reloads, quoted texts, presses, scrolls or distance taken out, one at a time, at least one of them fails. The wheel and the keyboard are each caught by two checks, so they pass with either one gone
- [x] `tests/navigation.spec.ts` passes with the faces held back 150 ms and 400 ms, where it failed before: at 300 ms 20 of its runs failed; now none does at 150 ms (2 rounds) or 400 ms (4 rounds, in which one page did not open because Windows had run out of sockets)
- [x] Every other test that reads a position or a size before the page settled is found and waits too: the whole suite with the faces held back 300 ms failed in two files only, `tests/navigation.spec.ts` and `tests/education.spec.ts`; both wait now, and `tests/forwards.spec.ts`, which reads the same place, does as well
- [x] The repository's own gate passes: `pnpm scan:history && pnpm check && pnpm build && pnpm test`, in 76 s, on the final version of the fix
- [ ] human: the site looks and behaves as before on the local preview

# Out of scope
Changing the faces, or how the stylesheet swaps them in.

# Decisions
- The page aims again on every `loadingdone`, not once: the Arabic faces can come after the Latin ones.
- Presses, keys, the wheel and a changed anchor count as the reader having moved. So does any scroll that leaves the section elsewhere, which the review asked for: a tap on a phone's status bar makes no other sound. The browser's own jump is a scroll too, and so is the pull of a page that gets shorter under a reader at its foot. So a scroll counts only where the page is as tall as at the scroll before, and a section more than half a screen off is left alone. The second review found the foot; an earlier check by distance alone missed it.
- The last form of that check came after the second and last review round, so no fresh eyes have read it. Its tests and the slow-connection measurement were run again on it.
- A link that quotes a text (`:~:text=`) is left to the browser, also from the review.
- In the tests the faces come after the load event, by way of the stylesheet. Before it Chromium jumps again by itself, which hid the fault half the time.
- The test server sends the ten minutes of caching Pages does. Without it a face was fetched again on every page, which no visitor sees.
- `tests/motion.spec.ts`'s stagger test can fail with the faces held back 400 ms, since the entrance is over before the load event it waits for. It reads too late, not too early, and is left as it was.

# Needs you

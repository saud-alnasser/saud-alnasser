---
status: implemented
title: Browser tests wait for the page
effort: medium
time: "1h (a small script change, its tests, one review round and two gate runs), then 2h (both review rounds found real cases the first fix missed, and its check was replaced)"
merge: auto              # the human's answer on 2026-12-23, written by a hook
grants: own
reviewed: 08ea48128f88dd40e2220a5b453cabab6d6d6c26
rounds: 2
review: "3 readings, the last outside the two rounds: it found that the site script did nothing in Safari, so the script and its tests were taken out; the test fixes stand, with no limit loosened"
took: 1h 43m
bypass: allowed          # the human's answer on 2026-12-23, written by a hook
product: effort          # the human's answer on 2026-12-23, written by a hook
allow: []                # the human's answer on 2026-12-23, written by a hook
---

# Outcome
The browser tests that read where a section link lands read the page after the
browser's jump and after the bundled fonts, so a busy machine no longer fails
them. The site itself is unchanged.

# Context
The effort began with two parts. The first was a script that went to the named section
again once late fonts had moved the page, for Safari on iOS. It was built, and then
taken out on 2026-12-23, before any merge: see Decisions. The second, the tests' early
reading, is what is left.

# Constraints
- No shipped file changes.
- No limit in a test is loosened.

# Checks
- [x] `tests/navigation.spec.ts` passes with the fonts held back 150 ms and 400 ms, where it failed before: with the site script gone, it passes with `tests/education.spec.ts` and `tests/forwards.spec.ts` 644 times in 644 at each delay (2 rounds, both colour schemes); main's versions still fail at 300 ms
- [x] Every other test that reads a position or a size before the page settled is found and waits too: the whole suite with the fonts held back 300 ms failed in two files only, `tests/navigation.spec.ts` and `tests/education.spec.ts`; both wait now, and `tests/forwards.spec.ts`, which reads the same place, does as well
- [x] No shipped file differs from main: `git diff origin/main -- src public astro.config.mjs package.json` is empty
- [x] The repository's own gate passes: `pnpm scan:history && pnpm check && pnpm build && pnpm test`, in 63 s, with the site script gone

# Out of scope
The site's own behaviour, the fonts, and how the stylesheet swaps them in.

# Decisions
- **The site script was dropped, because its premise about Safari was never observed and is wrong.** Do not build it again from the same assumption; first see the fault in a real Safari. What was found on 2026-12-23:
  - The script waited for `loadingdone` on `document.fonts`. Safari has the handler and never fires the event: WebKit bug 304091 (https://bugs.webkit.org/show_bug.cgi?id=304091), and MDN's data (https://github.com/mdn/browser-compat-data/blob/main/api/FontFaceSet.json).
  - Safari 27, on iOS too, has scroll anchoring (https://github.com/mdn/browser-compat-data/blob/main/css/properties/overflow-anchor.json). Only 26 and older lack it.
  - WebKit keeps the anchor and goes to it again after a layout (`m_maintainScrollPositionAnchor` in https://github.com/WebKit/WebKit/blob/main/Source/WebCore/page/LocalFrameView.cpp), so older versions may be right by themselves. Read in the source, not run.
  - The fault, up to 104 px, was only ever measured in Chromium with its scroll anchoring turned off, which does not stand in for Safari.
  - The script and its tests are in this branch's history, up to fea91a9.
- The checks for the site script and for a look at the preview went with it, since nothing shipped changes.
- The test server sends the ten minutes of caching Pages does. Without it a font was fetched again on every page, which no visitor sees.
- `tests/motion.spec.ts`'s stagger test can fail with the fonts held back 400 ms, since the entrance is over before the load event it waits for. It reads too late, not too early, and is left as it was.

# Needs you

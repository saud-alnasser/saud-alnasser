---
status: accepted
title: The woven portfolio
prototype: the-cloth
effort: high
model: strong
role: ui
time: "4h (the design exists and was tried; what is left is bringing it in part by part, the skills' own source, and about 5,000 lines of tests that describe the old page)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
allow: []
---

# Outcome
Whoever Saud sends the address to meets the record as a woven cloth: each thread down it
is a technology, each band across it a project, and picking threads answers which work
holds them. The CV and the resume print calm, in black with one dark blue, and read
better in the software that screens them. The site loads less and answers a press at once.

# Context
Saud tried the prototype `the-cloth` on 2026-12-23 and said: "alright merge all after full
optimization on the website and logic check and avoid sensitive data leakage". The design
was called "very good"; of the documents the calmer version was chosen ("alright do so").
The prototype's record says what was tried, mended and measured.

# Constraints
- No national, student or phone number, and no email address, on the site, in the PDFs or
  in the repository. The form at `#me` stays hidden, stores nothing and sends nothing.
- Every fact comes from `src/content/`. A skill's thread runs through a project only where
  the record backs it.
- The resume is one page with 10mm free at Letter, one column, real text.
- WCAG AA, keyboard reachable, reduced motion honoured, 90 or more on Lighthouse on a
  phone. Every page works with no script.
- `README.md` and `.aep/product.md` stay as they are.

# Checks
- [ ] Each thread, and every pair of threads, names exactly the bands the content gives it, by mouse, touch and keyboard, in both languages: a browser test that reads the content
- [ ] A pick can be let go by the bar, by Escape and by pressing again, focus is never lost, and the bar never covers the end of the page: browser tests
- [ ] What backs each skill is written once, in the content, and both the site and `tests/skills.test.mjs` read it from there
- [ ] The resume is one page with 10mm free at Letter, the CV two, and the PDF checks pass: `pnpm render:pdf && pnpm check:dist`
- [ ] A parser reads at least as many whole words from each of the four PDFs as from the ones on main: the counts, main against this
- [ ] The home page sends fewer bytes than the prototype did before its optimization, blocks the main thread for less time and answers a pick in under 16 ms on a phone at a quarter of this machine's speed: five alternating runs, with the spread
- [ ] Nothing on a page moves more than 0.05 while it loads: the same runs
- [ ] Lighthouse passes its limits on every page: `pnpm lighthouse`
- [ ] A jump to any section or project lands under the header at once, before and after the page is idle, and a reload keeps its place: browser tests
- [ ] The form prints what is typed, stores nothing and sends nothing: `tests/document-form.spec.ts`
- [ ] Nothing private is in the built site, the PDFs, their metadata, the JSON Resume, the pictures, the diff or the pull request: a scan of each, and `pnpm scan:history`
- [ ] No test of behaviour that still exists was dropped: each removed or changed case is named with why
- [ ] The repository's gate passes, and CI on the pull request
- [ ] After the merge, the live site serves it: `scripts/check-live.sh`

# Out of scope
New content, the README, an address of its own for the site, writing the LinkedIn address
as text on the documents.

# Decisions

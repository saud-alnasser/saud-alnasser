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
reviewed: 5955d456dfaef640d37fb3c17c80aef48e89754d
rounds: 2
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
- [x] Each thread, and every pair of threads, names exactly the bands the content gives it, by mouse, touch and keyboard, in both languages: a browser test that reads the content
- [x] A pick can be let go by the bar, by Escape and by pressing again, focus is never lost, and the bar never covers the end of the page: browser tests
- [x] What backs each skill is written once, in the content, and both the site and `tests/skills.test.mjs` read it from there
- [x] The resume is one page with 10mm free at Letter, the CV two, and the PDF checks pass: `pnpm render:pdf && pnpm check:dist`
- [x] A parser reads at least as many whole words from each of the four PDFs as from the ones on main: the counts, main against this
- [x] The home page sends fewer bytes than the prototype did before its optimization, blocks the main thread for less time and answers a pick in under 16 ms on a phone at a quarter of this machine's speed: five alternating runs, with the spread
- [x] Nothing on a page moves more than 0.05 while it loads: the same runs
- [ ] Lighthouse passes its limits on every page: `pnpm lighthouse`
- [x] A jump to any section or project lands under the header at once, before and after the page is idle, and a reload keeps its place: browser tests
- [x] The form prints what is typed, stores nothing and sends nothing: `tests/document-form.spec.ts`
- [ ] Nothing private is in the built site, the PDFs, their metadata, the JSON Resume, the pictures, the diff or the pull request: a scan of each, and `pnpm scan:history`
- [x] No test of behaviour that still exists was dropped: each removed or changed case is named with why
- [ ] The repository's gate passes, and CI on the pull request
- [ ] After the merge, the live site serves it: `scripts/check-live.sh`

# Out of scope
New content, the README, an address of its own for the site, writing the LinkedIn address
as text on the documents.

# Decisions
- "alright merge all after full optimization on the website and logic check and avoid
  sensitive data leakage" (Saud, 2026-12-23) is read as accepting the design, two lines of
  `product.md` included that it does not follow as worded; new wording is under `# Needs you`.
- Taken from the prototype: the cloth, its motifs and threads, the page's and the loom's
  scripts, the documents' styles, because each was tried by Saud, audited and measured.
  Brought in as files and then cleaned, never merged.
- Not taken as it was: what backs a skill stood in two tables, one in a test and one in the
  site. It is a `backing` field in `src/content/skills/` now, and both read it.
- The `featured` mark, the logos with `simple-icons`, the filter's and the tiles' strings and
  the reveal drew nothing any more, so they went with their rules and fixtures.
- The form's token is imported by the page's script, so it is written once.
- The opening weave runs 1.5 seconds, past the 400ms the site keeps to: once, on the cloth
  alone, with no text in it. The motion test names it as the one exception.

- GitHub's runner found the name fitting its line on a 390 pixel phone by 0.7 of a pixel, so
  rounding decided whether it broke. It has room at every phone width now, with a test, and so has the name on the
  CV and resume pages, which broke in two beside the QR code. The phone
  cases of `loading.spec.ts` place letters between pixels, as phones do; Linux at a desktop's
  density does not.
- Review round 2 found that the bar's height, set as a custom property on the root, restyled the
  whole page a second time on every pick. It is set on the root itself now.
- Review round 1 found three Important faults, all fixed with a test each: the cloth said a
  technology was in no project where the record only knows that none lists it; the swatches
  could be focused and pressed with no script; and a screen reader could miss the first answer.
  Its Nits are fixed too, the skill groups' keywords back in the content's order among them.

**Tests removed or changed, and why.** Behaviour that still exists kept its case.

| File | What changed |
| --- | --- |
| `technologies.test.mjs` | gone: no logo is shown, so no licence is owed |
| `home.spec.ts` | tiles, count-up, glow, section icons, logo credits, monogram and grid columns gone with those parts; reading order, first screen and skill groups read for the new page |
| `work.spec.ts` | cards, badges, featured card, filter and the highlights' fold gone; every project and placement is now read whole from the content, where one of each was |
| `education.spec.ts` | the degree's courses are in view rather than folded; the fold's cases moved to the online courses |
| `motion.spec.ts` | the reveal and a card's lift gone; the stagger is asserted on a document, the weave on the home page |
| `contrast.spec.ts` | raised card, credits, chips and glow gone; threads picked added |
| `layout.spec.ts`, `menu.spec.ts`, `theme.spec.ts`, `pages.ts` | the new widths, header height and palette; both documents print at 10pt |
| `navigation.spec.ts` | the first section's link leads to the very top; a click that scrolled the page by itself taken out |
| `resume.spec.ts` | the new section order; technologies on both documents; no spacer beside the name |
| `cloth.spec.ts`, `loading.spec.ts` | new |

**Measured** on this machine, a phone at a quarter of its speed and 1.6 Mbit/s, the site live
before this change (`main` at `b0863fb`) against this, five runs each in alternation, the
middle one:

| Page | Sent | Largest paint | Blocked (all five) | Moved |
| --- | --- | --- | --- | --- |
| `/en/` | 78 to 96 KB | 784 to 960 ms | 189 (123-315) to 293 (245-503) ms | 0 to 0 |
| `/ar/` | 183 to 204 KB | 1124 to 1036 ms | 522 (470-710) to 382 (325-412) ms | 0 to 0.004 |
| `/en/resume/` | 54 to 87 KB | 684 to 856 ms | 99 (91-129) to 0 ms | 0 to 0.004 |
| `/ar/resume/` | 159 to 142 KB | 824 to 892 ms | 165 (146-171) to 0 (0-2) ms | 0.008 to 0.015 |

**The redesign costs weight**: three of the four pages send more than before, so the outcome's
"loads less" holds against the prototype and not against the site it replaces. A press shows on
the screen after about 77 ms on that phone, where the old filter took about 35 (48 presses each,
54 to 141 against 11 to 57); its own script and layout take 7 to 10 ms, which is what the check
above counts. An earlier table here named the cloth's first version `main` by mistake; the
check on the prototype's own optimization stands on those runs (112 to 96 KB, 627 to 420 ms
blocked, a pick 97 to 13 ms).

Lighthouse, three runs a page: speed 93 on `/ar/`, 97 to 99 elsewhere, and 100 for
accessibility, best practices and search on all.

**Whole words pdf.js reads**, the live site's PDFs against these, of the words on each page:

| Document | Live | Now |
| --- | --- | --- |
| English CV | 540 of 542, 3 pages | 557 of 557, 2 pages |
| Arabic CV | 145 of 534, 3 pages | 508 of 550, 2 pages |
| English resume | 213 of 213 | 234 of 234 |
| Arabic resume | 45 of 216 | 214 of 237 |

# Needs you`.
- Taken from the prototype: the cloth, its motifs and threads, the page's and the loom's
  scripts, the documents' styles, because each was tried by Saud, audited and measured.
  Brought in as files and then cleaned, never merged.
- Not taken as it was: what backs a skill stood in two tables, one in a test and one in the
  site. It is a `backing` field in `src/content/skills/` now, and both read it.
- The `featured` mark, the logos with `simple-icons`, the filter's and the tiles' strings and
  the reveal drew nothing any more, so they went with their rules and fixtures.
- The form's token is imported by the page's script, so it is written once.
- The opening weave runs 1.5 seconds, past the 400ms the site keeps to: once, on the cloth
  alone, with no text in it. The motion test names it as the one exception.

- Review round 2 found that the bar's height, set as a custom property on the root, restyled the
  whole page a second time on every pick. It is set on the root itself now.
- Review round 1 found three Important faults, all fixed with a test each: the cloth said a
  technology was in no project where the record only knows that none lists it; the swatches
  could be focused and pressed with no script; and a screen reader could miss the first answer.
  Its Nits are fixed too, the skill groups' keywords back in the content's order among them.

**Tests removed or changed, and why.** Behaviour that still exists kept its case.

| File | What changed |
| --- | --- |
| `technologies.test.mjs` | gone: no logo is shown, so no licence is owed |
| `home.spec.ts` | tiles, count-up, glow, section icons, logo credits, monogram and grid columns gone with those parts; reading order, first screen and skill groups read for the new page |
| `work.spec.ts` | cards, badges, featured card, filter and the highlights' fold gone; every project and placement is now read whole from the content, where one of each was |
| `education.spec.ts` | the degree's courses are in view rather than folded; the fold's cases moved to the online courses |
| `motion.spec.ts` | the reveal and a card's lift gone; the stagger is asserted on a document, the weave on the home page |
| `contrast.spec.ts` | raised card, credits, chips and glow gone; threads picked added |
| `layout.spec.ts`, `menu.spec.ts`, `theme.spec.ts`, `pages.ts` | the new widths, header height and palette; both documents print at 10pt |
| `navigation.spec.ts` | the first section's link leads to the very top; a click that scrolled the page by itself taken out |
| `resume.spec.ts` | the new section order; technologies on both documents; no spacer beside the name |
| `cloth.spec.ts`, `loading.spec.ts` | new |

**Measured** on this machine, a phone at a quarter of its speed and 1.6 Mbit/s, the site live
before this change (`main` at `b0863fb`) against this, five runs each in alternation, the
middle one:

| Page | Sent | Largest paint | Blocked (all five) | Moved |
| --- | --- | --- | --- | --- |
| `/en/` | 78 to 96 KB | 784 to 960 ms | 189 (123-315) to 293 (245-503) ms | 0 to 0 |
| `/ar/` | 183 to 204 KB | 1124 to 1036 ms | 522 (470-710) to 382 (325-412) ms | 0 to 0.004 |
| `/en/resume/` | 54 to 87 KB | 684 to 856 ms | 99 (91-129) to 0 ms | 0 to 0.004 |
| `/ar/resume/` | 159 to 142 KB | 824 to 892 ms | 165 (146-171) to 0 (0-2) ms | 0.008 to 0.015 |

**The redesign costs weight**: three of the four pages send more than before. A press shows on
the screen after about 77 ms on that phone, where the old filter took about 35 (48 presses each,
54 to 141 against 11 to 57); its own script and layout take 7 to 10 ms, which is what the check
above counts. An earlier table here named the cloth's first version `main` by mistake; the
check on the prototype's own optimization stands on those runs (112 to 96 KB, 627 to 420 ms
blocked, a pick 97 to 13 ms).

Lighthouse, three runs a page: speed 93 on `/ar/`, 97 to 99 elsewhere, and 100 for
accessibility, best practices and search on all.

**Whole words a parser reads**, main against this: English resume 157 of 157; Arabic resume 86 to
111 of 128 with pdf.js; Arabic CV 2 to 242 of 276 with pdf.js, 156 to 261 with `pdftotext`; English CV 318 of 320 and 320.

# Needs you
- `product.md` says "one type family per script" and "no decorative imagery". The site now has a
  display face for names and headings, and motifs. Proposed: "one text face and one display face
  per script", and "no imagery that says nothing about the record".
- The new Arabic (`src/lib/woven.ts`, the motifs' names) is an agent's draft for Saud to read.

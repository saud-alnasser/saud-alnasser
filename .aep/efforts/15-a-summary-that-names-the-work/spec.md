---
status: implemented
title: A summary that names the work
builds-on: [13-one-page-resume-and-clean-generation]
effort: low
merge: human
bypass: never
allow: []
---

# Outcome
The resume opens with a paragraph that names the work: what the desktop
software tracks and runs on, what the npm package caches and when, and the
language work in Rust that nothing else on the resume shows. It does not name
Mudaraj. The resume is still one page in both languages, on A4 and on Letter,
published and filled, and the added length comes out of the headroom effort 13
bought, not out of the type size.

That paragraph read this way until 2026-09-11, when the resume took a summary
of its own ([[efforts/17-a-resume-summary-of-its-own/spec]]) that names Mudaraj
as the prototype its entry calls it and carries no language work.

# Context
[[efforts/13-one-page-resume-and-clean-generation/spec]] cut the profile
summary to one sentence to reach one page. What survived named the work only
as categories: "offline-first desktop software, a published npm package, and a
bilingual web platform built with a team of six". Saud read it on the
generated document on 2026-09-11 and it said nothing, which was the one test
that sentence had to pass.

- **No noun in it was a thing.** A reader learned that desktop software, a
  package and a platform existed, not what any of them did, in the first
  paragraph an employer reads.
- **The heaviest clause described a prototype.** The bilingual platform is
  Mudaraj, a Saudi Electronic University senior project built as a prototype,
  as its own entry says further down the same page. The summary led with it
  and said none of that, so it claimed more than the entry.
- **The resume showed no language work.** Its two project entries are
  `rentable` and Mudaraj. The PL/0 compiler, the Monkey interpreter and the
  language in draft were on the CV, the work page and both JSON documents, but
  not on the resume, and the summary was the only line there with room.

The change is the `summary` field of `src/content/profile.yaml` in both
languages, the comment above it, and the profile block of `README.md` that
`pnpm readme` generates from it.

# Constraints
- Everything earlier efforts constrain still binds: one content source, two
  languages with one set of facts, two themes, parser-safe documents, no
  contact detail in any published file, the form behind its marked address,
  the quality gates, and the resume's one page.
- Length is paid out of headroom, never out of type size.
  `scripts/render-pdf.mjs` refuses the latter in its own failure message, and
  the 10mm floor exists because a document that fits by a hair on one machine
  is two pages on another.
- No fact enters the summary that the content source does not carry as an
  entry under `src/content/projects/`, so the summary can be checked against
  the record.
- Three sentences at most: `src/content/README.md` says two or three, and the
  home page and the CV render the same text.

# Checks
- [x] The English summary names `rentable`'s stack, states what the npm package caches and when, and names the PL/0 compiler, the Monkey interpreter and the language in draft; every clause resolves to something a reader could look up, and the Arabic makes the same claims in the same three sentences: true when the change merged; effort 17 later removed the language-in-draft clause in both languages (see Decisions)
- [x] Neither language's summary contains Mudaraj's name, a team of six, a senior project or a bilingual platform, and `src/content/projects/mudaraj.yaml` is untouched, its entry still printing on the resume and the CV: the change left that file alone
- [x] `pnpm render:pdf` writes `resume.en.pdf`, `resume.ar.pdf` and their filled copies at one page on A4 and at Letter, each with at least 10mm of the last page free at Letter: the resume kept 15.4mm free at Letter
- [x] `pnpm build` prints `[localized] 0 gaps`, and `pnpm check`, `pnpm check:dist`, `pnpm test` and `pnpm test:content` pass: all passed before the merge
- [x] `pnpm check:dist` reports `readme profile: README.md carries the profile as src/content/ states it`, and the no-contact-details and identifiers checks pass over `README.md` and every published file: the regenerated README passed the dist check
- [x] The comment above the field says what the summary is for, that it was cut and refilled on 2026-09-11, why Mudaraj is absent, and that lengthening it again means measuring again: true when ticked; effort 17 replaced it (see Decisions)

# Out of scope
- Mudaraj's entry, on either document. Only the summary stops pointing at it;
  removing the entry would take finished work off the resume.
- The degree and the training placement. Both were candidates for the third
  sentence, but the education and experience sections carry them whole a few
  centimetres further down the same page.
- `cachescribe` returning to the resume as an entry. The clause in the summary
  is deliberately that work's only appearance on the resume.
- The CV's length, and a separate CV summary. The CV shares the field and gets
  the longer summary too, which is what one content source means.

# Decisions
- Mudaraj is named and alluded to nowhere in the summary: its entry states it
  is a prototype and a senior project, and a summary leading with it claimed
  more than the entry. The entry stays, unchanged, on both documents.
- Reversed on 2026-09-11 by [[efforts/17-a-resume-summary-of-its-own/spec]],
  for the resume: the resume reads its own paragraph, which names Mudaraj as a
  prototype built for a bachelor's senior project. That qualifier answers the
  objection without the silence. `summary` itself still has no Mudaraj, and
  the entry is still unchanged.
- The language work goes into the summary, because the resume's project
  entries carry none and the CV is not the document an application takes.
- Reversed on 2026-09-11 by [[efforts/17-a-resume-summary-of-its-own/spec]]:
  the resume now names only what its own projects section prints, so no
  language work appears on it. This remedy was the only one while one field
  served both documents. The language-in-draft clause left `summary` entirely:
  it is Nova, its entry is `status: in-progress`, and `isShown()` keeps it out
  of every output, so the clause pointed at nothing a reader could reach.
- The npm package keeps its clause, stating what it caches and when: effort 13
  removed `resume: true` from `cachescribe`, so this clause is that work's only
  appearance on the resume.
- The third sentence calls the language "in draft", the same words its entry
  uses, so a reader does not take a finished language from the line.
- The comment above the field says to measure before lengthening: at about
  five printed lines with 15.4mm to spare, the summary is what breaks the fit
  next, and the failure shows as a page count, not as a sentence.
- Replaced on 2026-09-11 by [[efforts/17-a-resume-summary-of-its-own/spec]]:
  that comment now covers two fields, what each is for and which outputs read
  it, and the measuring instruction belongs to the resume's field, since the CV
  has no page count to hold.
- The headroom measured here is the headroom the runner sees: effort 13
  bundled Source Sans 3 and subset the Arabic faces so the page count stopped
  depending on the rendering machine. If that were wrong, the integration run
  would fail on the page count, naming the language, paper and copy.

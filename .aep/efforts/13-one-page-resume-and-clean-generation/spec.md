---
status: implemented
title: One-page resume and clean generated file
builds-on: [11-private-download-form]
effort: high
review: two rounds; the first found the headroom floor measuring baselines instead of ink, no lower bound on the QR module and a title restore that a throwing print skipped, the second a QR floor fooled by a longer address and a spacer test that could not fail, all fixed
merge: human
bypass: never
allow: []
---

# Outcome
The resume Saud generates through the form is one page, carries nothing but
the document, and lands on disk under the name the published file already
uses. The CV and the resume are redesigned as one pair, still one column of
real text that a parser reads as before, and the GitHub address sits in each
document's header as a QR code. What the resume gives up to reach one page,
the CV keeps: the CV is the whole record, the resume the document an
application takes. Each document page says which of the two it is.

# Context
[[efforts/7-document-downloads-and-contact-details/spec]] moved the document
that carries Saud's email and phone into the reader's own browser, and
[[efforts/11-private-download-form/spec]] put it behind an address only Saud
uses. The page fills its contact line and prints. That is the document Saud
sends with an application, and nothing in the repository looked at it. The
file Saud generated on 2026-09-11 showed four defects:

- Chrome's print header and footer at the foot of both pages (title, address,
  page number, timestamp), drawn in the margin `@page resume { margin: 10mm }`
  left. The published PDF never showed it because the render step switches the
  furniture off. The checks of efforts 5 and 7 that the document has no
  positioned header or footer stayed true: the furniture is the browser's.
- Two pages, US Letter. [[efforts/5-sections-and-resume/spec]] widened the
  budget to two pages on 2026-09-10, when the English resume fit A4 and cleared
  Letter by less than a line, and Saud took the wider budget over bundling a
  print face. A two-page short resume is the one thing a short resume may not
  be.
- A different name: Chrome names a printed PDF after the page title, so the
  file saved as `Resume - Saud Alnasser.pdf` beside the published
  `resume.en.pdf`.
- A look chosen in [[efforts/3-site-redesign/spec]] for a parser: a grey band
  across every heading and no hierarchy. Saud asked on 2026-09-11 for a resume
  worth looking at, and for the division to be plain.

Measured on `main` on 2026-09-11, the English resume had about 31mm to lose at
Letter and the Arabic about 18mm. The mechanism behind the furniture is in
[[efforts/13-one-page-resume-and-clean-generation/evidence/prototypes/print-furniture-and-the-page-box]].

# Constraints
- The type size floor is 10pt and does not move: a document that will not fit
  is fixed in its content, never its type size.
- Nothing about the look is bought with parser safety: no sidebar, two-column
  body, icon standing in for a word, or skill drawn as a bar. The one named
  exception is the QR code, one field of the contact line.
- The white space a generated resume prints with is the document's own, and the
  page stays inside the roughly 6mm a desktop printer cannot reach.
- The form, its marker and the contact rule are untouched: no email or phone in
  any published file, the form stores and sends nothing, opens only at the
  marked address, and both document pages work without script.
- A shortened text is still true, cut no further than one page needs, and it is
  the content source's, so the site, the CV and both JSON documents show it.
- Everything the prior efforts constrain still binds: free static hosting, one
  content source, two languages with one set of facts, truthful academic
  status, no tracking, no external request, stacked changes through Graphite.

# Checks
- [x] A render of each resume page taken with the header and footer switched on carries no page title, address, page number or date stamp, in both languages, while the same render of a CV page does, so the check can fail: the furniture render in `scripts/render-pdf.mjs` passes, and putting a margin back on the resume or taking the furniture off the CV each failed it
- [x] `@page resume` has no margin and the resume's article carries the same 10mm as padding, so the published text sits where it did: a before-and-after render put the first line in the same place
- [x] The resume is one page in English and Arabic, on A4 and Letter, published and filled, on the CI runner: integration passed on #14 and the deploy that followed succeeded, both running `pnpm render:pdf` and `pnpm check:dist`
- [x] Every render reports the unused height on the last page, and the render step refuses a second page or less than 10mm free at Letter, naming the locale, paper and copy: it refused the English resume at 5.3mm and again at 9.8mm before the fit was finished, and ends at 20.7mm free at Letter in both languages
- [x] `resumePages` in `scripts/check-dist.mjs` refuses a second page, with a comment saying why the budget changed back
- [x] Everything the resume no longer shows is still on the CV page, in both CV PDFs and in both `resume.json` documents, and no entry leaves `src/content/`: cachescribe is on both CV pages, in `cv.en.pdf` and `cv.ar.pdf` and in 13 projects of each JSON document, and absent only from the resume; `[localized] 0 gaps`, `pnpm test:content` passed
- [x] Each content edit is recorded with its text before and after in both languages, and is still true: the resume marker off cachescribe, and shorter summaries for the profile, mudaraj and the Al Othaim placement
- [x] The type size is untouched at 10pt: the only `10pt` in the diff is in comments, and the theme test's floor case passed unedited
- [x] Both document pages have no `<table>`, no `<img>` and nothing positioned carrying content, and the extraction check finds the name and every entry's lines in reading order over `resume.en.pdf`, `cv.en.pdf` and the filled copy of each: `documentHazards` and the extraction check passed unedited
- [x] The redesign changes class strings and comments only in `CvDocument.astro`, and the band and its `--band` token are gone: headings are accent type over a hairline rule at the same `tracking-[0.025em]`, so `pdftotext -layout` does not space the letters
- [x] The 20px gap under a resume heading still keeps the first entry's dates beside its title in the extracted text: read from the extraction, not the rule
- [x] Nothing inside either document declares a background colour, so the print no longer depends on the reader's background-graphics setting: `tests/theme.spec.ts` walks the article and finds no non-transparent `background-color`
- [x] The redesign's effect on the fit is measured: it returned 19px on each resume, less than half the 40px estimated, because the band's lower padding sat inside the pinned 20px gap
- [x] Every colour meets WCAG AA in both palettes and Lighthouse scores at least 90 on the three categories for the home, CV and resume pages in both languages on mobile: the contrast tests and axe passed locally, and Lighthouse passed in integration on #14 (it fails locally on a Windows `EPERM` in chrome-launcher)
- [x] A document generated through the form saves as `resume.<locale>.pdf` or `cv.<locale>.pdf`: `tests/document-form.spec.ts` reads `document.title` as `resume.en`, `resume.ar`, `cv.en` or `cv.ar` when `window.print()` is called
- [x] The page's own title returns after the print call, after `afterprint` and after a dismissal, and a reader who dismisses never sees it change: a dismissal case asserts the title never moved
- [x] The file name is written down nowhere new and the pages behave as before without script: the title is read from the download control's `href`, and the no-script control is the plain link to the published PDF
- [x] Each document page shows one line naming what that document is for, in both languages, above the actions row, and in no PDF: `check:dist` printed that both pages say it in 2 languages and none of 8 rendered documents does; the row still holds one element
- [x] The header of each document carries one QR code at error correction level H, dark on a light plate in both themes, with the GitHub mark drawn inside the same SVG, and the contact line carries no GitHub address in text: the browser cases and the positioned-element case passed
- [x] On screen the code is the link to the address and names it for assistive technology: a case per document page
- [x] The code in each rendered PDF decodes to exactly the address in `src/content/profile.yaml`, with modules at least 0.4mm: `qrCode` decoded `https://github.com/saud-alnasser` from page one of all four PDFs at 0.52mm, failed on a mismatched address and on no code, and failed a 66-character address at 0.37mm
- [x] Changing the address in the content source changes what the code decodes to, with no other edit: a changed address decoded on all four documents, then put back
- [x] `documentHazards` refuses a `<table>`, an `<img>` and any graphic in the document but the code: a second four-pixel `<svg>` failed it
- [x] The icon bodies live in one module that `Icon.astro` and the QR component both read: `src/lib/icons.ts`, and 596 cases over the layout, home, work and education pages passed
- [x] The code costs the fit nothing: the article measured 1033.9px on `/en/resume/` with the code and without, and a browser case bounds the code to the name block's height
- [ ] The code is printed and scanned once with a phone, recording box size, module size and whether it read first time: the box is 21.2mm and the module 0.52mm, but the scan was never recorded
- [x] Source Sans 3 is bundled for Latin beside Noto Naskh Arabic, with its licence, first in the stack and the system stack behind it, and every render reports both faces loaded: renders name Source Sans 3 400 and 700 and Noto Naskh Arabic 400 and 700, served under the base path
- [x] Nothing still says the resume may run to two pages: `grep -rnE -i "two pages|two-page|at most 2|pages: 2"` over `scripts/`, `src/`, `docs/`, `.aep/` and `AGENTS.md` returns only sentences that record it as history
- [x] Effort 5's spec says one page and points here for why: five dated notes link this effort, at its page-budget requirement and check, its constraint on the resume's size, its assumption about headroom and its risk about the budget, every earlier word kept
- [x] `docs/development.md` says the resume is refused past one page, that a generated resume has no header or footer while a generated CV does and why, and that the QR code is the route to the GitHub address
- [x] The comments in the stylesheet, the document component and both scripts describe what the code does; `.aep/contexts/repository.md` was corrected and `AGENTS.md` needed no change
- [x] `pnpm build`, `pnpm check`, `pnpm test`, `pnpm test:content`, `pnpm render:pdf`, `pnpm check:dist` and `node .aep/scripts/validate.mjs` pass: all green before the merge of #14

# Out of scope
- The generated CV's print furniture: the furniture lives in the margin, a
  five-page document needs that margin on every page, and padding applies only
  at the ends of a box.
- A PDF library or a second renderer in the browser: the generated document is
  a print of the page the reader is on, with no dependency.
- A sidebar or two-column resume: put to Saud on 2026-09-11 and declined, as the
  layout parsers most often scramble.
- New content: nothing is added to or removed from the content source.
- The order of any section, settled in effort 7.
- A JSON Resume document for the resume: the machine-readable output follows
  the CV.
- The site's own pages: home, work, education, the cards, the dialogs and the
  controls.
- Reviewing the Arabic: new strings are drafts until Saud reads them on the
  published site.

# Decisions
- `@page resume { margin: 0 }` with the 10mm returned as padding on the resume's article: one rule both the published render and a reader's print read. A PDF library in the browser would be a second renderer to keep in step; asking the reader to untick headers and footers would be forgotten.
- A generated file takes its name from the download control's `href`, set for the print and restored on three paths: a `data-` attribute would be a second copy of the name, and renaming the published file would put Saud's name in a public file name, which Saud did not choose.
- The title restore sits in a `finally`; the contact line is deliberately not cleared there, because the page is still printing when `print()` returns, as 40 failing cases showed.
- The redesign is type, rule and colour in the stylesheet and class strings, with the markup untouched, so every guarantee resting on the document's shape holds unchanged.
- The QR code is encoded at build as one inline SVG, a pure function of `profile.yaml`: a committed SVG drifts from the address, a QR service is an external request, and a script-drawn code races the render and breaks the no-script pages.
- The GitHub mark sits inside the SVG over a knockout of eight modules square, and the plate is a `<rect>`, so nothing is positioned and the code prints dark on light in both themes.
- The code is 21.2mm, sized to the name block beside it, with modules of 0.52mm and the standard's four-module quiet zone: 0.6mm modules would have cost 13px the resume did not have.
- `qrCode` refuses a module under 0.4mm and reads the symbol's version from the decode, so a longer address cannot slip past the floor.
- Any profile other than GitHub stays as text, so no network leaves the document for lack of a code.
- The QR code ends the "no image" rule efforts 5 and 7 and `documentHazards` held. Saud chose on 2026-09-11 to replace the address text with the code, knowing a parser then finds no GitHub address; `basics.profiles[].url` in both JSON documents still carries it.
- The code carried the GitHub address from 2026-09-11. Reversed on 2026-09-22 by [[efforts/27-the-linkedin-address-as-the-code/spec]]: the code carries the LinkedIn address with the LinkedIn mark, and the contact line writes no profile out, by Saud's decision.
- The render step refuses a last page with less than 10mm free at Letter: 16px of headroom failed on 2026-09-10, 10mm is more than twice that, and Saud chose the floor over reporting alone on 2026-09-11.
- The floor measures the lowest ink on the page, not the last baseline: the baseline read 10.6mm where the English resume had 9.8mm, a bias of opposite sign in each language.
- The cuts went in a fixed order and stopped at the floor: the redesign's height, cachescribe off the resume (effort 7's standing instruction, as the oldest of the three projects and kept whole on the CV), the profile summary, mudaraj's summary, then the placement summary's list. That last replaced the planned bullet cut because it repeated what the four bullets say.
- The budget tightened to one page only after the content fit, so no build was red on purpose.
- The render step's refusal is named `resume-has-no-headroom`, as designed: the first build shipped `resume-too-tight`, and the closing search caught it.
- A bundled print face was declined on 2026-09-10 and earlier on 2026-09-11, and the effort first set out to reach one page by content alone. Reversed on 2026-09-11 by Saud on the runner's measurement: the runner put the English resume at two pages with 25.4mm on the second where this machine had 15.0mm free, a divergence of about 40mm against 17.8mm left in every allowed content lever.
- Source Sans 3 rather than Noto Sans: more economical for the English resume, which is the one under pressure, and 31KB subset against 310KB for the Arabic files. It also returned 5.7mm at Letter.
- The assumption that dropping one project and the redesign's height would reach one page was falsified on 2026-09-11 by the runner; those cuts stand.
- The assumption that the filled contact line might cost a line was retired on 2026-09-11: the filled copies measure the same as the published ones.
- Effort 5's spec gained five dated notes rather than a rewrite. That write into a landed spec led Saud to add [[rules/past-efforts]] on 2026-09-11.

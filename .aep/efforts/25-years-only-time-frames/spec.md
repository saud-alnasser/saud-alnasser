---
status: implemented
title: Years-only time frames
effort: low
review: findings fixed, the month check moved into check:dist and the university's period asserted in the tests
merge: human
bypass: never
allow: []
---

# Outcome
A reader of any page or either document sees a time frame as one year,
"2024", or as two, "2022-2026", and an ongoing one as a year and the locale's
word for the present. The university reads 2022-2026. The content under
`src/content/` keeps its precision, the ordering does not move, and the JSON
Resume documents carry what was authored.

# Context
Every time frame the site and the documents printed carried a month. A
project, an experience entry and an institution each have a `period`, authored
to the month, and one function, `formatPeriod` in `src/lib/i18n.ts`, prints it
everywhere: the work page cards, the education page's institution cards and
online-courses node, the rows of the CV and the resume, and so the four PDFs.
It printed each end at the precision written, joined by the locale's word for
"to": "Mar 2024 to Nov 2024" for work done in one year, "Sep 2023 to Sep 2026"
for the degree.

On 2026-09-22 Saud asked for years alone: one year when the work falls in one,
a range of two when it does not, no month or day anywhere. Saud also said the
university's time frame is 2022 to 2026, where the entry said 2023-09 to
2026-09.

The content is right to keep the month: `src/lib/order.ts` sorts by it, and
`/en/resume.json` and `/ar/resume.json` carry the dates as written. Only what a
reader sees was wrong.

# Constraints
- One function prints every period, so the change is one edit and the tests
  and the dist check read the expectation from the code. No component grows a
  format of its own.
- The content contract does not change: `iso8601` still accepts a year, a
  month or a day, and no content file is coarsened to make the display
  coarser.
- The resume stays one page; `scripts/render-pdf.mjs` enforces it.
- Strings a reader sees live in `strings`, per locale.

# Checks
- [x] Called in a test, `formatPeriod` gives `2024`, `2023-2025` and `2024-Present` in English and `2024`, `2023-2025` and `2024-الآن` in Arabic, for a period inside one year, across two, and without an end: `tests/periods.spec.ts` asserts the six calls, and `pnpm test -- tests/periods.spec.ts` passed in both palettes
- [x] On the work, education, CV and resume pages in both languages, every `[data-period]` element matches `^\d{4}(-(\d{4}|Present|الآن))?$`, each page has at least one, and the existing period assertions in `tests/work.spec.ts`, `tests/education.spec.ts` and `tests/resume.spec.ts` still pass unchanged: the eight page cases in `tests/periods.spec.ts` passed, expecting each route's count of periods from the content, `pnpm test` 634 passed
- [x] `pdftotext` over `cv.en.pdf` and `resume.en.pdf` prints no English month abbreviation followed by a year except a certificate's full date, which has the day first: 0 matches in either; the 8 matches with a day before them are the 2021 certificate dates; `scripts/check-dist.mjs` now runs this check and names the first offender
- [x] `git diff main -- src/content/` names only `src/content/education/saudi-electronic-university.yaml`, in it only the period's `start` and `end` (now `"2022"` and `"2026"`), and `src/content/README.md`: `git diff --stat` showed 2 insertions and 2 deletions in the entry, plus the README sentence
- [x] Both JSON Resume documents carry the university's `startDate` as `2022` and `endDate` as `2026`, and every project's dates at the month precision `main` carries: one education entry with those years, and thirteen projects all at `YYYY-MM`, as on `main`
- [x] The education page and the four document pages print `2022-2026` for the university, asserted through the content: each of the six built pages carries it once and `2023-2026` nowhere; the education and document tests assert it through `formatPeriod`, `pnpm test` 642 passed
- [x] The Arabic pages print the same years with the Arabic word for the present, each range in one left-to-right piece with the start first: a screenshot of `/ar/cv/` and `/ar/education/` showed it
- [x] The "Dates" line of `src/content/README.md` says a period is authored to whatever precision is known and printed as years alone; the header comment of `src/lib/i18n.ts` describes the year-only form; the comment in `src/lib/languages.ts` no longer contrasts the test's year with finer dates: the README line ends with `2024` and `2022-2026`, and the languages comment says the year alone "as a period prints"
- [x] `pnpm build` prints `[localized] 0 gaps`, and `pnpm build`, `pnpm check`, `pnpm render:pdf`, `pnpm check:dist`, `pnpm test`, `pnpm test:content` and `pnpm scan:history` exit 0, with both resumes, published and filled, at one page above the floor: all exited 0; the resumes kept 36.3mm to 54.8mm free published and 31.0mm to 49.5mm filled, unchanged from `main` because the period shares its line with the title

# Out of scope
- The certificate issue dates. A certificate's `date` is one day, not a time
  frame, and `formatDate` still prints it in full. Making it a year is one call
  in `Certificate.astro` and one in `CvDocument.astro`, and a separate ask.
- The language test's year, which `src/lib/languages.ts` already prints alone.
- The precision of any other content entry: every project and the training
  placement keep their months.

# Decisions
- The range mark is an unspaced hyphen, as Saud wrote it, not an en dash: a
  resume parser reads "2022-2026" as a range, and a hyphen between numbers is a
  number separator to the bidi algorithm, so the Arabic pages keep the range
  left to right with the start first. An en dash is one character in one
  function if it is wanted.
- A period whose start and end share a year prints the year once, whatever
  months they carry.
- An ongoing period prints its start year and the present word. No entry is
  ongoing today, but the contract allows it.
- The word "to" left `strings` rather than staying unread; the present word
  stays there per locale, and the hyphen, shared by both languages, lives in
  the function.
- The university carries years only: Saud gave years and the months are not
  known, so no month is invented. Supplying them later changes nothing on
  screen.
- Each element that prints a period carries `data-period` (in
  `Experience.astro`, `Project.astro`, `Education.astro`, `CvDocument.astro`
  and the education page), so a test can read every one on a page.
- The university's dates were a second step after the function, so the
  display change and the content change each stand alone.
- After review, the month check moved from a one-off `pdftotext` run into
  `scripts/check-dist.mjs`, and the tests gained an assertion on the
  institution's period, which none had.

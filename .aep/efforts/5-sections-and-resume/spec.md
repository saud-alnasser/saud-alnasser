---
status: implemented
title: Sections and a resume
builds-on: [1-portfolio-site, 3-site-redesign]
effort: high
review: findings of two review rounds fixed, among them stale one-page wording, the CV's description and the repository context
merge: human
bypass: never
allow: []
---

# Outcome
The site is a set of sections, each a grid of cards: experience, then
projects, education, the online courses each with its certificate, the
certifications, and the skills. Everything it shows is finished work. Two
documents are derived from the same content: a CV that holds everything the
site shows, and a short resume that holds the summary, the experience, the
education, the key skills and the finished projects chosen for it. The resume
is one page; this effort left it at most two, and effort 13 brought it back to
one on 2026-09-11. The README on the GitHub profile carries the summary, the
portfolio link, one link to the CV page and the email. Every guarantee of the
first two efforts still holds: one content source, two languages, two themes,
parser-safe documents and the quality gates.

# Context
The site built in [[efforts/1-portfolio-site/spec]] and redesigned in
[[efforts/3-site-redesign/spec]] showed everything the content source held,
finished or not, and offered one document for every purpose.

- **Unfinished work sat beside finished work.** Projects had no completion
  status. Nova said "in draft" in its summary, screeps is an open-ended game
  colony, and the profile summary, repeated on the GitHub profile, named the
  language in draft. A recruiter could not tell shipped work from started
  work.
- **Projects came before experience, on one page.** A hiring reader looks for
  employment first.
- **Every online course completion was a "certificate".** The 27 Code with
  Mosh, SoloLearn and typing.com entries rendered under one heading, so a
  completed course and a held credential were the same card.
- **One CV did two jobs.** It carried every project, course and skill, right
  for the record and wrong for an application. On 2026-09-10 Saud asked for a
  simple one-page resume beside the CV.
- **The README linked three CV forms**: the page, the PDF and the JSON Resume
  document. Saud wanted the portfolio link, one link to the CV on the site,
  and the email.

On 2026-09-10 Saud also chose where the sections live (grouped routes, below),
confirmed the status of every project, named the resume's first projects, and
said no course or certification belongs on the resume.

# Constraints
- Everything the first two efforts constrain still binds: free static
  hosting, one content source, truthful academic status, two languages with
  one set of facts, no tracking, no external request, progressive script, and
  stacked changes through Graphite.
- **Truthful in the other direction too.** A project marked finished is
  finished. An entry whose state is unknown is marked unfinished and left off
  until Saud says otherwise: understating is recoverable, overstating is not.
- **One selection, one place.** What the resume shows is a field on each
  entry, never a list kept beside the content.
- **The type size does not bend.** It stays at 10pt on the resume, never
  smaller, because a parser and a reader both need the text as it is.
- **Both documents keep the redesign's template.** The resume is the CV's
  layout with fewer sections, and it may take its own page margins, entry
  spacing and a shorter project entry without changing the CV.

# Checks
- [x] Every project file carries `status` and every certificate `kind`, and `pnpm build` refuses an entry missing either, naming the file: 19 of 19 projects and 27 of 27 certificates carry them; deleting each field once made the build fail with `InvalidContentEntryDataError` naming the entry
- [x] Setting one project to `in-progress` removes it from the projects section, the home count, the CV, the resume and the JSON Resume documents with no other edit, and a search of `dist/` finds its name nowhere: tried with Mudaraj, `grep -rl Mudaraj dist/` printed nothing and the JSON documents carried 12 projects instead of 13
- [x] `tests/home.spec.ts` and `tests/work.spec.ts` compute their project expectations through `isShown`, and no regular expression over `visibility: hidden` remains in `scripts/` or `tests/`: `pnpm test` 272 passed
- [x] "screeps" appears nowhere in `dist/` or either JSON Resume document, and its file stays with `visibility: hidden` and `status: in-progress`: `grep -ril screeps dist/` printed nothing, nor did the same search for Nova, nexuscord, ETG, discord-trengo-integration and AEP
- [x] The profile summary in both languages names no unfinished project, and the README, home, CV and resume pages all show it: the names, their descriptions and their Arabic renderings were searched over all seven files with no hit in the summary
- [x] Experience comes before projects in the navigation, the home cards, the CV, the resume and the JSON document, as separate sections with their own headings and grids, and the Al Othaim Markets entry keeps its training wording: `tests/work.spec.ts` asserts the order and failed on all four projections when the sections were swapped back
- [x] The courses grid has one card per course, in date order with undated ones last, each with name, provider and date where known, and a card with a document opens the overlay with the redesign's close, link, Escape and focus behaviour: `tests/certificates.spec.ts` passed, 58 cases
- [x] The certifications grid has one card per certification with the same behaviour: the dialog set runs once per grid in `tests/certificates.spec.ts`
- [x] The education timeline's online-courses node shows the courses count and links to `#courses`: `tests/education.spec.ts` passed, 28 cases
- [x] Reclassifying an entry's `kind` moves its card between the two grids with no other edit: tried with `sololearn-html.yaml`, the grids went from 26 and 1 to 25 and 2 and the home counts followed; reverted
- [x] Each section is reachable from every page through the navigation and the page that holds it, and from a home card that links to its heading, with one card per section whose count equals what the section renders: `tests/home.spec.ts` computes every count from the content and follows each anchor, 48 passed; the counts read 1 position, 13 projects, 1 institution, 26 courses, 1 certification, 6 skill groups
- [x] At 360 pixels every grid is one column with no horizontal scroll, and at 1440 two or more: the per-page width tests and `tests/layout.spec.ts` passed
- [x] Each language has a CV page and a resume page, the render step writes a PDF of each, each page links its own PDF and the other document, and a fact changed in the content changes on both with no second edit: `tests/resume.spec.ts` asserts the links for all four pairs; `pnpm test:content` found the fixture project in eight outputs and nowhere else
- [x] The CV shows the summary, experience, education with its courses, skills, certifications, courses and every shown project, in that order, in the redesign's template, and the redesign's hazard and extraction checks still pass over it: `tests/resume.spec.ts` asserts the order and the 13 projects; `cv.en.pdf` found 8 expected facts in 6 groups in reading order (effort 29 later changed the courses, see Decisions)
- [x] The resume shows the summary, experience, education without its courses, skills as one line per group, exactly the marked projects and certificates, each project with name, period, role and summary only, and removing a project's mark removes it from the resume alone: `tests/resume.spec.ts` asserts it against the content; tried once with `cachescribe`
- [x] The resume PDF is one page in each language at A4 and at Letter, and the render step and `pnpm check:dist` each refuse more: both resumes rendered one page at both papers; a forced overrun failed with `resume-too-long: en at A4 runs to 2 pages` and then in `resumePages`; the budget became two pages the same day and one again on 2026-09-11 (see Decisions)
- [x] The resume page has no `<table>`, no `<img>` and no positioned element carrying content, and the extraction check over `resume.en.pdf` finds the name, the email and every experience and education fact in reading order, failing on a missing line: `documentHazards` passed over both resume pages; `resume.en.pdf` found 8 expected facts in 6 groups; hiding the organisation line failed with "Al Othaim Markets" nowhere after line 16
- [x] Printed from a browser to A4 and Letter, neither document clips text in either language: all 24 pages were rasterised and looked at; nothing clipped, and the nearest ink sits about 11.8mm from the edge, clear of a printer's 6.35mm border
- [x] The navigation lists Resume after CV on every page, the home page shows the resume card after the CV card, and the contact actions include the resume: `tests/menu.spec.ts` asserts the order on all ten pages and `tests/home.spec.ts` the card; 396 passed
- [x] The JSON Resume document per language validates and carries exactly the projects, experience, education, certificates and skills the CV shows: `pnpm check:dist` printed `en/resume.json: valid, work 1, education 1, certificates 27, skills 6, projects 13`, and the same for Arabic
- [x] The README's profile block holds the summary, the two portfolio links, one CV link to `/en/cv/` and the email, with no `.pdf` or `resume.json` address and the skills block after it, and `pnpm readme --check` passes: `grep -nE "\.pdf|resume\.json" README.md` printed nothing; the check passed in `pnpm check:dist`
- [x] `pnpm readme --check` fails when the README is behind the generator: with the email line deleted from the generator it exited 1 naming `pnpm readme`
- [x] Every new string exists in both languages and the gap report does not grow, the contrast, layout, theme (with the print test at 10pt over the resume) and keyboard tests pass, and with JavaScript off every section and both documents show their content: `pnpm check` 0 errors, `[localized] 0 gaps` before and after, `pnpm test` 396 passed
- [x] Lighthouse scores at least 90 on the three categories for the home, CV and resume pages in both languages on mobile: 100 on all three in English and 92, 100, 100 in Arabic; `pnpm lighthouse` itself died on this Windows host with `EPERM` in `chrome-launcher`'s cleanup, so the same audits ran through Playwright, and the script passes in CI
- [x] `src/content/README.md` documents `status`, `kind` and `resume` and which output each affects, and `scripts/check-live.sh` and `docs/development.md` carry the four resume addresses: `pnpm test:content` passed
- [x] The CV's description claims no page count in either language, so the one-page claim sits only on the resume: `grep -c` for "one printable page" and its Arabic over the built CV pages printed 0
- [x] `.aep/contexts/repository.md` names both derived documents, the predicate module in `src/lib/`, and that visibility and completion must both admit a project: the file was read whole against the built site with nothing false left
- [x] The render step and `resumePages` accept a resume of one or two pages and refuse a third, no string calls the resume one page, and `docs/development.md` gives the two-page budget: true when ticked on 2026-09-10; effort 13 restored the one-page rule the next day
- [x] The integration workflow passes on the pushed branch, the one machine that had disagreed: green on all eighteen steps; the runner rendered the English resume at one page on A4 and two on Letter, the Arabic at one on both

# Out of scope
- Rewording an entry because it reads better. Shortening a project summary or a
  placement bullet truthfully, as far as the resume's page needs, is in scope,
  and each such edit is recorded in Decisions.
- New content. No project, job, course or credential is added; high school
  stays absent until its details exist.
- A different CV template, a DOCX output, a blog, a contact form, a custom
  domain, live GitHub data, the King Saud University period and Qiyas
  results, as the first effort already excludes.
- A JSON Resume document for the resume: the machine-readable output follows
  the CV, the whole record.
- Reviewing the Arabic. New Arabic strings are drafts until Saud reads them on
  the published site.
- Changing the certificate documents: a course card opens the same document
  its certificate card did.

# Decisions
- **Grouped routes**, chosen by Saud on 2026-09-10: the home page holds the
  hero, the skills and the section index; the work page holds experience then
  projects; the education page holds the timeline, the courses and the
  certifications; the CV and the resume are two document routes. Every
  address stays and the header keeps five links. One route per section would
  need nine links and move `/work/`; one long page would sink mobile
  performance.
- **A required `status` and one predicate**, `isShown` in `src/lib/shown.ts`,
  read by the pages, the JSON Resume mapper, the dist check, the content test
  and the browser tests, so one place decides what appears. Values are
  `completed` and `in-progress`, from the education vocabulary.
- **Statuses, confirmed by Saud on 2026-09-10**: finished are `rentable` and
  `cachescribe`, the graded course work (Mudaraj, the PL/0 compiler, the CPU
  scheduling simulator, the personal information form, CourseViewer) and the
  complete exercises (advent-of-code, leetcode, learning-rust, monkey-lang,
  bevy-pong, the Godot platformer); unfinished are Nova, in draft, and
  nexuscord, ETG, discord-trengo-integration and AEP, still being built;
  screeps is hidden at Saud's request.
- **Courses and certifications are a `kind` on the entry**: the 19 Code with
  Mosh and 7 SoloLearn completions are courses, the typing.com assessment the
  one certification. The certifications grid keeps the `#certificates` id so
  inbound links still land; the courses take `#courses`, and the education
  card links to `#studies`.
- Revised on 2026-09-23 by
  [[efforts/29-credentials-as-one-self-study-line/spec]]: the typing.com
  assessment left the record, so no certification exists until Saud adds a
  recognised one, and the certifications section and card, on the site and on
  the CV, render only while one does.
- **A `resume` marker on each entry**, never a second list. The first set was
  `rentable` and `cachescribe`, named by Saud as finished and well designed,
  and no course or certification, decided by Saud on 2026-09-10.
- Revised on 2026-09-23 by
  [[efforts/29-credentials-as-one-self-study-line/spec]]: the CV no longer
  lists courses one by one but reads them as one self-study entry in its
  education section, and a course's resume marker does nothing; only a marked
  certification reaches the resume.
- **One `CvDocument.astro` with a `variant` prop** renders both documents, so
  the two cannot drift in layout; the pages hold only their actions rows.
- **`pdfjs-dist` counts the resume's pages** at A4 and at Letter, so an
  overrun fails on every machine, not only where poppler is installed.
- **The resume's own page box and spacing**, chosen by Saud on 2026-09-10
  after the first build measured two pages in both languages: 10mm margins,
  tighter gaps, and project entries without repository and technology lines,
  on the resume alone. Cutting every multi-line paragraph would still have
  left each language about 49px short of Letter; dropping a project, two
  pages, and type under 10pt lost. The CV did not change.
- **Four texts shortened truthfully for the fit**, in both languages: the
  `rentable` and `cachescribe` summaries and two Al Othaim Markets highlights.
  Each is the content source's, so the work page, the CV and the JSON carry
  the shorter text too.
- The gap under each section band stays at 16.67px: below it,
  `pdftotext -layout` lifts the next entry's dates onto the heading's line.
- **Two pages, chosen by Saud on 2026-09-10**, after the Linux runner
  rendered the English resume at Letter as two pages: the system font stack
  resolves to different faces there, and the resume had cleared Letter by
  under a line. Saud took the wider budget over a bundled print face and over
  trimming against the runner's fonts. A third page stayed refused, and the
  fit work stayed. The one-page rule held until then.
- Reversed on 2026-09-11 by
  [[efforts/13-one-page-resume-and-clean-generation/spec]], back to one page:
  a two-page short resume is the one thing a short resume may not be, so
  effort 13 cut content instead, dropping `cachescribe` from the resume and
  shortening three texts. The render step now also refuses a last page at
  Letter with less than 10mm free, and Saud declined a bundled print face a
  second time.
- **A parser may misread the resume's project dates, accepted by Saud on
  2026-09-10.** `pdftotext -layout` prints the second project's period under
  the first's, because the fit removed the lines between entries. Every fact
  the extraction check reads still comes out in order. Moving the dates onto
  the role line would have made the resume's entries stop matching the CV's.
- The CV keeps its JSON Resume link; only the README drops the PDF and JSON
  links. The README's "What I work with" block stays, as Saud confirmed on
  2026-09-10.
- The CV's description stopped calling it one page, and the repository context
  was corrected in this effort, because this effort made both false.

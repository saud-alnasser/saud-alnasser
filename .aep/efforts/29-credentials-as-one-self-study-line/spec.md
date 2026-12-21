---
status: implemented
title: Credentials as one self-study line
builds-on: [5-sections-and-resume]
effort: medium
review: two rounds; the first found CI's pdftotext refused the flag the dist check used, the second that pdf.js skipped form fields and annotations, both fixed
merge: human
bypass: never
allow: []
---

# Outcome
The CV carries no typing assessment and no list of 26 courses. In their place,
one line in each language says the named topics were self-taught through
online courses at Code with Mosh and SoloLearn in 2021, and every topic on it is
backed by a course entry. The site shows a certifications section and card only
while a certification exists, so the record never says "0 certifications", and
adding one recognised credential brings back the CV's section, the education
page's section and the home page's card with no other edit. The courses grid
and the JSON Resume documents keep every course. The resume is unchanged.

# Context
On 2026-09-23 Saud brought a note from a review of the profile: the CV's
credentials read as "no industry certification". The Certifications section
held one line, the typing.com advanced assessment (49 words a minute, 97%
accuracy, 2021-11-29), followed by 26 course lines from one year, as
[[efforts/5-sections-and-resume/spec]] left it. The note's advice: drop the
typing certificate, collapse the courses into one self-study line naming the
topics and providers, and earn one recognised cloud or security credential.

The resume was not the problem: no entry carries the resume marker, Saud's
decision of 2026-09-10.

Dropping the typing entry left no `certification` entry, and the site rendered
its Certifications heading and home page card unconditionally: an empty grid
and "0 certifications", which the tests let through.

The topics are abstractions over course names ("data structures" for three
Code with Mosh parts and a SoloLearn course), so the line is authored, and each
topic has to be backed the way a key skill is
([[efforts/21-languages-and-honest-skills/spec]], the keyword rule). Five key
skills (Docker, unit testing, design patterns, refactoring, data structures)
rested on the courses alone.

# Constraints
- One content source: topics and providers are authored under `src/content/`,
  the count and years read from the entries; the line's fixed wording lives in
  `src/lib/i18n.ts`.
- What a hiring document claims must be true: a topic is a claim a course
  taught it, and a check enforces it.
- Parser-safe: real text, one column, reading order, a standard heading.
- Nothing is deleted but the typing entry: the 26 courses, their PDFs and
  previews stay.
- A section renders only where it holds something, on the site as on the CV.
- Everything the earlier efforts constrain still binds.

# Checks
- [x] No file under `src/content/certificates` begins `typing-com`, a grep for it over `src`, `scripts`, `tests`, `docs` and `README.md` prints nothing, and both `resume.json` carry 26 `certificates` matching the collection: `check:dist` printed `certificates 26` for both
- [x] Both CV pages have no `[data-cv-section="courses"]` and no single course line; one `[data-self-study]` entry in the education section, before the university, carries the year, the count 26, both providers and every topic in that language: it reads "Self-study 2021 / 26 online courses at Code with Mosh and SoloLearn / Topics: C#, Python, JavaScript, HTML, SQL, data structures, design patterns, refactoring, unit testing, Docker, Git", the Arabic with the Arabic conjunction
- [x] The dist check finds the entry's title with its period and its providers line in reading order in `cv.en.pdf`: 14 facts in 9 groups, up from 11 in 7
- [x] Removing one SoloLearn entry and rebuilding changes the count to 25 with no other edit: both CV pages read "25 online courses", then "26" when put back
- [x] A check fails naming any topic contained in no course's English name and any provider that is no course's issuer, and the topics include Docker, unit testing, design patterns, refactoring and data structures: `self-study` failed on "Kubernetes" and "Solo Learn", put back; passing line `11 topics ... 2 providers ... over 26 courses`
- [x] `src/content/README.md` names a self-study topic on the CV as a witness for a keyword: the keyword rule points at the new `self-study.yaml` section
- [x] With no certification, both education pages have no `h2#certificates` or `[data-grid="certifications"]` and both home pages no certifications card and no zero count, and the three tests derive this from the content: 0 matches each; with a temporary certification the heading, grid and "1 certification" card rendered and 146 cases passed
- [x] A certification fixture restores the CV section, the education section and the home card in both languages, and removing it takes all three away; the course fixture no longer reaches the CV: `pnpm test:content` printed `present in both languages` with fixtures and `absent in both languages` without
- [x] The courses grid and timeline node count 26 and run 2021 to 2021, the home courses card counts 26, and both JSON documents stay valid with `education` holding the institutions alone: all pages say "26 courses"; `check:dist` valid
- [x] The resume prints no credential and no self-study line, and both resumes and their filled copies stay at one page on A4 and Letter with at least 10 mm free at Letter: `tests/resume.spec.ts` passed; English 54.8 mm and 36.8 mm, Arabic 54.3 mm and 36.3 mm
- [x] Nothing still says the CV lists the courses one by one or holds a certifications section unconditionally, in `CvDocument.astro`, `src/lib/i18n.ts` or `src/content/README.md`: all 88 grep lines read; `home.cv` and `cv.description` now read "experience, education and self-study, skills, languages, projects, and any certification held"
- [x] Effort 5's spec carries one dated line at its requirement that the CV lists courses and certifications, and one at its typing-assessment assumption, pointing here, every earlier word standing: `validate.mjs` resolved both, 154 artifacts, no failures
- [x] `pnpm build` prints `[localized] 0 gaps`: it did
- [x] `pnpm build`, `pnpm check`, `pnpm render:pdf`, `pnpm check:dist`, `pnpm test`, `pnpm test:content` and `pnpm scan:history` exit 0: `check` 0 errors, `test` 644 passed, `scan:history` no match

# Out of scope
- Earning the credential: weeks of Saud's time outside this repository; when
  it exists it is one certificate entry with its redacted PDF and preview.
- Deleting the course entries or their documents.
- The resume: put to Saud again on 2026-09-23 with the line's cost measured,
  and kept as it is. The CV tells the learning story.
- Re-judging the key skills, the site's treatment of the courses, the JSON
  Resume documents beyond losing the typing entry, and the README.

# Decisions
- The typing assessment leaves the record, Saud's decision on 2026-09-23 on
  the note's advice: a typing test under Certifications reads as no credential.
- The self-study line is one entry in the CV's education section, before the
  university, not a heading over one line: Saud's choice on 2026-09-23.
- The topics and providers live in a new `src/content/self-study.yaml`. Not on
  the profile (this is a phase of education, not the person), not a field on 26
  course entries (the curated order would fall to the date sort), and not an
  education entry (every reader of that collection would have to skip it).
  Taken as recommended on 2026-09-23.
- The entry's place comes from one pure helper, `src/lib/timeline.ts`, used by
  the education page, the CV, the dist check and the tests, so the site's node
  and the CV's entry are placed by one rule.
- The topic list leaves out ASP.NET MVC, Entity Framework and React, which
  effort 21 cut from the skills; every topic is a substring of a course name, so
  no mapping field was added.
- The dist check reads PDF text with pdf.js, not `pdftotext`. `pdftotext
  -layout` moved a lone year to the wrong line; `-simple` worked locally but
  CI's poppler build refused it, failing two runs, so review moved the check to
  pdf.js. Round two added form-field values, annotation text and unmapped
  glyphs to its output, so the identifiers scan misses nothing pdftotext read.
- The self-study check runs before the document checks, so a content mistake
  is named as one.
- A course's resume marker now does nothing; the content README says so.
- The repository context's rows for `src/content/` and `src/lib/` were
  corrected to name `self-study.yaml` and `timeline.ts`.

# Needs you
- Read the Arabic of `home.cv` and `cv.description`, a draft until Saud reads it.

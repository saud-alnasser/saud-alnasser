---
status: implemented
title: Languages section and honest skills
effort: medium
merge: human
bypass: never
allow: []
---

# Outcome
Both documents carry a languages section a Saudi screener and Jadarat's parser
recognise: headed "Languages" / "اللغات", one line per language with a single
level, Arabic then English, in both languages of the site; both JSON Resume
documents carry the same facts in the schema's own `languages` array. The key
skills name only what a shown entry on the same document backs, in every output
that prints them. The resume is still one page in both languages, on A4 and
Letter, published and filled, at or above the floor `scripts/render-pdf.mjs`
enforces.

# Context
Saud named two problems on 2026-09-11, both read from the side of a screener
at a Saudi employer.

Neither document said which languages Saud speaks, and employers ask. The
research in `evidence/research/languages-section-in-saudi-resumes.md` found
that Jadarat, the national employment platform, carries a "اللغات" /
"Languages" block in every profile, one language and one level per entry, and
machine-reads it from an uploaded CV (F1 to F4). The one Saudi template that
renders the section lists Arabic then English, one word of level each (F7). The
one Saudi software employer that states a requirement states it for English, as
a test score (F12). Nothing in the profile, the document component or the JSON
mapper carried a language.

Some key skills had no witness in the record. Scrum was named only in
Mudaraj's summary; Supabase came only from Mudaraj and Saud had not used it;
JIT compilation, garbage collection and type systems came only from Nova, in
draft and shown nowhere; Renovate and pnpm are configuration, not skills;
"AI-assisted development" read as the phrase a generated resume carries; React,
ASP.NET MVC and Entity Framework were each one course on a stack since left
behind. Saud reviewed each on 2026-09-11, cut these, and kept Drizzle ORM,
PostgreSQL, C#, the course-backed fundamentals and the game development group.

# Constraints
- One content source: languages and skills are authored in `src/content/`; the
  heading string lives in `src/lib/i18n.ts` with every other heading.
- What a hiring document claims must be true: the level is Saud's own, and a
  keyword stays only where the record shows it.
- Parser-safe: one column in reading order, real text, a standard heading, no
  table; each language prints as a line with its level.
- Length is paid out of headroom, never out of type size.
- Everything the earlier efforts constrain still binds: two languages with one
  set of facts, two themes, no contact detail in a published file, the form
  behind its marked address, the quality gates, the resume's one page.

# Checks
- [x] `src/content.config.ts` declares a strict `languages` collection with a localized name and level, an optional `test` (name, score as text, ISO date) and an order, and a file missing the level fails the build: with `level` cut, `pnpm build` printed `languages → arabic ... level: Required`; restored
- [x] `pnpm test:content` proves a fixture language reaches both documents and both JSON files and nowhere else, and disappears when removed: `present:` in the four document pages and both `resume.json` "and nowhere else", then `absent:`, then `passed`
- [x] On all four document pages a `[data-cv-section="languages"]` section headed "Languages" / "اللغات" prints one "name: level" line per language, directly after `skills` on both variants: section order read `... skills, languages, ...` on both; the section-order test and a new lines test pass
- [x] The reading-order check finds each language's name and level on one extracted line of the English PDFs: `cv.en.pdf` and `resume.en.pdf` found 11 facts in 7 groups, the filled copies 13 in 8
- [x] The lines read "Arabic: Native" / "العربية: اللغة الأم" and "English: Working proficiency" / "الإنجليزية: إجادة مهنية", authored under `src/content/languages/`: compared equal on all four pages, the Arabic byte for byte
- [x] The English line ends ", STEP 85 (2022)" on both document pages, both PDFs and `fluency` in both JSON files, the file holds the test name, score and date `2022-08-21`, and no other line carries a score: the Arabic line uses the locale's `، ` before `STEP`
- [x] Both `resume.json` carry `languages` as `{ language, fluency }` in the documents' order and still validate: `en/resume.json: valid, ... languages 2`; editing a `fluency` to `Fluent` failed the check, restored
- [x] The home page, the skills section and `README.md` carry no language name or level: each level string counts 0 in both home pages and the README, and `languagesWhereTheyBelong` fails when a level is altered on a document
- [x] Exactly the eleven keywords leave the skill groups and nothing else changes, and none shows in a skills list: `git diff --stat src/content/skills/` read `4 files changed, 11 deletions(-)`; five still appear in `dist/` only as entries' own facts (Scrum and Supabase in Mudaraj, React, ASP.NET MVC 5 and Entity Framework 6 as course names), which the check's "except Scrum" had undercounted
- [x] `src/content/README.md` states the keyword rule beside `keywords`, documents the languages field and its vocabulary, and says which outputs read it: the `keywords` row opens "A keyword names something a shown entry backs"; a `languages/` section follows `skills/`
- [x] The pruned keywords reach the site's skills section, both documents and both JSON files with no file outside `src/content/` changed: both JSON files carry 32 keywords in 6 groups, down from 43
- [x] `pnpm build` prints `[localized] 0 gaps`, and `pnpm check`, `pnpm check:dist`, `pnpm test` and `pnpm test:content` pass: `check` 0 errors, `test` 604 passed
- [x] `pnpm render:pdf` writes both resumes and their filled copies at one page on A4 and Letter, at least 10 mm free at Letter, the numbers in the commit: English 54.8 mm at A4 and 36.8 mm at Letter, Arabic 54.3 mm and 36.3 mm, filled copies the same

# Out of scope
- Speaking, reading and writing rated apart: only SAP SuccessFactors models it
  (F10), and three words per language is a table.
- A CEFR band or the LinkedIn ladder: neither appears on a Saudi form (F8, F13,
  F14).
- A third language: no source lists one, and Saud named two.
- Retaking STEP, or an IELTS: the score prints as it stands, dated.
- Languages on the site's pages: like the nationality, a fact for the hiring
  documents and the JSON file.
- Re-judging the keywords Saud kept, and Mudaraj's summary ("developed with
  Scrum" describes the project). The CV's length.

# Decisions
- A `languages` collection, one file per language, over a list on the profile:
  Saud chose it on 2026-09-11 against the recommendation, because the content
  mechanism test can then prove a language reaches every output.
- English is "Working proficiency" / "إجادة مهنية", Saud's choice on
  2026-09-11: English-taught courses since 2021, every repository in English,
  and STEP 85 is the floor stc screens graduates at, about IELTS 6 (F16).
  "Fluent" claims more than the score; "Intermediate" less than the record.
- The STEP result (85, dated 1444/01/23 AH, 2022-08-21), read by Saud on
  2026-09-11, prints as "STEP 85 (2022)": the year shows because institutions
  count a STEP result for two to three years. `score` is text, so a band with a
  half prints as written.
- The section prints directly after the key skills on both variants, outside
  the variant-ordered tail, in the resume's skills-line markup; no new print rule.
- One function, `levelLine` in `src/lib/languages.ts`, builds the printed tail
  for the page, the JSON mapper, the test and the dist check. It takes the
  picked level string, so the callers' reads keep feeding the gap report.
- The keyword rule: a keyword is a language, framework, tool or practice that a
  completed project, an experience entry or a certificate on the CV names or
  plainly used. Supabase leaves and Drizzle ORM stays, though Mudaraj backs
  both, because Saud says which was used.
- The source comment names the research by what it read, not by its `.aep/`
  path, which source comments may not cite.
- The reading-order check stays English-only; the Arabic lines are asserted in
  the browser test, as for the nationality.
- The section cost 24.3 mm at Letter against an estimate of 12 mm, spent from
  the 61.1 mm the pruned skills had freed; both languages still clear the floor
  by 26 mm.
- SolidJS was left open: backed only by ETG, in progress and unshown, and Saud
  had not answered. Settled on 2026-09-24 by
  [[efforts/35-the-owners-review/spec]]: hidden work backs no skill, so it left.

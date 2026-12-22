---
status: implemented
title: Owner's review of the one-page portfolio
builds-on: [33-one-page-portfolio]
effort: high
review: two converge rounds; at review "Bytecode virtual machines" left the skills and the footer credits check was reworded; round two found the repository guides out of date, fixed
merge: human
bypass: never
allow: []
---

# Outcome
The name appears once on screen at a time. Every project card shows its whole
stack. The skills name what Saud's repositories show was used, each backed by
an entry on the page. More badges carry a mark, and none carries a mark its
owner does not allow. The courses are reached from the timeline without being
listed twice, and the project grid holds only work worth a reader's time.

# Context
Saud read the one-page portfolio of [[efforts/33-one-page-portfolio/spec]] on
2026-09-24 and named seven things that still read wrong:

- The name printed twice at the top (header link and first heading), and a
  third time alone in a footer that carried nothing else.
- A card folded technologies past five, so Mudaraj ended in "Show 2
  technologies" while no other card had the control.
- The skills were written from the courses and the resume, not the code. Read
  against the manifests in Saud's GitHub repositories on 2026-09-24, they
  missed tRPC, Zod, Vite, Vitest and SQLite, and carried names only a course
  backs.
- Many badges had no logo: some absent from Simple Icons, some refused by the
  licence rule of [[efforts/31-portfolio-rework/spec]], some never mapped.
- The courses were shown twice: a timeline card counting them, and a grid of
  26 cards right under it, the longest block on the page.
- Three course assignments and two tutorial follow-alongs sat beside rentable
  and Mudaraj; Saud judged they add no value.
- nexuscord, Nova and ETG, the largest work, are in progress and hidden. Asked
  on 2026-09-24, Saud chose not to show work that might never be finished.

# Constraints
- The licence rule holds: a mark is used only where its licence and its
  owner's guidelines allow, enforced by `tests/technologies.test.mjs`, and never
  borrowed from another product.
- The keyword rule holds: a skill keyword names something a shown entry backs
  (Saud's rule of 2026-09-11), so a missing backing is fixed by naming the tool
  on the project, never by listing a skill bare.
- One inline script, progressive: every page reads whole without it.
- The content contract does not change: no schema field is added.

# Checks
- [x] At 1440 by 900 and 390 by 844, in both languages, the header's name is hidden, unfocusable and out of the accessibility tree at the top, visible past the heading, hidden again on return: new cases in `tests/navigation.spec.ts` passed 48 of 48 with `--repeat-each=3`
- [x] With JavaScript disabled, under reduced motion and on `/en/cv/`, the name is visible at the top: those cases passed
- [x] The footer on every page begins "©", the build's year and the profile's name, links every profile and the repository, and its logo credits list every mark the site draws that asks for credit and none it does not: a footer case on `/`, `/cv/` and `/resume/` in both locales passed 12 of 12
- [x] No project card contains a fold, and each card's badge count equals its entry's `technologies`: the project badge case expects `folds: 0` and passed in both locales and palettes; `Project.astro` no longer imports `Fold`
- [x] `src/content/README.md` states the keyword rule and where a keyword's backing is recorded, and a check fails naming any keyword with no backing: `tests/skills.test.mjs` failed on an added "Kubernetes" and on a backing line pointing at a hidden project, both reverted
- [x] None of Java, GDScript, Godot or SolidJS is in a skill group; C#, Docker, Design patterns, Refactoring, Unit testing and "Data structures and algorithms" are; rentable names Drizzle ORM, tRPC, Zod, Tailwind CSS, Vite, Vitest and SQLite: `node --test tests/skills.test.mjs` passed 3 of 3
- [x] `tests/technologies.test.mjs` passes against the new mapping, and every mapped mark with recorded guidelines has had them read: 7 of 7 passed
- [x] Every badge holds exactly one inline `<svg>`, the mark or the `code` glyph, and both kinds occur: `tests/home.spec.ts` and `tests/work.spec.ts` passed 136 of 136
- [x] The dist check still finds no request to another origin: `one origin: 63 addresses loaded by 12 pages and stylesheets`
- [x] The home page has no `data-grid="courses"`; the online-courses node is a `details` with `id="courses"` listing every course newest first, undated last: `dist/en/index.html` holds one such node with 26 course rows
- [x] Pressing a course opens the dialog with its certificate and closing returns focus; with JavaScript disabled the node opens and each item links its PDF; `/en/#courses` lands on the node below the header: the certificates and education suites passed in both locales
- [x] Certificate cards and course items read one module, `src/lib/certificates.ts`, for their document data: it holds the only PDF and preview globs
- [x] The certifications section is unchanged and renders only while a certification exists: the absent-kind case and the mechanism fixture both held
- [x] The five entries carry `visibility: hidden` and none of their names is in `dist/`, the CV and `resume.json` included; the stat tiles match the page: 0 files matched, `pdftotext` of all four PDFs found none, `check:dist` reported `projects 8`
- [x] `git diff` on `src/lib/shown.ts` is empty: it was
- [x] The suites moved their selectors without weakening assertions: dialog, order, count, contrast, no-horizontal-scroll, no-script and reading-direction cases all kept over the list; 1048 of 1048 passed
- [x] Every new string exists in both languages and none is left for the removed grid or fold: `sections.courses`, `onlineCourses.link` and `fold.nouns.technologies` gone, `footer.*` and `onlineCourses.show`/`hide` in both; `pnpm check` 0 errors under the `Strings` type
- [x] The name's transition runs only under no-preference, on `--duration-medium` and `--ease-standard`: the motion suite passed
- [x] `pnpm check`, `pnpm build` with no gap growth, `pnpm check:dist`, `pnpm test` and `pnpm test:content` pass: `[localized] 0 gaps`, `playwright test` 1076 passed on the last step
- [x] `pnpm lighthouse` at 90 or above on the mobile profile: it crashed on Windows with `EPERM` cleaning its profile; run through Lighthouse 12.6.1's Node API, the six pages' medians were 0.94 to 1 on every category; the integration gate runs it on Linux
- [x] `pnpm render:pdf` writes both resumes and their filled copies at one page on A4 and Letter with the required space: English 54.8 mm at A4 and 36.8 mm at Letter, Arabic 54.3 mm and 36.3 mm
- [x] The repository context and `docs/development.md` name the skills test, the course list, `certificates.ts` and the repository address: both read so; `validate.mjs` reported no failures

# Out of scope
- Showing in-progress projects in any form: Saud declined on 2026-09-24.
- A monogram or logo in the header, declined the same day;
  [[efforts/33-one-page-portfolio/spec]] removed the first screen's monogram
  for the same repetition.
- Screenshots, an Open Graph image, or any new section.
- Changing which projects the resume carries.
- Removing PL/0, advent-of-code or leetcode, which Saud kept.
- A mark for a name Simple Icons lacks, from any other source.

# Decisions
- The header's name shows only once the first heading scrolls under the header,
  Saud's choice on 2026-09-24 over a monogram, keeping the name, or the word
  "Portfolio". The script opts the page in; `visibility: hidden` removes focus
  and the accessibility entry. The planned observer margin read 261 px on a
  phone before layout, so `follow()` reads the boxes in an animation frame.
- The footer reads the name from the profile and the profiles from `profiles`.
  The repository address lives in `src/lib/paths.ts`, not `astro.config.mjs`,
  because nothing under `src/` imports the config.
- Skills are rewritten from the dependencies in the repositories, read on
  2026-09-24. A tool a shown project uses is added to that project, so the rule
  holds by what the page shows; rentable alone backs every added keyword.
- Hidden work backs no skill (Saud, 2026-09-24): Lua, FiveM, SolidJS, Tokio,
  Axum, Fly.io and WebAssembly are not added, and SolidJS leaves.
- The course-backed names stay (Saud, 2026-09-24), backed by their certificates;
  "Data structures" became "Data structures and algorithms", in Saud's words.
- "Bytecode virtual machines" left at review on 2026-09-24, by Saud: its only
  witness, monkey-lang, interprets a basic-block form with no bytecode.
- The backing of a keyword no card names lives in a table in
  `tests/skills.test.mjs`, not a schema field (ruled out) and not project
  technologies (which would put Design patterns on a card).
- One neutral glyph, Lucide's `code`, on every badge with no allowed mark,
  Saud's choice on 2026-09-24 over letter tiles, which read as invented marks.
  `technologyMark()` still returns `undefined` for those names.
- tRPC, Zod, Vite, Vitest and SQLite gained marks (simple-icons 16.32.0, none
  with guidelines, Zod MIT); every refusal stands.
- The courses open inside the timeline node as a native disclosure, Saud's
  choice on 2026-09-24 over dropping the node or no change. The planned
  `certificateDocument(entry, locale)` landed as `documentAttributes(document,
  caption)`, so the localized name is read once and the gap report counts it once.
- The five weaker projects are `hidden`, so `shown.ts` drops them from every
  output and restoring one is a one-line change.
- The footer credits check was reworded at review on 2026-09-24: it lists only
  marks the site draws, after the Godot credit lingered with no Godot mark.
- The Shift+Tab walk in `tests/navigation.spec.ts` now stops where focus leaves
  the content: with five cards fewer, 60 presses reached the skip link.
- The Arabic of the new strings is a draft until Saud reads it.

# Needs you
- Read the Arabic of the new footer and course-list strings.

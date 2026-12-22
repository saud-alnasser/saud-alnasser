---
status: implemented
title: Portfolio site with a derived CV
effort: high
review: two rounds at the close found the studies timeline out of order, a crash on a bare-year date, a README that did not say who Saud is and an overstated claim about the footer's contact, all fixed
merge: human
bypass: never
allow: []
---

# Outcome
One website, at a GitHub address that costs nothing, is the record of Saud's
work and studies, in English and Arabic. A CV is derived from the same content
rather than written beside it: a page and a PDF a person reads and prints, and
a JSON Resume document a machine reads. Keeping it current means editing
content, never layout code, so the site is still the record years from now.

The site shows who Saud is, work (projects and the practical training at Al
Othaim Markets), studies in order of time (high school, online courses, Saudi
Electronic University), certifications, skills and contact. It is minimal and
fast: a restrained palette, no decorative imagery, subtle motion that switches
off for reduced motion, a light and a dark theme, and accessible on a phone, a
desktop and paper. The repository's README is Saud's GitHub profile page and
points at the site.

# Context
Before this effort the record had no public home. The work lived in 22 GitHub
repositories, nine of them private; the studies lived in a Google Drive folder
of certificates, term folders and reports; the GitHub profile showed the
unedited README template. Every application meant a CV assembled by hand, and
each one drifted from the last. What exists is inventoried in
[[efforts/1-portfolio-site/evidence/research/source-material-inventory]].

"Hosted for free based on my GitHub" was read on 2026-09-08 as the user-site
address `saud-alnasser.github.io`. On 2026-09-09 Saud renamed the repository
`saud-alnasser` instead and kept it, so the profile and the site are one
repository and the site is a project site
([[efforts/1-portfolio-site/evidence/research/repository-name-and-base-path]]).
Pages is free for a public repository and any static generator can deploy to it
([[efforts/1-portfolio-site/evidence/research/github-pages-free-hosting]]).

The research behind the build:
[[efforts/1-portfolio-site/evidence/research/static-site-generator-options]],
[[efforts/1-portfolio-site/evidence/research/json-resume-schema]] and
[[efforts/1-portfolio-site/evidence/research/ats-parsing-and-resume-schemas]],
which found that no applicant tracking system documents accepting a resume
schema from a candidate. So the screening path is the PDF, and the JSON
document serves renderers, converters and anyone who wants the data.

# Constraints
- Free forever: no paid service anywhere in the path, so the site outlives any
  subscription. GitHub Pages for a public repository, so static output only.
- Static output is portable: plain files any static host could serve.
- Truthful: the site never states more than the evidence supports. The Saudi
  Electronic University degree reads as course work complete, certificate
  pending, until the certificate exists. An overstated academic claim on a
  hiring document is a reason for dismissal.
- Two languages, one set of facts: text a visitor reads is authored per
  language; a date, a link, a technology or a status is authored once.
- No tracking: no analytics or third-party scripts that profile visitors.
- Privacy: no national identifier, student identifier or phone number in the
  repository or on the site. Public contact is an email and the GitHub profile.
- Stacked changes through Graphite, as [[rules/version-control]] states.

# Checks
- [x] The site builds on Node 24 with static output, both languages under prefixed routes, Tailwind and the sitemap integration: `pnpm install --frozen-lockfile && pnpm build` exited 0 on Node v24.18.0 and wrote both home pages, the root redirect, the sitemap and `robots.txt`
- [x] The integration workflow runs install, `pnpm check` and `pnpm build` after the index step, and the deploy workflow builds on push to `main`, uploads with `upload-pages-artifact` and deploys with `deploy-pages`: both files parsed with js-yaml, at v5 of each action, with `pages: write` and `id-token: write` in the `github-pages` environment
- [x] Changing one value in the content source changes it on the site, the CV page and both JSON documents with no second edit: `pnpm test:content` found a fixture project on the work, CV and `resume.json` outputs in both languages and nowhere else, and `git status` showed nothing changed outside `src/content/`
- [x] Adding a project means adding one YAML file under `src/content/` and nothing else, and the content format is documented: the same test, and `src/content/README.md` documents every collection and field and ends "Nothing outside `src/content/` changes."
- [x] The build refuses bad content and names the file: a date outside `YYYY`, `YYYY-MM`, `YYYY-MM-DD`, an unknown `status`, `visibility` or `kind`, a missing `en` text, an empty `url` and a misspelt key each failed `astro build` with `InvalidContentEntryDataError` and the path under `Location:`
- [x] Every section exists in both languages and is linked from the navigation: `pnpm build` wrote home, work, education and CV under `/en/` and `/ar/`, and the navigation hrefs were checked on every page
- [x] The studies page is one timeline, high school first and university last, with dated certificates in date order and undated ones just before the most recent institution, under a "Certificates" heading: a temporary 2018 high school probe rendered first, the 2021 certificates before the 2023 degree, and a probe certificate dated 2024 did not pull the undated ones after university
- [x] A project shows its name, period, role, summary and technologies; one with no link renders no anchor, a linked one renders it, and a `hidden` entry appears nowhere: `rentable` carries its anchor, `Mudaraj` none, `grep -c 'href=""'` is 0, and a hidden probe project was absent from `dist/`
- [x] Private repositories shown are described without a link and public ones carry theirs: eight `described` projects with no repository link and eleven `public` with one each
- [x] The degree's status renders as pending in both languages and nothing calls it graduated or awarded: `grep -r -i -E 'graduat|awarded' dist` printed nothing, and the Arabic wording says the course work is complete and the certificate not yet issued
- [x] The CV page in each language is one column with Summary, Experience, Education, Skills and Certifications headings, no `<table>`, no `<img>`, and the contact block in the flow: both pages counted 0 tables and 0 images, and the only positioned element is the skip link; print hides the footer, so the PDF carries the contact once
- [x] Printing to A4 and Letter clips no text: Playwright renders at both sizes kept every line of the page's text, every entry on a single page, and the print overflow width equal to the column width
- [x] `dist/cv.en.pdf` and `dist/cv.ar.pdf` exist, each under 1 MB, with real text, and the English one extracts the name, email, every employer with title and dates and every institution with degree and dates on their own lines in reading order: `pnpm check:dist` found its expected lines in order with `pdftotext -layout`, and fails naming a missing line
- [x] The Arabic PDF shapes Arabic joined and right to left: a rasterised first page showed joined Naskh glyphs and no boxes, with Playwright 1.63.0 and Noto Naskh Arabic v2.021; Saud's own look in a PDF viewer was left as a formality
- [x] Both workflows install Chromium, cache it, render the PDFs and fail the job when rendering or extraction fails: both run `pnpm render:pdf` then `pnpm check:dist`, which exit 1 with a named reason
- [x] Each CV page offers its language's PDF and JSON document: `/en/cv/` links `cv.en.pdf` and `en/resume.json`, `/ar/cv/` the Arabic pair
- [x] Both JSON documents validate against JSON Resume 1.3.1 and carry every entry the CV shows: `validate()` from `@jsonresume/schema` passed both, with work 1, education 1, certificates 27, skills 7 and projects 19, counted against the non-hidden content
- [x] The pending degree, the training placement and the course certificates map into the schema without top-level custom keys: `education[0]` carries `status: certificate-pending`, `work[0]` carries `type: training`, certificates carry the platform in `issuer`, `$schema` points at the monorepo `schema.json`, and `meta.canonical`, `meta.lastModified` and `basics.url` name the document, the build time and the site
- [x] `/ar/resume.json` is in Arabic: `basics.name` is سعود الناصر and only eight product names (Docker, Git and the like) keep Latin text
- [x] Lighthouse scores at least 90 on performance, accessibility and best practices for the English and Arabic home and CV pages on mobile: `lighthouserc.json` asserts `minScore: 0.9`, local runs scored 0.92 to 1, and a probe at 0.99 failed, so the gate is live
- [x] Every text and background pair meets WCAG AA in both themes: the contrast tests measure every pair on every page, lowest 5.54 in light and 6.42 in dark; axe skips joined Arabic, so the test measures it directly
- [x] The layout has no horizontal scroll at 360 pixels and no wasted width at 1440, and with reduced motion nothing animates: `scrollWidth` was 360, `main` measured its stated 768 pixels, and `getAnimations()` returned none
- [x] Navigation works with the keyboard alone: the navigation, the language switch and the theme control are plain links and a button behind a skip link, and Lighthouse accessibility scored 1; no separate keyboard test is recorded
- [x] The only client-side JavaScript is the inline theme script: `find dist -name '*.js'` counts 0 and each page carries one `<script>`
- [x] With a dark system preference and nothing stored the dark palette applies, the control switches it and a reload keeps it, and printing is always light: Playwright read `rgb(18, 22, 28)` in dark, the choice survived a reload both ways, and print emulation gave white under a stored dark theme
- [x] Every page has a unique title, a description and Open Graph tags; `/sitemap.xml` lists every page and `robots.txt` does not disallow indexing: `pnpm check:dist` printed 8 pages with unique titles and the full `og:` set, `diff dist/sitemap-0.xml dist/sitemap.xml` is empty, and no `Disallow: /` line
- [x] Every English route has an Arabic twin with `lang="ar"` and `dir="rtl"`, the language switch leads to the same page, and a missing Arabic text falls back to English with a gap report: `pnpm check:dist` found 4 routes in each language, the build printed `[localized] 0 gaps` once the Arabic was in, and 34 English values grepped over `dist/ar/` matched nothing
- [x] Saud reads the Arabic, or decides in writing when: on 2026-09-09 Saud chose to read it on the published site after the merge and to carry corrections as a later effort; nothing is claimed as reviewed
- [x] Merging to `main` publishes the site with no manual step, no paid dependency and no server code: the deploy run on the merge of #2 succeeded on 2026-09-09, ending with `scripts/check-live.sh` asking the live site for its ten addresses
- [x] The Pages source is GitHub Actions: `gh api repos/saud-alnasser/saud-alnasser/pages` reported `build_type: workflow` after Saud approved the command that turn
- [x] Every address the site publishes is under `https://saud-alnasser.github.io/saud-alnasser/`: pages, downloads, the root redirect, both sitemaps, `robots.txt` and both JSON documents; `pnpm check:dist` checked 76 root-relative paths in 10 files and fails naming a link written without the base
- [x] Nothing under `src/` writes a root path by hand, and setting `base` to `/` still builds and passes, so a custom domain is one change: a grep found only the arguments to `withBase`, and the `base: '/'` probe passed `check:dist`
- [x] The local server, the PDF render, the tests and Lighthouse run under the base: `serve-dist.mjs` answered 404 at `/en/` and 200 under the base, and `pnpm test` printed 74 passed
- [x] The published site carries the inventoried content and no identifier: 56 content files traced to the inventory or to Saud's answers, and `pnpm scan:history` over `git log -p --all` and the dist scan found no identifier pattern
- [x] `github.com/saud-alnasser` shows a README that greets as Saud, carries the summary, the site and CV links, the email and the skills, and nothing else: read on 2026-09-09; its facts are written from `src/content/` by `pnpm readme`, and `check:dist` fails when it falls behind
- [x] The site's own documentation lives beside the code: `docs/development.md` carries addresses, scripts and deployment, and `src/content/README.md` the content format
- [x] Nothing still names the old repository `portfolio`: the grep over the README, `AGENTS.md`, `package.json` and `.aep/` printed nothing, and `git remote -v` names `saud-alnasser` for fetch and push

# Out of scope
- The King Saud University period: Saud asked for it to be left out.
- Qiyas test results: pre-university scores that carry the national ID.
- A blog or writing section, a contact form, and a content management
  interface: each is its own product or a second write path.
- Live data from GitHub at page load: content is committed, never fetched.
- A DOCX output: every parser in the evidence takes PDF.
- A custom domain: a paid, renewing dependency. The site must not break if one
  is added later.
- Showing every repository: which projects appear is Saud's choice.

# Decisions
- Astro 7 over Eleventy 3 and SvelteKit 2: only Astro declares the content contract once, in Zod, and refuses a bad entry at build. Eleventy would leave that contract ours to write; SvelteKit's defaults pull toward an application.
- One YAML file per entry, text as `{ en, ar }` maps, Zod schemas as the documented contract: JSON Resume as the source has no language dimension, and Markdown's body is one language.
- Every schema is `.strict()`, and dates are preprocessed back to the text YAML was given: a misspelt key fails instead of vanishing, and an unquoted date or bare year still validates.
- Tailwind 4 through its Vite plugin and logical-property utilities, so one set of templates serves both directions; motion is CSS under `motion-safe:`.
- No React: neither control needs a runtime. shadcn's palette and radius tokens are adopted so its components could slot in later.
- The theme script is the only client-side JavaScript: palettes written once with `light-dark()`, the control toggles rather than cycles.
- Prefixed routes for both languages; the root redirect comes from a `redirects` entry, since Astro's own i18n redirect runs only in server output.
- TypeScript stays on the 6 line: `astro check` refuses 7.
- PDFs render at build with Playwright, with browser print as the fallback: a real file to upload, and the extraction check runs in CI.
- Noto Naskh Arabic is bundled under `unicode-range` as TTF, since the release ships no woff2, so the English page never fetches it.
- Projects are the CV's last section: it runs to seven pages with them, and removing them is one edit.
- The served address was the user site `saud-alnasser.github.io` until 2026-09-09, when Saud kept the repository name `saud-alnasser`; from then the site is a project site under `/saud-alnasser/`. A second repository needed a token kept as a secret, and a custom domain costs money.
- One module, `src/lib/paths.ts`, joins every path to the base, and `robots.txt` became an endpoint so its sitemap line follows the base too.
- Lighthouse runs through `scripts/lighthouse.mjs`, which starts the site's own server: `lhci`'s static mode serves only at the root.
- The live-site check is the deploy job's last step: as first written the check could only be true after the merge, which no unmerged ticket can show.
- The identifier patterns ignore digits inside a URL, because the evidence cites support articles with nine-digit numbers. The exemption must never grow into a list.
- `/sitemap.xml` is copied from the sitemap integration's own output at build: the spec named it, the first build named the index, and the spec won.
- Undated certificates sit just before the most recent institution: the first rule, after the last dated certificate, would have moved them past university once one certificate was dated during the degree.
- The README was first an opening over the site's documentation. On 2026-09-09 Saud asked for a profile page alone in the emoji style profile READMEs use, so the documentation moved to `docs/` and `src/content/README.md`; the emoji there are a declared exception that reaches no other text.
- Gaps were left unset rather than guessed: no high school entry, no Code with Mosh dates, no training dates, GitHub as the only profile, no photograph, all eight private projects shown as described.
- On 2026-09-09 Saud dropped PHP, Python, Lua and FiveM from the skills as not worked in enough to claim, and removed the IT support group; the projects that use them are unchanged.
- The Arabic is a draft an agent wrote until Saud reads it on the published site: Saud could not review it before the merge and chose a later effort for corrections.

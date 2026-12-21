---
status: implemented
title: Site redesign
builds-on: [1-portfolio-site]
effort: high
review: review dropped a derived preview copy that Astro emitted beside the original
merge: human
bypass: never
allow: []
---

# Outcome
The site reads as a modern, minimal, professional portfolio. Content is grouped into cards with a clear hierarchy, the header controls are recognisable by their icons, the certificates open on the page when clicked, and the CV page and its PDF follow the template Saud chose. Everything the first effort guarantees still holds: one content source, two languages, two themes, a parser-safe CV, and the quality gates.

# Context
The site built in [[efforts/1-portfolio-site/spec]] was correct and complete, and read as a document rather than a portfolio: one narrow column per page, a contact table and a skills table on the home page, 19 projects down one column on the work page. The language switch and the theme control were words alone, and the language switch was a single link. The 27 course certificates were a flat list of names, none could be opened, and the files sat in Google Drive outside the repository. The CV used the site's own column and type, unlike the white and blue corporate ATS template Saud chose on 2026-09-09. A recruiter could not tell in a few seconds what was where, and the certificates, the bulk of the studies record, could not be verified from the site.

The template is the Canva "White and Blue Minimalist Professional Corporate ATS Resume", from the page and image Saud sent on 2026-09-09: single column, centred header, tinted heading bands, bold dates at the right, three-column skills. Saud also asked that day that the README, which GitHub shows on Saud's profile, stop saying the degree certificate is pending.

# Constraints
- Everything the first effort constrains still binds: free static hosting, one content source, truthful academic status, two languages with one set of facts, no tracking.
- **No external request** for an icon, a font or a script: icons are inline vectors, and the Lighthouse gate is a requirement.
- **Script is progressive.** Every page renders its content without JavaScript; script adds only the menu dismissal, the overlay and the theme choice.
- **Repository size.** The certificate documents add about 2.5 MB across 27 files, once; a document loads only when its card is opened, never with the page.
- **The CV stays one column of real text**, as the first effort's parser evidence requires; the template is followed that far and no further.
- **The accent stays the site's.** The template's blue band is one added tint over the site's tokens.

# Checks
- [x] On every page the theme and language controls each carry an SVG icon and an accessible name, axe finds no unnamed control, and the visible icon swaps with the theme: `tests/menu.spec.ts` on all 8 routes, `tests/contrast.spec.ts` in both palettes, and `tests/theme.spec.ts` (moon to sun on toggle) passed
- [x] The language control opens on click and Enter, lists "English" and "العربية" with `aria-current` on the current one, leads to the same route in the other language on every route, and closes on Escape and outside click; without JavaScript its links still work: `tests/menu.spec.ts`, including a `javaScriptEnabled: false` context, passed
- [x] Every project, experience entry, institution, certificate and skill group renders as a card; grids are one column at 360 pixels and two or more at 1440, with no horizontal scroll: `gridTemplateColumns` asserted in `tests/home.spec.ts`, `tests/work.spec.ts`, `tests/education.spec.ts` and `tests/certificates.spec.ts`
- [x] `main` is 1024 pixels wide at 1440 on the home, work and education pages and 768 on the CV, centred, and nothing animates under reduced motion: `tests/layout.spec.ts` passed
- [x] Each card shows its entry's name, period and meta line with the summary, every fact from the content; a placement's highlights fold and open listing every one; a described project shows no link and a public one its repository: `tests/work.spec.ts` compares each card against `src/content/`
- [x] The Saudi Electronic University card shows its pending wording and folds its 21 courses: `tests/education.spec.ts` opens the fold and matches all 21 in the page's language
- [x] The education timeline stays in order of time, with the online-courses node before the most recent institution, counting the 27 certificates and spanning the earliest to latest dated one: `tests/education.spec.ts` asserts the node's place and text
- [x] The home page reads, in order, the name, label, summary, contact actions, skill cards, and one card per section with a count that matches what the section renders: `tests/home.spec.ts` in both languages; inflating a count made it fail
- [x] The contact actions carry icons with accessible names, GitHub its own mark, and any other network the link icon: `tests/home.spec.ts` and axe passed
- [x] Each of the 27 certificates opens an overlay with its preview, a close control and a link to the PDF; Escape closes it and focus returns to the card; without script the card opens the PDF: `tests/certificates.spec.ts` counts 27 `[data-document]` cards on both pages and passed, 258 tests in all
- [x] A certificate with no document renders as a card that is neither a link nor a button: a temporary entry rendered as a plain `<article>`, 28 cards with 27 documents, and was removed
- [x] The 27 documents live under `src/content/certificates/files/` with their previews, and the build refuses an entry naming a missing file: 54 files (27 PDFs byte-identical to Drive by `cmp`); a misspelled name failed `pnpm build` naming the PDF and the preview
- [x] `pnpm certificates:previews` renders every preview at 1600 pixels as WebP, and a second run changes nothing: all 27 hashes identical, `git status` clean
- [x] The identifier scan reads every certificate PDF's text and finds nothing, and the history scan passes: `pnpm check:dist` printed `identifiers: no pattern matches in 16 text files and the text of 29 PDFs`; `pnpm scan:history` found no match
- [x] Both CV pages follow the template (centred capitals name, rule, one contact line with bars, tinted bands, bold titles with bold dates at the far edge, skills in columns), the PDFs print the bands, and nothing clips at A4 or Letter: screenshots read by eye at 360 and 1440 in both palettes; `pnpm render:pdf` wrote both PDFs with bands; a Letter render ended on the last line as A4 did
- [x] The CV has no `<table>`, `<img>` or positioned content, and the amended extraction check finds the name (without case), the email, and every experience and education fact in order, a title and its dates allowed on one line: `pnpm check:dist` printed 8 expected facts found in 6 groups; with the organisation line removed it failed naming the line
- [x] Every new surface meets WCAG AA in both palettes, and Arabic mirrors (grids fill from the right, CV dates on the left): axe passed on every page with the menu and dialog open and closed; the band is 13.0:1 light and 11.6:1 dark; Arabic screenshots read at 360 and 1440
- [x] Lighthouse scores at least 90 in performance, accessibility and best practices for `/en/`, `/ar/`, `/en/cv/` and `/ar/cv/` on mobile: medians of three runs through Lighthouse's Node API with the runner's configuration, the lowest 92
- [x] No preview loads with the page: the dialog's image has no `src` until opened, asserted in `tests/certificates.spec.ts`
- [x] With scripting off every page's `main` carries its content and the folds still open: a `javaScriptEnabled: false` context over every route passed
- [x] Every new string exists in both languages in `src/lib/i18n.ts` and the gap report does not grow: `pnpm check` 0 errors, `pnpm build` printed `[localized] 0 gaps`
- [x] The README's profile block, the home summary and the CV summary in both languages say nothing about the degree, while the education entry keeps its pending wording everywhere it renders: `pnpm readme --check` passed; "pending" and the degree words counted 0 in the README and home pages; `pnpm check:dist` passed with no overclaim
- [x] The fixture project still appears in exactly six outputs: `pnpm test:content` passed
- [x] The CV page's certifications list is unchanged: `git diff` on the CV page was empty for the certificate work

# Out of scope
- A photograph: the template has none, and a parser-safe CV is better without one.
- New or reworded content, beyond dropping the summary's degree sentence; high school stays absent.
- Dating the Code with Mosh certificates: their PDFs are images with no extractable date.
- The JSON Resume output, the README's shape, the four routes, and anything the first effort already excludes (a blog, a contact form, a custom domain, a DOCX, live GitHub data).
- Decorative motion: anything that moves does so under `motion-safe`, never for its own sake.

# Decisions
- Astro components over the YAML collections, not MDX: nothing needs rich text, and a web-formatted summary would need a second plain rendering for the CV and the JSON output. A writing section, if one comes, is where MDX belongs.
- One `Icon.astro` with inline SVG paths from Lucide (ISC) and Simple Icons (CC0), notices in the file: no dependency and no request for about ten icons. `astro-icon` was two dependencies for nothing; an icon font was a request and an accessibility hazard.
- The language menu is `<details>` and `<summary>` with a few lines of script for Escape and outside click: it opens without script and its links are plain links. A `popover` button renders open in older browsers, a failure Chromium-only tests would never see.
- The theme control stays a two-state toggle: a menu of two themes adds a click for nothing.
- The overlay shows a pre-rendered WebP of page one with the PDF one click away, as [[efforts/3-site-redesign/evidence/prototypes/pdf-preview-render]] confirmed on 2026-09-09: Android Chrome downloads a PDF in a frame and iOS shows one unscrollable page. Previews are committed, not rendered at build time, so the build does not depend on pdf.js and a native canvas.
- The documents live in `src/content/certificates/files/`, served through Vite asset imports: the schema can check they exist, and the hashed PDFs fall under the existing identifier scan. `public/` could not refuse a missing file.
- The previews are served as committed: a derived copy through `getImage()` was dropped in review because Astro emitted the original beside it.
- One `<dialog>` per page, a child of `body` outside `main`, because a transform on an ancestor breaks a dialog's top layer.
- The online-courses phase is one timeline node that counts the certificates and links to their grid, so the timeline still reads in order of time; the `#certificates` anchor moved to the grid's heading so inbound links still land.
- The CV's document order is fixed for the extraction check: each entry's title and period on one line, the organisation beneath. The check compares groups, without case, since the name is capitals by `text-transform`; letter spacing stays at or under 0.025em, because `pdftotext -layout` turns wide tracking into spaces.
- Effort 1's parser-safe CV check is amended in two places: a title and its dates may share a line, and skills may sit in columns.
- `--band` is `light-dark(#dde8f0, #1f2b38)`, the foreground on it 13.0:1 and 11.6:1; print forces the light side, with `printBackground: true` and `print-color-adjust: exact`.
- `pdfjs-dist`, `@napi-rs/canvas` and `sharp` are devDependencies for the preview script, which CI never runs.
- All 27 certificates were scanned on 2026-09-09 before adding: 15 have no text layer, 12 have text, none matches an identifier pattern.
- The `pnpm lighthouse` runner dies in chrome-launcher's temp cleanup on this machine after the audit, so scores were taken through Lighthouse's Node API with the runner's configuration.
- The summary's last sentence, about the degree and its pending certificate, left both languages; the education entry keeps `certificate-pending`, which the first effort's truthful-status rule protects.

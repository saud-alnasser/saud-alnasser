---
status: implemented
title: One-page portfolio
builds-on: [31-portfolio-rework]
effort: high
review: the first review found the documents' certificates still oldest first; fixed
merge: human
bypass: never
allow: []
---

# Outcome
The site reads as one page that holds the whole portfolio, in the order a hiring reader wants it: About, Experience, Projects, Education, Skills. A header that stays on screen names every section once, jumps to it, and shows which one is being read. Every link on the page moves the reader somewhere visible. Every list laid out in time reads newest first, on the site and in both documents. The CV and the resume stay documents of their own, one press away from anywhere. The profile describes Saud plainly, and the README no longer links the documents.

# Context
[[efforts/31-portfolio-rework/spec]] gave the site its first screen, badges, filter, timeline and motion, and landed on 2026-09-24. Reading the result that day, Saud found four things wrong with how the site is laid out and moved around:

- **The timelines disagreed.** The home page's timeline read newest first; the education page and the CV read oldest first, because all three read one rule in `src/lib/timeline.ts`.
- **The monogram added nothing.** The "SA" mark repeated the name printed under it and took the first place on the page.
- **The navigation was uneven.** Work held two sections, Education two or three, Skills had no page and sat on Home, and the "On this site" grid repeated every header destination as a card. Saud asked for navigation "like professional portfolios": easier, and one shape throughout.
- **The Skills card did nothing.** Its link was `#skills` on its own page, and the page ended too soon after it to scroll the heading up, so a reader near the foot pressed it and nothing moved.

While the effort was being built, Saud also asked for a plainer description: the label "Software engineer", short summaries that name only work Saud built and learned from, a sentence saying Saud is looking for a junior software engineering role, and a README without the CV and resume links.

# Constraints
- **Static hosting, no server redirects.** GitHub Pages serves files only, so an old address can forward only from a page of its own.
- **One inline script**, in `src/layouts/Base.astro`, and every behaviour progressive: content and navigation work without it.
- **The content contract does not change.** No content file is edited except the profile's label and two summaries; order, sections and forwards are derived from the content.
- **Motion stays on the tokens** [[efforts/31-portfolio-rework/spec]] set, and disappears under reduced motion.

# Checks
- [x] `educationTimeline()` returns newest first, with the online-courses node where the position rule puts it (on today's content the university, then the courses): `node --test tests/timeline.test.mjs` printed 6 passes, including a two-institution fixture with the node between them
- [x] The courses grid reads newest first with the undated last, through the new `byDateDescending`: the certificates case in `tests/certificates.spec.ts` passed in both languages and palettes
- [x] The CV and resume print education newest first: `tests/resume.spec.ts` and `tests/education.spec.ts` build the expected order through `educationTimeline()` and passed; `pdftotext` of `dist/cv.en.pdf` reads the degree, then self-study; `pnpm check:dist` found 14 expected facts in 9 groups in reading order
- [x] Both `resume.json` files and both documents list their certificates newest first, the undated after: added in the review round, with the dist check asserting it
- [x] No page renders a monogram, and the first screen's first element is the `h1`, carrying `id="about"`: `tests/home.spec.ts` passed in both languages, and the dist check's one-page check found no `data-monogram`
- [x] The home page holds `about`, `experience`, `projects`, `education` and `skills` in order, each heading in its own `section[aria-labelledby]`, with `courses` and `certificates` as `h3` inside Education: `tests/navigation.spec.ts` passed in both languages; `pnpm check:dist` printed the five ids in order for both home pages
- [x] Every project, experience and education entry, and every course and certification card, renders on the home page, and the filter, featured card, folds and dialog behave as before: the work, education and certificates suites ran every case on `/` and passed; every experience and education id still resolves
- [x] The combined timeline and the section-card grid are gone, with their components, `journey()` and their strings: the one-page check passed, and failed when `data-journey` was put back into `dist/en/index.html`
- [x] Each of the four old addresses carries a meta refresh to its section (`#experience` or `#education`) in the same language, a canonical link to that language's home page, `noindex`, and no script: `pnpm check:dist` printed each forward; a `<script>` added to one failed the check
- [x] Each old address, bare and with an old anchor, lands on the home page with its section heading in view: `tests/forwards.spec.ts` passed all eight cases with JavaScript disabled
- [x] The sitemap lists no work or education address: `pnpm check:dist` printed 6 pages and none of the 4 forwards; adding one failed it
- [x] Every other page check still runs on every other page, and no suite visits the old pages for content: `tests/pages.ts` lists `/`, `/cv/` and `/resume/` with the forwards apart; `pnpm test:content` found each fixture on both home pages
- [x] At 1440 by 900 and 390 by 844 the header stays in view at the foot of every page: `tests/navigation.spec.ts` passed on all six pages at both sizes
- [x] Pressing each section link, from the top and from the foot, puts the heading within 24 pixels below the header, marks exactly that link current in the bar and the menu, puts the anchor in the address and focus on the heading, both with and without script: `tests/navigation.spec.ts` passed all 80 cases without script and all 80 with it
- [x] Skills, the last section, reaches the top from the foot: with the last section's minimum height removed the page stayed put and `#skills` sat 242 pixels below the header; with it, 15
- [x] Scrolling by hand marks each section current, and the foot marks Skills: passed at both sizes, in both languages and palettes
- [x] With motion allowed the glide passes between its start and end and settles by 400ms; under reduced motion it is one step: `tests/motion.spec.ts` passed; a sampling run read 0 at the press, 2772 at 102ms and 3231 from 353ms on
- [x] A modified press, and a section link pressed on a document page, are left to the browser: both cases passed, the document link landing 0 to 24 pixels under the header on `/en/#projects`
- [x] The bar and the menu link the five sections under the base on every page; the documents sit in their own labelled group with the file icon, and the one being read carries `aria-current="page"`: `tests/menu.spec.ts` passed on all six pages
- [x] The CV and resume build at their addresses as before, and the first screen keeps the CV as its filled action with the resume beside it: the document suites passed unchanged, and the contact-actions case in `tests/home.spec.ts` passed
- [x] At 360 by 740 in both languages the header is one row of the name, the menu button and the two controls; the button is named and exposes its expanded state; it lists five sections and two documents and works without script: `tests/menu.spec.ts` passed
- [x] The phone menu closes on a link press, on Escape with focus back on its button, and on an outside press, and the language menu still closes the same way: `tests/menu.spec.ts` passed in both languages and palettes
- [x] The row fits at the fold width chosen in both languages: it measured 714 pixels in English and in Arabic, and folds below `lg` (976 pixels available)
- [x] No page scrolls horizontally at 360 pixels, contrast holds on the bar, menu and current mark in both palettes, the mark does not rest on colour alone, and every target is at least 24 by 24: `tests/layout.spec.ts` and `tests/contrast.spec.ts` passed, the bar at 3:1 or better
- [x] Tabbing backward from the foot never leaves the focused element under the bar: 60 Shift+Tab presses from the footer, each focused element below the header
- [x] The layout's comment on the one script says what `sections()` adds and that a section link without it is the anchor it already is: read in `src/layouts/Base.astro`
- [x] Lighthouse scores 90 or more in performance, accessibility and best practices on the mobile profile: three local runs each, `/en/` 97, 100, 96 and `/ar/` 93, 100, 96; CI audits the six real pages and never listed the forwards
- [x] Every new string exists in both languages and none is left for a removed surface: `pnpm check` 0 errors, `pnpm build` printed `[localized] 0 gaps`
- [x] The label reads "Software engineer" (Arabic draft "مهندس برمجيات") on the home page, both documents and both `resume.json` files; both summaries open with it and name no project but rentable: the summary fell from five sentences to three; the no-overclaim check passed over 11 pages
- [x] The README's profile block links the portfolio and LinkedIn in both languages and neither document: `pnpm readme --check` passed
- [x] The resume stays one page with the margin the render step requires: `pnpm render:pdf` printed 36.8mm (en) and 36.3mm (ar) free at Letter
- [x] `pnpm build`, `pnpm check`, `pnpm check:dist`, `pnpm test`, `pnpm test:content` and `pnpm scan:history` pass: `pnpm test` passed 1022 cases on two consecutive runs; one earlier run failed the certificate dialog case once in the dark palette and did not reproduce in five runs alone

# Out of scope
- A page of its own for any section: Saud chose one page with a following header on 2026-09-24.
- Merging the CV or the resume into the home page: Saud said on 2026-09-24 they stay reachable from home, not on it.
- Changing what any section shows, new content, or any document change beyond the order of education and certificates and the new label and summaries.
- A table of contents, breadcrumbs or a back-to-top control: the header does all three jobs.
- Rewriting the Arabic drafts [[efforts/31-portfolio-rework/spec]] left for Saud.

# Decisions
- The work and education addresses each render a forwarding page (a meta refresh, a canonical link, `noindex`, one visible link, no script), listed once in `src/lib/forwards.ts` for the sitemap filter, the dist check and the tests. A forwarding script would break the one-script rule; Astro's `redirects` offered no sitemap hook.
- Amended on 2026-09-24 during planning: the forwards first had to carry every old anchor to its own heading, and [[efforts/33-one-page-portfolio/evidence/prototypes/meta-refresh-drops-the-fragment]] showed a forward without script cannot. Saud chose one target per address and no script; the only links that used the old anchors were the grid and timeline this effort removed.
- Moving to a section glides in 350ms on `--ease-enter`, Saud's choice on 2026-09-24 over the browser's smooth scroll (its own speed and curve) and over a plain jump.
- The current section is computed from heading positions once per animation frame, a pure function of scroll a test can assert in the same frame. An `IntersectionObserver` fires only on crossings and would flicker between short sections.
- A section counts as reached at the scroll padding plus 8 pixels, not the header's bottom: the padding is the header's height plus 1rem, so a heading lands 15 pixels under the header, and the glide reads the same padding so it lands where the jump does.
- The home page's last section has a minimum height of the viewport less the header, so its heading can reach the top; padding every page's foot would have added space to the documents.
- `history.pushState`, not `location.hash`, so the browser's own jump does not undo the glide.
- The header row is 64rem on every page, the documents included, and folds into a `<details>` menu below `lg`: at `md` the 714-pixel row would have had 6 pixels to spare.
- The menu button's expanded state is read from Chromium's accessibility tree over CDP, because Playwright's role matching does not model a `<summary>`.
- The rule stays one rule: `educationTimeline()` builds as before and reverses; the resume sorts institutions with `byStartDescending`.
- Added on 2026-09-24 at review: any list in time reads newest first, certificates included. Saud decided this when the first review found the documents' certificates still oldest first, which the scope had allowed.
- Added on 2026-09-24 at Saud's request: the plainer label and summaries reach every output that reads the summary, not the README alone. They stay impersonal rather than taking the first person of Saud's LinkedIn text.
- cachescribe is left out of the summary: no published version, 1.0.0 to 2.0.2, ships its built `dist/`, so importing it fails, and reloading a snapshot reads the cache map before it is set. It stays on the site and the CV; whether it should was left to Saud.
- Lighthouse runs locally through a scratch runner that gives Chrome a fresh profile each run, since `pnpm lighthouse` fails here in Chrome's temp cleanup.

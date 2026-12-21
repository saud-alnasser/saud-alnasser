---
status: implemented
title: Portfolio rework
builds-on: [1-portfolio-site, 3-site-redesign]
effort: high
review: two review rounds; the logo guidelines record moved into the source, and the featured card now follows the filter
merge: human
bypass: never
allow: []
---

# Outcome
A visitor gets the whole picture from the first screen: who Saud is, what
Saud works in, how much there is, and where to go next. Any detail is one
interaction away, without losing the visitor's place. The site looks
deliberate in both themes and both directions, moves with purpose and never
for its own sake, and keeps everything the earlier efforts guarantee: one
content source, two languages, two themes, content readable without script,
no external requests, and the quality gates.

# Context
The site [[efforts/3-site-redesign/spec]] shaped was correct, complete and
plain. The first screen was a name, a label, a location, a paragraph and three
outlined buttons on white. Every card was the same flat grey box, so a skill
group, a section link and a project read as the same kind of thing. The
counts sat in small grey text below the fold. Technologies were
comma-separated grey text, the least visible thing on the card, and nothing
found the projects built with one technology. The one employment entry sat
alone in a half-empty two-column row, and study and work lived on different
pages with no path drawn between them. On a phone the header wrapped its
controls onto a line of their own behind a stray divider. Motion was one
500ms fade of the whole page.

On 2026-09-24 Saud asked for the site to be reworked into something better
looking and easier to use, with more animation, better icons and a good first
impression, showing information "in a clever way, simply", with more detail
reachable through interaction, and grounded in research on portfolio design
and known design principles. Asked to choose, Saud picked a polished minimal
direction over a bold one, noticeable but restrained motion, all four
information components offered (stat tiles, technology badges with logos, a
project filter by technology, a featured project with a combined timeline),
and a monogram rather than a photograph.

The research behind this effort:
[[efforts/31-portfolio-rework/evidence/research/portfolio-design-patterns]]
finds recruiters spend seconds on a first screen, most of it above the fold;
[[efforts/31-portfolio-rework/evidence/research/design-and-motion-principles]]
covers motion, disclosure and platform support;
[[efforts/31-portfolio-rework/evidence/research/logo-guidelines]] reads each
logo owner's guidelines. The well-regarded portfolios it read had a text-first
hero, restrained motion and whole-card hover feedback, and none of the four
components Saud asked for; that absence is why each component stays one
interaction deep and the surfaces stay calm.

As of 2026-09-24, cross-document view transitions ship in Chrome and Edge 126
and Safari 18.2 but not Firefox through 156, and scroll-driven animations in
Chrome 115 and Safari 26 with Firefox behind a flag. A browser without a
technique gets content that is simply there. The screenshots behind the
problem came from a `dist/` older than `main` (its periods still showed
months), but its layout matched the source.

# Constraints
- Everything the earlier efforts constrain still binds: free static hosting,
  one content source, truthful academic status, two languages with one set of
  facts, no tracking, no contact detail published, and stacked changes through
  Graphite.
- No request to another origin. Icons, logos and fonts are inline or bundled.
- Script is progressive: every page renders its content with script off, and
  a script may add only the filter, the count-up, the dialog and the theme
  choice.
- Motion serves a purpose (feedback, a state change, a spatial cue, an
  affordance) and all of it is removed under reduced motion, since WCAG 2.2
  success criterion 2.3.3 counts reveals, hover lifts and slides as motion.
- Only compositor-friendly properties animate (transform, translate, scale,
  opacity, colours), except a fold's `block-size` where `interpolate-size`
  exists, so nothing shifts layout.
- The CV and resume documents are not touched: they take the new header and
  footer on screen, but nothing in the document, its print rules or its PDFs
  changes, because [[efforts/13-one-page-resume-and-clean-generation/spec]]
  measures them to the millimetre.
- A logo is used only as the technology's name, never as an endorsement, and
  only where its licence and its owner's guidelines allow; otherwise the badge
  is text.

# Checks
- [x] The home page opens on the monogram, name, label, location, lead, contact actions and stat tiles, in that DOM order, over a glow that is `aria-hidden` with no text: "opens on the monogram and the light" and "reads as a hero, then the contact actions, then the cards" passed in both languages and palettes
- [x] At 1440 by 900 and 390 by 844, in both languages and themes, the mark, name, label, location and actions end within the first screen on load, and at 1440 the tiles too: "holds the block above the fold" passed, and the four screenshots were read by eye
- [x] Each stat tile has an icon, a number and a label, the number counted from the content through `src/lib/shown.ts`, and its accessible name carries the final number and the label: the test computed 13 shown projects, 26 certificate entries, 21 distinct technologies and 2 languages, and every tile matched
- [x] Each tile counts up once, eased over 350ms, only under `html[data-reveal]`, and shows its final number at load with script off and under reduced motion: the count-up test saw each number rise once from 0, and the script-off and reduced-motion cases saw no change after parsing
- [x] `simple-icons` is a dependency, `src/lib/technologies.ts` is the one place a name meets a mark, and every mapped mark that records guidelines had them read: the lockfile pins 16.32.0; the outcomes are in Decisions
- [x] Every project technology and skill keyword is a `[data-badge]` chip with an inline `<svg>` exactly where a mark is mapped and the name as the content spells it, and an ordinary project card shows five and folds the rest: "shows every technology as a badge" passed on both work pages; the two cards with seven read "Show 2 technologies"
- [x] A test holds the licence rule: every mapped slug has no licence, MIT, BSD, or a CC BY or CC BY-SA licence that the credits list, and none is NC or ND: `node --test tests/technologies.test.mjs`, run by `pnpm test:content`, passed 6 of 6; the credits list exactly Git, Godot Engine, PHP and Rust
- [x] Every page ends in a footer with a "Logo credits" disclosure in both languages listing the credits, hidden in print, and the PDFs' free space matches `main`: the resume printed at 54.8mm (English) and 54.3mm (Arabic) free at A4, as on `main`
- [x] No built page or stylesheet loads anything from another origin, and `pnpm check:dist` fails naming the file and the address when one does: it printed `one origin: 95 addresses loaded by 12 pages and stylesheets`; a stylesheet link and a CSS `url()` to another origin each failed it, and both probes were removed
- [x] A project can carry `featured: true`, the build refuses it on a hidden or unfinished project naming the file, `featuredProject` refuses two naming both, and with none marked the build passes with no featured card: `pnpm test:content` built all three fixtures with those results
- [x] `rentable.yaml` carries `featured: true`, and `src/content/README.md` documents the field and both refusals: both in place
- [x] The featured project leads the work page's projects once as a raised card wider than a grid card, with its label, a star, name, years, role, summary, every badge and its links, the grid leaves it out, and the home page shows it under the tiles: "leads the projects with the featured one, once" passed at 1440 in both languages and palettes
- [x] Both `resume.json` documents are unchanged by the new field: identical to the build before it apart from `meta.lastModified`, valid at 13 projects
- [x] The work page shows a named chip group holding "All" and one `aria-pressed` button per technology two or more shown projects use, ordered by use then name, shipped `hidden`: the test computed Rust, TypeScript, Java, Svelte and SvelteKit from the content and found them
- [x] Pressing a chip, by mouse or by Enter or Space, leaves exactly the projects naming that technology visible, marks it pressed, and announces the count in a polite status in both languages, and "All" restores every card: "narrows the grid by mouse" and "narrows the grid by keyboard" pressed every chip and passed
- [x] With JavaScript off no chip row shows and every project is visible: passed in both languages
- [x] One home timeline lays every education entry, the online-courses phase and every experience entry on one axis, newest first: `node --test tests/timeline.test.mjs` passed 3 of 3, on today's content and on a fixture with a placement between two education entries
- [x] Each timeline node shows its years, a kind icon, a title and an organisation, and links to an id that exists on the page it names: "leads every node to an id on the page it names" followed every link in both languages and found each id once
- [x] The timeline renders with JavaScript off, its rail and markers reach 3:1, and in Arabic at 360 and 1440 the axis sits on the right: the script-off and contrast cases passed; read by eye at 360 dark and 1440 light, the rail runs down the right and each node reads from the right
- [x] Every card shows its name, years, meta and summary without interaction, longer detail sits behind one labelled control, and opening a fold or the certificate dialog changes neither `location.href` nor `scrollY`, with focus returned on close: "a fold opens and closes in place" and "the certificate dialog opens and closes in place" passed; the existing keyboard tests cover focus
- [x] Every section heading on the home, work and education pages, every tile, every section card and every timeline node carries an icon from `src/lib/icons.ts`, `aria-hidden` where text says the same, with axe clean: "puts an icon on every section heading, section card, and tile" passed
- [x] A card's computed `box-shadow` and `transform` differ from rest on hover and on keyboard focus: "a card rises on hover and on focus" passed, `translate` going from `none` to `0px -2px`
- [x] Every new surface meets AA for text and 3:1 for boundaries in both palettes: the contrast suite passed on every page with the raised card, badges, credits, chips (pressed at 3:1 against rest), featured card and timeline; every hero text colour measured 4.5:1 or better against the glow's strongest point
- [x] `src/styles/global.css` defines the easing, duration, shadow and glow tokens, `--animate-enter` replaces `--animate-reveal`, and no rule outside a no-preference query animates or transitions: `grep -rn "animate-reveal" src tests` printed nothing; the stylesheet walk in `tests/motion.spec.ts` passed
- [x] Every animation and transition on every page runs between 100 and 400ms: the duration sweep in `tests/motion.spec.ts` passed on all 10 pages
- [x] `main` no longer animates, the first screen enters in a stagger at 60ms steps ending within 700ms, and the largest text never enters faded: 60ms between the first two children, settled by 650ms; the largest-paint case passed on all 10 pages, three runs in a row
- [x] The page crossfade, at 250ms with the header held still, is declared only under no-preference: found inside the no-preference query
- [x] Folds transition through `::details-content`, with `block-size` under `@supports (interpolate-size: allow-keywords)`, and both dialogs enter and leave with `@starting-style` and `allow-discrete`: all three are in the built stylesheet
- [x] Headings and grid items below the first screen reveal once on scroll, through one function that sets `data-reveal` on the root only when motion is allowed and `IntersectionObserver` exists: `reveal()` marks what is on screen, observes the rest at 0.1 and unobserves each, then sets the switch; on the work page marked elements below the first screen start at opacity 0
- [x] No content is ever left hidden: under reduced motion `getAnimations()` is empty and every element is at opacity 1, and with `IntersectionObserver` deleted, with JavaScript off, and after scrolling each page to its foot, every marked element is at opacity 1: `tests/motion.spec.ts` passed 110 cases in both palettes
- [x] At 360 pixels in both languages the navigation sits on one line, the header is at most two rows, and no divider starts a row: "lays the header in two rows with the navigation on one line" passed on all 10 pages
- [x] Exactly one navigation link carries `aria-current="page"`, with a marker that is not a text colour: "marks its own link with aria-current and a bar" passed on all 10 pages, the bar at least 2px high
- [x] Every header link and button measures at least 24 by 24 at 360 and at 1440: measured in the two header tests and "lays the header in one row"
- [x] At 1440 the header is one row in the page's column, and in Arabic the controls end the first row on the left: "lays the header in one row" and "the controls end the first row" passed; screenshots at 360 and 1440 read by eye, the language list open among them
- [x] In Arabic, chip rows, badge rows and grids start at the right edge, `arrow-right` icons are mirrored, and logos are not: the direction tests passed, `arrow-right` computes `scale: -1 1`; the logos were read by eye
- [x] Playwright reads a settled page by default and the existing suites pass with no expectation loosened: `reducedMotion: 'reduce'` is the shared default; `pnpm test` passed 644 before the motion test was added
- [x] Lighthouse scores at least 90 on the three categories for every page it runs, on mobile: `pnpm lighthouse` cannot finish on this Windows machine (`chrome-launcher` fails with `EPERM` on its profile); the same Lighthouse with its own profile, lowest of three runs, scored 97 or more on performance, 100 on accessibility and 96 on best practices, and CI's own run passed
- [x] No page scrolls horizontally at 360, and every page shows all its content with JavaScript off: the layout and script-off tests passed
- [x] `pnpm build`, `pnpm check`, `pnpm render:pdf`, `pnpm check:dist`, `pnpm test`, `pnpm test:content`, `pnpm readme` and `pnpm scan:history` exit 0: all did on the last step; `pnpm test` 912 passed, the resume's free space unchanged from `main`
- [x] Every new interface string exists in both languages in `src/lib/i18n.ts`, and the gap report prints what `main` printed: `[localized] 0 gaps`, as on `main`'s last deploy

# Out of scope
- A photograph: Saud chose the monogram on 2026-09-24.
- New or reworded content. The featured flag is the one content change, and
  the lead is the profile summary as it stands.
- A "years of experience" or "years coding" tile: nothing in the content backs
  one, and the site never shows a number it cannot count.
- The CV and resume documents, their PDFs and the JSON Resume output.
- New routes or a new navigation structure.
- Heavy or decorative motion: WebGL or 3D, parallax, a typing effect, an
  animated background, a custom cursor, a preloader, looping animation. The
  research found these in award galleries, not in hiring outcomes.
- Filter state in the address: a reload shows every project.
- A search, a command palette, a blog, a contact form, analytics, a custom
  domain.

# Decisions
- Effort 3 excluded decorative motion; Saud's request of 2026-09-24
  reconsiders that for the site's pages, and the documents keep it.
- Page transitions are native cross-document view transitions, not Astro's
  `ClientRouter`: the crossfade with no script, real page loads, and Firefox
  simply navigates.
- One `IntersectionObserver` in the inline script runs both the scroll reveal
  and the count-up. CSS scroll-driven animation would replay on every scroll,
  not run once, and the count-up needs a script anyway. The hidden state
  applies only under `html[data-reveal]`, set by the same function that wires
  the observer, so content cannot stay hidden.
- Logos come from `simple-icons` as a dependency, not vendored paths, so a
  test can read each mark's licence and Renovate keeps it current. The GitHub
  and LinkedIn marks stay in `src/lib/icons.ts`, where `QrCode.astro` reads
  them.
- The licence rule: no licence, MIT or BSD is usable; CC BY or CC BY-SA is
  usable and credited in the footer (Rust, Git, PHP, Godot Engine); NC or ND
  takes a text chip (Tauri); a technology absent from the set takes a text
  chip (Java, C#, SvelteKit, GDScript, SQL), and SvelteKit does not borrow the
  Svelte mark.
- Owner guidelines, read on 2026-09-24: TypeScript, Tailwind CSS, CSS, Rust
  and Godot Engine are mapped; Node.js (no colour variations), PostgreSQL (only
  the forms shown, not beside other logos) and npm (no nominative use) take
  text chips.
- Marks are drawn in `currentColor`, never brand colours: it keeps the calm
  direction and every badge at AA. The credits say each mark is drawn in the
  text colour, which CC BY asks for a change.
- Rust's owner licenses its logo CC BY 4.0, while Simple Icons records CC
  BY-SA 4.0; the credit follows the package, the stricter of the two.
- Not acted on, as choices about the site's voice: the Godot Foundation's
  recommended non-affiliation line, and trademark notices for Node.js, npm and
  PostgreSQL, whose logos the site does not show.
- After the first review round, what each guideline allows became a
  `guidelines` record in `src/lib/technologies.ts`, because source code may
  not reference `.aep/`. The licence test requires an entry for every mapped
  mark whose package entry links guidelines.
- Each badge isolates its name's direction, since an Arabic page moved the `#`
  of "C#" to the front.
- Featuring is an optional `featured: true`, not `order: 1`: `order` already
  sorts the work page, the CV and the resume, which effort 13 measures. The
  featured project is `rentable` until Saud names another.
- The filter is buttons wired by the inline script, not radio inputs and
  `:has()`: only a script can announce the count. It offers only technologies
  two or more shown projects use, so a chip never narrows to one card.
- Each chip carries its own announced line, counted and declined at build, so
  the script holds no plural rules. The Arabic line is a label and a number,
  since a verb and a counted noun would need a case the site's plural forms
  lack.
- The featured card was first kept out of the filter. Reversed on 2026-09-24
  by Saud's decision after the second review round: it now follows the filter
  in its own slot, hidden under a chip it does not name, so what is on screen
  always equals the announced count.
- The technologies tile counts the technologies named by shown projects, not
  those across projects and skills, agreed with Saud on 2026-09-24: the
  skills' keywords include practices such as "Design patterns", which would
  make the number 34 instead of 21 and the label untrue.
- The lead is the whole profile summary: no sentence is cut in two languages.
  Had the phone screenshot failed, the levers were the hero's spacing and type
  size, never the summary.
- Durations are 150ms for hover, focus and chips, 250ms for folds, dialogs and
  the crossfade, and 350ms for entrances and reveals, on Material 3's standard
  and emphasized-decelerate easings. Under reduced motion nothing moves at
  all, stricter than the spec allowed.
- Playwright defaults to reduced motion so colour, geometry and click tests
  read a settled page; the motion tests opt back in.
- Sections rise without fading: on the Arabic pages the largest paint is
  sometimes a card's text, and which element moves with font timing. Only the
  children that cannot hold it fade.
- The bundled faces are preloaded: with the entrance moved off `main`, the
  Arabic pages showed a 0.337 layout shift and performance 81 from late fonts,
  which the old fade had hidden. Preloading took the shift to 0 and every page
  to 99 or 100.
- Tailwind scans `src/` alone: it had emitted a stray `.transition` rule from
  prose under `.aep/`, and the limit dropped 24 unused rules.
- On a phone the header's controls share the first row with the site name and
  the navigation moves to the second by `order` alone, so keyboard order stays
  name, navigation, controls at every width. The language list hangs from its
  own control.
- The reveal and the filter act on each grid item, the `li` around a card,
  because the card's own `translate` is its 150ms hover lift.
- `ProjectLinks.astro` is shared by the grid card and the featured card, so
  the two cannot disagree on where a project leads.
- `journey()` takes a `startOf` accessor, so pages and Node tests call it with
  their own entry shapes. The timeline's rail uses the muted text colour and
  the accent, since the border colour is about 1.3:1 against the page.
- The first screen is one `data-hero` block with its own children staggered,
  so the glow sits behind it alone. The glow is a symmetric ellipse fading at
  every edge; a first version drew a line under the header. The CV is the one
  primary action, filled in the accent.
- The monogram is "SA" in Latin letters in both languages, `aria-hidden`
  beside the name.
- Playwright matches `*.spec.ts` only, so it does not take the Node tests
  under `tests/` for its own.

---
paths:
  - src/pages/**
  - src/components/**
  - src/layouts/**
  - src/styles/**
  - src/lib/**
  - src/content/**
use-when: "changing a page, its motion, its marks or the header, or adding content that claims something about Saud"
---

# The site

Why the site is built the way it is, where the code does not say. Dates are
when Saud decided. The full record is in the specs of the efforts that made it:
`[[efforts/1-portfolio-site/spec]]`, `[[efforts/3-site-redesign/spec]]`,
`[[efforts/31-portfolio-rework/spec]]`, `[[efforts/33-one-page-portfolio/spec]]`
and `[[efforts/35-the-owners-review/spec]]`.

## Decisions that still bind

**The record.**

- **Hidden or unfinished work backs no skill** (2026-09-24). A keyword needs a
  shown project, an experience entry or a self-study topic;
  `tests/skills.test.mjs` holds it to that.
- **What is not known stays unset, never guessed.** The university carries years
  only, because Saud gave years.
- **The Arabic is an agent's draft** until Saud has read it on the site.
- **`cachescribe` is not named in the summary** because no published version
  shipped its built files when this was last checked, in September 2026.

**The pages.**

- **One page holds the whole portfolio** (2026-09-24). The old work and
  education addresses forward to a section with a meta refresh and no script. A
  refresh drops the fragment, so an old deep link lands on its section only.
- **Astro over Eleventy or SvelteKit**: it alone declares the content contract
  once and refuses a bad entry at build. **YAML over MDX**: rich text would need
  a second, plain rendering for the CV and the JSON.
- **Certificates open as a committed WebP preview, with the PDF a click away.**
  Android Chrome downloads a PDF in a frame and iOS shows one page that cannot
  scroll. Previews are committed so the build needs no canvas.
- **The courses open inside the timeline** as a native disclosure, and the
  language menu is a `<details>`: both work with no script.
- **The featured card follows the technology filter**, so what is on screen
  always equals the announced count. The filter is script because only a script
  can announce that count.

**Motion.**

- **Page changes use the browser's own view transitions**, not Astro's
  `ClientRouter`: real page loads, no script, and Firefox simply navigates.
- **Sections rise without fading.** On the Arabic pages the largest paint is
  sometimes a card's text, and a fade delays it.
- **Hidden-until-revealed applies only once the script has wired its observer**,
  so content can never stay hidden.
- **Fonts are preloaded.** Without it the Arabic pages shifted by 0.337 and
  scored 81; with it every page scored 99 or 100.
- **A section address is aimed at twice.** On a slow, uncached visit the browser
  jumps in the fallback face, and the bundled faces then move the page. Safari on
  iOS has no scroll anchoring to make up for it, so `aim()` in
  `src/layouts/Base.astro` goes to the section again once they are in, unless the
  reader moved, the link quotes a text, or the browser restored their place. A test that reads a place
  waits for both first: `open`, `faces` and `jumped` in `tests/pages.ts`.
- **Under reduced motion nothing moves at all**, and Playwright defaults to it.

**Marks.**

- **A logo is shown only where its licence and its owner's guidelines allow.**
  CC BY marks are credited in the footer; NC or ND ones, and Node.js, PostgreSQL
  and npm, take one neutral glyph. `src/lib/technologies.ts` records each, and
  the tests refuse a mapped mark with no entry.
- **Marks use the text colour, never brand colours**, which keeps every badge at
  AA contrast.

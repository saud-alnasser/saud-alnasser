---
when: changing a page, its motion, its marks or the header, or adding content that claims something about Saud
checked: 2026-12-24
---
# The site

Why the site is built the way it is, where the code does not say. Dates are
when Saud decided. The full record is in the specs of the efforts that made it:
`[[efforts/1-portfolio-site/spec]]`, `[[efforts/3-site-redesign/spec]]`,
`[[efforts/31-portfolio-rework/spec]]`, `[[efforts/33-one-page-portfolio/spec]]`,
`[[efforts/35-the-owners-review/spec]]` and `[[efforts/53-the-woven-portfolio/spec]]`,
which redrew every page and withdrew what the earlier ones say of cards, badges,
logos, tiles, the filter and the reveal.

## Decisions that still bind

**The record.**

- **Hidden or unfinished work backs no skill** (2026-09-24). A keyword needs a
  shown project, an experience entry or a self-study topic;
  `tests/skills.test.mjs` holds it to that, and the cloth is woven from the same
  `backing` in the content.
- **What is not known stays unset, never guessed.** The university carries years
  only, because Saud gave years.
- **Left out at Saud's word**: an earlier period of study and pre-university test
  results (2026-09-08, effort 1's spec says which), and work in progress in any
  form, since it might never be finished (2026-09-24). High school is absent
  because its details are not known.
- **Saud chose which finished work is shown** (2026-09-24): five course and
  tutorial projects are hidden as adding no value, and PL/0, advent-of-code and
  leetcode stay.
- **PHP, Lua and FiveM are not listed as skills** (2026-09-09), as not worked in
  enough to claim. Python went with them then.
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
- **No photograph, and no monogram** (2026-09-24). The name in the header shows
  only once the name at the top has scrolled away, so it is never there twice.
- **The CV and the resume stay pages of their own** (2026-09-24), one press from
  anywhere and not on the home page.
- **Certificates open as a committed WebP preview, with the PDF a click away.**
  Android Chrome downloads a PDF in a frame and iOS shows one page that cannot
  scroll. Previews are committed so the build needs no canvas.
- **The courses open inside the timeline** as a native disclosure, and the
  language menu is a `<details>`: both work with no script.
- **The cloth is the page's one idea** (2026-12-23). A thread is a technology,
  a band a project, and picking threads replaced the filter, the featured card
  and the stat tiles: it answers what each of them did.
- **Every motif is drawn for the thing it names and says so in words**, so a
  decoration is never only a decoration. No logo is used, so nothing is credited.
- **A thread runs through a project only where the record backs it.** A richer
  cloth would be a false claim.

**Motion and loading.**

- **Page changes use the browser's own view transitions**, not Astro's
  `ClientRouter`: real page loads, no script, and Firefox simply navigates.
- **The home page's one arrival is the cloth being woven**, 1.5 seconds, once,
  with no text in it. It is the only movement over 400ms.
- **Under reduced motion nothing moves at all**, and Playwright defaults to it.
- **A press on a section glides there in 350ms** (2026-09-24), Saud's choice over
  the browser's own smooth scroll and over a plain jump.
- **The bundled faces are preloaded**: without it the Arabic pages moved by 0.337
  as they loaded.
- **A face not yet in is drawn in a stand-in of the same width**, measured on the
  site's own words, the display face on the name: at 107% the name broke onto a
  second line and the phone page moved by 0.05; at 104.5% it holds.
- **The space has a width of its own, and so has Android's Arabic** (2027-01-02).
  Arial's space at the letters' width is a quarter too wide, and Arabic takes its
  spaces from there. Android has no Arial and draws Arabic in Noto Naskh, which
  had no width at all: drawn that way the Arabic CV moved by up to 0.18, and by
  at most 0.014 since. GitHub's runner installs that font, so the loading test
  there is the Android case, and on Windows the Arial one.
- **The parts far below wait until the page is idle**, since laying out their
  text is what blocked a phone longest. A jump lays them out first, and a page
  opened at an anchor or by a reload never waits.
- **A test that reads a place waits for the jump and the fonts first**: `open`,
  `faces` and `jumped` in `tests/pages.ts`. The site does nothing about late
  fonts by script. One for Safari was built and dropped, since Safari never
  fires `loadingdone` and has scroll anchoring from 27:
  `[[efforts/52-section-address-late-fonts/spec]]`.
- **Measure two builds in alternation.** Runs of one and then the other called a
  change faster that was not.

**Colour.**

- **A dye belongs to a skill group and names it everywhere**; text never takes
  one, which keeps every word at AA contrast.
- **No dye on paper** (2026-12-23): the documents are black with one dark blue,
  since Saud asked whether employers here find colour in a resume too much.

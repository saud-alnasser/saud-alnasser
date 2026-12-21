---
use-when: "orienting in this repository for the first time in a session, before reaching for a narrower context"
---

# This repository

What an agent would get wrong from the code alone. What the code shows, it is
left to show.

## What it is

Saud Alnasser's portfolio: a static Astro site in English and Arabic, served
free from GitHub Pages as a project site at
`https://saud-alnasser.github.io/saud-alnasser/`, deployed on every push to
`main`. From the same content it derives two documents, a CV that carries the
whole record and a one-page resume for an application, each as a printable page
and a PDF rendered at build time, beside a JSON Resume document that follows the
CV. The repository's name is Saud's username, so its `README.md` is also the
profile page GitHub shows. What it must be is
`[[efforts/1-portfolio-site/spec]]`, and why it is built this way is that
spec's `# Decisions`.

## Vocabulary

| Term | Means |
| --- | --- |
| localized | a text field written per language as `{ en, ar }`; every other field is written once |
| described | a project shown by name and summary without a link (`visibility: described`), the way private work appears |
| shown | an entry appears only where it is not `hidden` and its `status` is `completed`; `src/lib/shown.ts` decides it once for every output |
| certificate-pending | the education status for course work that is complete while the certificate has not been issued; the site never says more |
| gap report | the build's one-line list of every field whose Arabic was missing and rendered its English instead |
| base path | `/saud-alnasser`, the prefix Pages puts a project site under; every published path goes through `withBase()` in `src/lib/paths.ts` |

## What the code does not say

**Decisions that still bind.**

- Every fact the site, the documents and the README show lives in
  `src/content/` and nowhere else. `README.md` is written from it by
  `pnpm readme`; `src/content/README.md` documents the format.
- The documents carry one profile, LinkedIn, as a QR code with its mark, since
  2026-09-22 (`[[efforts/27-the-linkedin-address-as-the-code/spec]]`). Which
  profile is the code is `codedProfile` in `src/lib/networks.ts`.
- The home page is the whole portfolio. The two old addresses still serve a
  page that forwards to their section (`src/lib/forwards.ts`).
- The certificate and degree previews are rendered before a commit, not by the
  build, and their output is committed.
- Each change lands as its own pull request on `main`, after Saud has checked it
  on the local preview: `[[rules/version-control]]`.

**Traps.** Each of these cost a session at least once.

- **The history scan reads every commit.** `pnpm scan:history` checks the
  patterns in `scripts/identifiers.mjs` over `git log -p --all`, so a literal
  identifier quoted once, in a spec, a note, or a pull request body, fails it
  even after the file is fixed; only a history rewrite clears it. Effort 23
  quoted the degree certificate's numbers and had to be rewritten and
  force-pushed. A number is described in words, never quoted. A hex hash of 32
  characters or more is not read (effort 36 found a SHA-256 in AEP's own
  `contract.mjs` failing the scan); any shorter run of digits still is.
- **A build drops the PDFs.** `pnpm build` and `pnpm test:content` both rewrite
  `dist/` without the four rendered PDFs, so `pnpm check:dist` fails on a
  missing `cv.en.pdf` unless `pnpm render:pdf` runs after them. The order that
  works is the integration workflow's: build, render:pdf, check:dist, test,
  lighthouse, then test:content last.
- **Playwright runs alone.** `pnpm test` failed once beside `pnpm check`, and
  `pnpm build` once right after it while `.astro/` was being written; each
  passed alone.
- **AEP's validator reads any double square bracket as a link**, so a bracketed
  array quoted in a spec, such as a JSON Resume date pair, fails `aep check`.
  Describe the value in words, and read the check's whole output.

**Where a surprising thing lives.**

| To find | Look at |
| --- | --- |
| the settings AEP runs with: the tracker, the gate, stacking | `.aep/settings.md` |
| which workflow writes which label, and the ruleset | `[[references/github]]` |
| the address and the base path | `astro.config.mjs`, then `docs/development.md`, "Deployment" |
| the education timeline's order, newest first with the online courses in place | `src/lib/timeline.ts` |
| which technology names carry a logo, and the credits the footer owes | `src/lib/technologies.ts` |

This file describes; it does not instruct. A requirement belongs in `rules/`.
Where the source disagrees with it, the source is right and this file is
corrected.

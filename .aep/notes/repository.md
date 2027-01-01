---
when: orienting in this repository for the first time in a session, or a check fails for no reason the change explains
checked: 2026-12-24
---
# This repository

What an agent would get wrong from the code alone. How the site is built,
checked and deployed is in `docs/development.md`, and the content format in
`src/content/README.md`: read those first, they are kept true.

## What it is

Saud Alnasser's portfolio: a static Astro site in English and Arabic on GitHub
Pages, with a CV, a one-page resume and a JSON Resume made from the same
content. The repository carries Saud's username, so its `README.md` is also the
profile page GitHub shows, and every push to `main` deploys.

## Vocabulary

| Term | Means |
| --- | --- |
| localized | a text field written per language as `{ en, ar }`; every other field is written once |
| described | a project shown by name and summary without a link (`visibility: described`), the way private work appears |
| shown | not `hidden`, and `status: completed`; `src/lib/shown.ts` decides it once for every output |
| certificate-pending | the course work is complete and the certificate is not issued; the site never says more |
| gap report | the build's list of every field whose Arabic was missing and rendered its English |
| marked address | a document page's address ending in `#me`, the only place its contact form opens |

## Traps

Each of these cost a session at least once.

- **The history scan reads every commit.** `pnpm scan:history` checks
  `scripts/identifiers.mjs` over `git log -p --all`, so an identifier quoted
  once, in a spec, a note or a pull request body, fails it even after the file
  is fixed; only a history rewrite clears it, which happened once. Describe a
  number in words, never quote it.
- **A build drops the PDFs.** `pnpm build` and `pnpm test:content` rewrite
  `dist/` without them, so `pnpm check:dist` fails on a missing `cv.en.pdf`
  until `pnpm render:pdf` runs. The order that works is the integration
  workflow's: build, render:pdf, check:dist, test, lighthouse, test:content.
- **The project's check is not all that GitHub runs.** The PDFs, `check:dist`,
  Lighthouse and the content tests run there alone, to keep the check short. A
  feature whose proof names one of them needs it run by hand, or GitHub's run read.
- **Playwright runs alone.** `pnpm test` failed beside `pnpm check`, and
  `pnpm build` failed right after it while `.astro/` was being written. Each
  passed alone.
- **The browser tests start no server.** `tests/test.ts` answers the browser
  from `dist/`, so a run opens no connection and two can run at once. Before
  2026-12-30 one run held about 5,000 network ports for two minutes, and beside
  another project's tests Windows ran out (`ERR_ADDRESS_IN_USE`; events 4227
  and 4231 in its System log say so). A spec imports `test` from `./test`,
  never from `@playwright/test`, or it finds no site.
- **`pnpm lighthouse` dies here** in Chrome's temp cleanup after the audits
  finish. Trust the runner's result.
- **Tailwind reads `src/` alone.** It once made style rules out of the prose
  under `.aep/`.
- **The identifier scan skips digits inside an address and long hex hashes**,
  because support articles and checksums look like numbers of people. Never let
  that grow into a list of exceptions.
- **`tests/motion.spec.ts`'s stagger case can fail when fonts arrive very late**
  (seen with them held back 400 ms): the entrance is over before the load event
  it waits for.
- **TypeScript stays on 6**: `astro check` refuses 7.

## Where a surprising thing lives

| To find | Look at |
| --- | --- |
| what the product does, and the proof of each part | `.aep/features/`, a folder for each area |
| what came when | `.aep/iterations.md` |
| which workflow writes which label, and the ruleset | `[[notes/github]]` |
| why the site looks and moves as it does | `[[notes/site]]` |
| why the CV and the resume are made as they are | `[[notes/documents]]` |
| the address and the base path | `astro.config.mjs`, `src/lib/paths.ts` |
| the education timeline's order | `src/lib/timeline.ts` |
| a technology's motif, and what the cloth is woven from | `src/lib/motifs.ts`, `src/lib/threads.ts` |

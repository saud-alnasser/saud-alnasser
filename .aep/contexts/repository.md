---
use-when: "orienting in this repository for the first time in a session, before reaching for a narrower context"
---

# Context — this repository

Cross-cutting orientation only: vocabulary and shape every area needs. An area
that grows enough gets its own context with its own `use-when`.

## What this repository is

`saud-alnasser/saud-alnasser` is Saud Alnasser's personal portfolio website
and, because the repository carries his username, the README GitHub shows on
his profile page. It was initialised locally on 2026-09-08 as `portfolio`,
joined to AEP the same day before any source was written, and renamed
`saud-alnasser` on 2026-09-09; GitHub redirects the old name.

Decided so far:

- it is a website, hosted **for free on GitHub Pages** as a project site at
  `https://saud-alnasser.github.io/saud-alnasser/`, deployed by a GitHub
  Actions workflow on every push to `main` (`.github/workflows/deploy.yml`).
  The base path is `base` in `astro.config.mjs`, and every path the site
  publishes is joined to it (`src/lib/paths.ts`); the address was re-decided
  on 2026-09-09 in `[[efforts/1-portfolio-site/plan]]`, "The address"
- it is built with **Astro 7**, Tailwind 4, and typed YAML content
  collections, chosen in `[[efforts/1-portfolio-site/plan]]` on 2026-09-08;
  the site is static files only, in English and Arabic, with two documents
  derived from the same content, a CV that carries the whole record and a
  short resume for an application, each as a printable page and a PDF
  rendered at build time, beside a JSON Resume document that follows the CV
- each change lands as **its own pull request on `main`**, after Saud has
  checked it on the local preview (`pnpm dev`); `[[rules/version-control]]`
  says what an agent does and what waits for Saud
- what it shows is specified in `[[efforts/1-portfolio-site/spec]]`

## Shape

| Directory | Holds |
| --- | --- |
| `.aep/` | AEP 5: the protocol, its skills, this repository's settings (`tracker: github`, the `gate:` `pnpm check && pnpm build`), rules, contexts, references, and every effort's spec |
| `.claude/` | Claude Code's settings for this repository: deny rules for git commands that throw away uncommitted work, and for edits outside the project |
| `.github/` | the forge's side of how work lands: the pull request template with its closing `AEP` fold, the bug, feature, and documentation issue forms, CODEOWNERS, Renovate, the `area:` path rules, and the workflows: the integration check (AEP's records, the history scan, check, build, PDF render, dist checks, Playwright tests, Lighthouse, the content mechanism test) on every pull request and every push to `main`, the title lint, AEP's label job, the area labeler, and the Pages deploy, which ends by checking the live site. `[[references/github]]` has which writes what |
| `src/content/` | **the content source**: one YAML file per entry under `projects/`, `experience/`, `education/`, `certificates/`, `skills/`, `languages/`, and `profile.yaml`, plus `self-study.yaml`, the providers and topics of the one self-study entry the CV reads the courses as, with the certificate documents and their previews under `certificates/files/` and the degree certificate with its preview under `education/files/`. Every fact the site or the CV shows lives here and nowhere else; `src/content/README.md` documents the format |
| `src/content.config.ts` | the content contract: the Zod schema of each collection, which the build enforces |
| `src/pages/`, `src/layouts/`, `src/components/` | the Astro templates: pages under `[locale]/` for `en` and `ar`, the `resume.json` and `robots.txt` endpoints, one base layout, one component per entry type, and the pieces they share: the inline icon, the technology badge, the QR code the documents carry the LinkedIn address as (the one profile on either document since 2026-09-22; which profile is the code is `codedProfile` in `src/lib/networks.ts`), the card, the fold, the two header controls, and the phone menu; the home page's own pieces, the stat tile and the featured project card; the education timeline's online-courses node, which opens to list the courses (`CourseList.astro`), and the page the two old addresses serve, forwarding to their sections (`Forward.astro`). The home page is the whole portfolio, one section each for about, experience, projects, education, and skills |
| `src/lib/` | UI strings per locale with the plural helper (`i18n.ts`), the language fallback and its gap report (`localized.ts`), the entry ordering (`order.ts`), the education timeline, newest first with the online-courses node in its place, decided once for the home page, the CV, and the checks (`timeline.ts`), the home page's five sections the header links to (`sections.ts`), the old addresses that forward to a section (`forwards.ts`), whether an entry appears at all and which document it belongs to (`shown.ts`), the one line a language's level prints as, score and year included, on the documents and in `fluency` (`languages.ts`), the JSON Resume mapper (`resume.ts`), the base-path join every published path goes through, and the repository address the footer links as the source (`paths.ts`), a certificate's PDF and preview as the page's dialog reads them, for the certification cards and the course rows alike (`certificates.ts`), the icon a profile's network carries and which profile is the documents' code (`networks.ts`), the icon bodies themselves (`icons.ts`), which the icon component and the QR code both draw from, and which technology names carry a Simple Icons mark and which logo credits the footer owes (`technologies.ts`) |
| `src/styles/` | the one global stylesheet: Tailwind, reading src/ alone for class names, the palette tokens for both themes including the card surface, the depth and motion tokens with every rule that moves anything, all of it under a no-preference query, the rules for the native disclosures and the CV, the print rules including the two documents' page boxes, the Arabic font faces |
| `public/` | files served as they are: the bundled Arabic font and its licence |
| `scripts/` | what runs after the build: the PDF render, the dist checks, the content mechanism test, the history scan, the Lighthouse runner, the static server the tests, the PDF render, and Lighthouse use, which serves `dist/` under the base path as Pages does, and the live check the deploy job runs last; and one that runs before a commit rather than after a build, the preview render for the certificate and degree documents, whose output is committed |
| `tests/` | the Playwright tests over the built site, and the three Node tests `pnpm test:content` runs first: the technology marks' licences, the education timeline's order, and the skill keywords' backing, which holds each keyword to a shown project, a self-study topic, or a line in its own table (`skills.test.mjs`) |
| `AGENTS.md` | the entrypoint |
| `README.md` | the profile page GitHub shows for the account, and nothing else: its facts are written from `src/content/` and the config by `pnpm readme` |
| `docs/` | how the site is built, checked, and deployed (`development.md`) |

## Vocabulary

| Term | Means |
| --- | --- |
| localized | a text field written per language as `{ en, ar }`; every other field is written once |
| described | a project rendered by name and summary without a link (`visibility: described`), the way private work appears. Visibility and completion are separate fields: a project is shown only where it is not `hidden` **and** its `status` is `completed`, which `src/lib/shown.ts` decides once for every output |
| certificate-pending | the education status for course work that is complete while the certificate has not been issued; the site never says more than that |
| gap report | the build's one-line list of every field whose Arabic was missing and rendered its English instead |
| base path | `/saud-alnasser`, the prefix GitHub Pages puts a project site under; `withBase()` in `src/lib/paths.ts` joins a site path to it |

## Where to look

| To understand | Start at |
| --- | --- |
| how work is done here | `.aep/protocol.md` |
| how work lands | `.aep/rules/version-control.md` |
| what the project settled for AEP: the tracker, the gate, stacking | `.aep/settings.md` |
| the workflows, the labels, and the ruleset | `.aep/references/github.md` |
| the content format | `src/content/README.md` |
| the address and the base path | `astro.config.mjs`, then `docs/development.md`, "Deployment" |
| what the site must be | `.aep/efforts/1-portfolio-site/spec.md` |
| why it is built this way | `.aep/efforts/1-portfolio-site/plan.md` |

## Traps

Each of these cost a session at least once.

- **The history scan reads every commit.** `pnpm scan:history` checks the
  patterns in `scripts/identifiers.mjs` over `git log -p --all`, so a literal
  identifier quoted once, in a spec, a note, or a pull request body, fails it
  even after the file is fixed; only a history rewrite clears it. Effort 23
  quoted the degree certificate's numbers and had to be rewritten and
  force-pushed. A number is described in words, never quoted.
- **A build drops the PDFs.** `pnpm build` and `pnpm test:content` both rewrite
  `dist/` without the four rendered PDFs, so `pnpm check:dist` fails on a
  missing `cv.en.pdf` unless `pnpm render:pdf` runs after them. The order that
  works is the integration workflow's: build, render:pdf, check:dist, test,
  lighthouse, then test:content last.
- **Playwright runs alone.** `pnpm test` failed once beside `pnpm check`, and
  `pnpm build` once right after it while `.astro/` was being written; each
  passed alone.
- **AEP's validator reads any double square bracket as a link**, so a bracketed array
  quoted in a spec, such as a JSON Resume date pair, fails `aep check`.
  Describe the value in words, and read the check's whole output.

## Areas with their own context

None yet.

| Area | Context |
| --- | --- |

---

**This file describes; it never instructs.** A requirement belongs in
`[[rules]]`; a procedure belongs in `[[references]]`. The repository is
authoritative over everything written here — where the source disagrees, the
source is right and this file gets corrected (`[[protocol]]`).

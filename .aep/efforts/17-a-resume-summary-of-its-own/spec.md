---
status: implemented
title: Resume summary of its own
builds-on: [15-a-summary-that-names-the-work]
effort: medium
merge: human
bypass: never
allow: []
---

# Outcome
Each document opens with a paragraph it can back up. The resume's names the two
projects printed below it: `rentable`, by what it tracks and runs on, and
Mudaraj, as a prototype built for a bachelor's senior project. The CV keeps its
longer paragraph minus the one clause naming work no output shows. Every claim
on either document resolves to an entry a reader can reach, and the resume is
still one page in both languages, on A4 and Letter, published and filled, at or
above the floor `scripts/render-pdf.mjs` enforces.

# Context
`src/content/profile.yaml` carried one `summary` with five outputs: both
documents, the home page hero, `basics.summary` in both JSON Resume documents,
and the profile block of `README.md`.
[[efforts/15-a-summary-that-names-the-work/spec]] filled it with what the
resume lacked (`cachescribe`, the PL/0 compiler, the Monkey interpreter, a
language in draft) and left three things wrong:

- The resume's summary and its projects section (`rentable`, Mudaraj) were
  about different work.
- One clause, "a statically typed language on a bytecode virtual machine, in
  draft", is Nova. `nova-lang.yaml` is `in-progress` and `isShown()` keeps it
  off every output, so the clause pointed at nothing.
- The summary was silent on Mudaraj, though the qualifier was available and is
  what Saud asked for on 2026-09-11.

# Constraints
- One content source: both texts are authored in `profile.yaml`.
- No fact in a document's summary that the document itself does not print.
- Length is paid out of headroom, never out of type size.
- Two or three sentences each, as `src/content/README.md` sets for a summary.
- Everything the earlier efforts constrain still binds: two languages with one
  set of facts, two themes, parser-safe documents, no contact detail in a
  published file, the form behind its marked address, the quality gates, and
  the resume's one page.

# Checks
- [x] The profile schema requires a localized `resumeSummary`, and a `profile.yaml` without it fails the build: removing it printed `resumeSummary: Required`, then restored
- [x] `CvDocument.astro` chooses between the two summaries in one place, on the `resume` boolean it derives from `variant`: `grep -rn resumeSummary src/` finds one read and one comment
- [x] The resume summary names `rentable` and Mudaraj and no other project, in either language: screened for `cachescribe`, PL/0, Monkey, bytecode, virtual machine, in draft, npm and their Arabic, no hits
- [x] It calls Mudaraj a prototype built for a bachelor's senior project, and `src/content/projects/mudaraj.yaml` is unchanged: the English reads "built as a prototype for a bachelor's senior project"; the diff does not touch that file
- [x] Neither language's `summary` mentions a statically typed language, a bytecode virtual machine or a language in draft: a grep over both returns nothing, and `grep -rlE "\bNova\b" dist/` finds no file
- [x] `summary` still names the npm package, the PL/0 compiler and the Monkey interpreter: each counted non-zero in both CVs, both work pages and both `resume.json`
- [x] The home page hero and `basics.summary` in both `resume.json` carry the edited text, and `pnpm check:dist` reports `readme profile: README.md carries the profile as src/content/ states it`: all four read back from `dist/` verbatim, the check reports that line
- [x] Each summary's Arabic makes the same claims as its English, and `pnpm build` prints `[localized] 0 gaps`: three sentences each in the same order; each document read back from `dist/` matches its field
- [x] `tests/resume.spec.ts` asserts each document prints its own summary, read from `src/content/`: `pnpm test --grep "opens with the summary authored"` 8 passed, and swapping the two fields failed it on both documents in both languages
- [x] The `jsonResume` check asserts `basics.summary` equals the authored `summary`, Arabic falling back as `pick()` does: pointing `src/lib/resume.ts` at the wrong field failed it; deleting `summary.ar` passed it with the build reporting one gap
- [x] `src/content/README.md` documents both summary fields and which output each reaches: the `summary` row names its four outputs and ends "The resume does not read it"; a `resumeSummary` row and a paragraph on the two were added
- [x] `pnpm check`, `pnpm check:dist`, `pnpm test` and `pnpm test:content` pass: `check` 0 errors over 59 files, `test` 604 passed (596 plus the eight new), the rest passed
- [x] `pnpm render:pdf` writes both resumes and their filled copies at one page on A4 and Letter, each at least 10 mm free at Letter, the number in the commit: 15.4 mm free at Letter, 28.1 mm (en) and 33.4 mm (ar) at A4

# Out of scope
- Nova's status. Marking it `completed` is a claim the work is finished and
  Saud's to make; when made, it appears on its own.
- Mudaraj's and `rentable`'s entries.
- `cachescribe` returning to the resume. With the resume summary no longer
  naming it, the resume carries it nowhere; accepted, since the CV, the work
  page and both JSON documents keep it.
- The CV's length, and a summary of the site's own apart from the CV's.
- Every other section of either document.

# Decisions
- A second required field, `resumeSummary`, beside `summary`, read only by
  `CvDocument.astro`: `summary` keeps its name and all four other readers.
- Not one `summary` keyed by document: a key named `cv` would be false for three
  of its four readers. Saud chose against it on 2026-09-11.
- Not optional with a fallback: rejected on 2026-09-11, because dropping the
  field would silently restore the shared paragraph on the resume.
- Not a second component: `CvDocument.astro` exists so the two documents cannot
  drift in layout.
- Schema and content landed in one change, since a required field without
  content does not build.
- The CV summary lost the Nova clause and nothing else; the comment above the
  fields says why, so no one restores it from the work page.
- The Arabic dropped its comma with the third item (`PL/0، ومفسر` became
  `PL/0 ومفسر`): two-item lists in the content source use a bare `و`.
- The expected summaries are read from `src/content/`, never written into tests.
- `pick()` in the dist check writes to the global gap store, so it is given the
  same source key the `gaps` check derives; a non-recording read is left for later.
- The assumption that the shorter paragraph would ease the fit was wrong at
  Letter: it stayed at 15.4 mm because both paragraphs set to the same lines
  there; A4 gained one line. Recorded for whoever lengthens it next.

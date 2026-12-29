---
status: implemented
title: No job-seeking line
effort: low
role: writing
time: "30m (one sentence in two languages; most of it is waiting for CI)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
review: "none: one sentence of copy removed, no code changed"
took: 18m
---

# Outcome
Nothing Saud publishes from this repository says he is looking for a job: not the README, the
home page or its search preview, the CV, or the JSON Resume, in English or Arabic.

# Context
Saud asked on 2026-12-29, for the README first and then for everywhere, because he is no longer
looking. All of them print `summary` in `src/content/profile.yaml`, whose last sentence said it.
The one-page resume has its own summary, which never did.

# Constraints
- Every other word of the summary, and of the README, stays as it is.

# Checks
- [x] The built pages, the JSON Resume and the README carry the sentence nowhere, in either language: a search of `dist/` and of the tracked files finds neither wording
- [x] The README's diff removes that sentence and nothing else: two lines out, none in
- [x] The home page and the CV read well without it, in both languages: looked at in the browser, all four pages at 1280x800
- [x] The gate passes here, and every CI job on the pull request is green and read before the merge: `aep gate` passed in 78 s; `integration` passed on d47c0c5 with 1,106 browser tests, the PDFs, Lighthouse and the content tests; only this record changed after it

# Out of scope
Saud's LinkedIn profile, which is not in this repository.

# Decisions
- The sentence goes and nothing takes its place: Saud asked for it to be removed, and the summary
  ends well on what he builds.
- The comment beside the summary loses its notes on that sentence's wording, since nothing is left
  for them to explain, and gains the date and the reason it went.
- No review round: one sentence of copy is removed, with nothing in the code changed.
- The gate failed twice before it passed, on 19 and then 17 browser tests, none of them in both:
  Windows had run out of network ports (`ERR_ADDRESS_IN_USE`) while another project's browser tests
  ran on the same PC. Nothing was changed for it.

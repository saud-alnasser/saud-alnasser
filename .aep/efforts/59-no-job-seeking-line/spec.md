---
status: accepted
title: No job-seeking line
effort: low
role: writing
time: "30m (one sentence in two languages; most of it is waiting for CI)"
merge: auto             # the human's usual answer for this project, written by aep open
bypass: allowed          # the human's usual answer for this project, written by aep open
product: effort           # the human's usual answer for this project, written by aep open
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
- [ ] The built pages, the JSON Resume and the README carry the sentence nowhere, in either language
- [ ] The README's diff removes that sentence and nothing else
- [ ] The home page and the CV read well without it, in both languages: looked at in the browser
- [ ] The gate passes here, and every CI job on the pull request is green and read before the merge

# Out of scope
Saud's LinkedIn profile, which is not in this repository.

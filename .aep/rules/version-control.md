---
use-when: "committing, branching, starting a job, or preparing work to merge"
---

# Version control

This file is yours. The check and the base branch are in `.aep/project.md`.

## From a branch to a merge

For a job Saud asked for, the agent pushes the job's branch and opens a draft
pull request, and marks it ready once the project's check passed. Before a merge
that check and GitHub's are both read to the end.

Whether a merge goes in by itself is AEP's rule, not this page's:
`node ~/.aep/six/lib/merge.mjs . <risk>` in the work
folder answers it. Three things hold here beside it:

- A merge that changes the site is a release and waits for Saud.
- A change to the rules about what waits for Saud waits, also when it touches
  only files under `.aep/`.
- What else stays with Saud stands in `.aep/rules.md`.

*Why: the pull request is where CI runs the whole integration check (the PDFs,
Playwright, Lighthouse) that the local gate cannot afford, and a draft changes
nothing anyone else sees. The merge is what publishes, because `main` deploys.*

## Saud checks on the local preview

Since 2026-12-21, every change is checked on the local preview before it
merges. Before the pull request is marked ready, the agent starts `pnpm dev` in
the job's work folder and gives Saud the address of each page the change
touches. Merging is not how a change is reviewed here.

## Commits

Conventional Commits, `type(scope): summary`. Pull requests are squash-merged,
so the title becomes the commit on `main`, and
`.github/workflows/pull-request-title.yml` lints it.

- One logical change per commit, saying what changed and why.
- Never `--no-verify`. A failing hook is a finding.

## Branches

A job's branch is named for its page in `.aep/jobs/` and starts from `main`.
Every pull request goes straight to `main`; a job that must build on unmerged
work needs Saud's yes first. Saud sometimes branches by hand with Graphite; a
job never merges through its `gt submit`.

## Where the closing keyword goes

| This repository | `Closes #<issue>` goes |
| --- | --- |
| merges branches through squash-merged pull requests | in the pull request body, never in a commit |

The body follows `.github/pull_request_template.md`, without its closing `AEP`
fold, which only version 5 wrote. `[[notes/github]]` has the remote, the labels and
GitHub's traps.

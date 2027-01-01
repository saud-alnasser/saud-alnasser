---
use-when: "committing, branching, starting a job, or preparing work to merge"
---

# Version control

This file is yours. The check and the base branch are in `.aep/project.md`.

## What an agent may do

| Without asking | Only when Saud allows it |
| --- | --- |
| commit, branch, local rebase, work folders under `.aep/worktrees/`, local tags | merge a pull request that changes the site: that is a release |
| push the job's own branch, open its draft pull request, and mark it ready once the check passed | push `main`, force-push, push tags, release, publish |
| read remotes: fetch, the forge's read commands | change the repository's settings, rulesets or labels |
| merge a low-risk pull request that changes nothing on the site, such as files under `.aep/`, once the checks passed | what can't be undone, money, keys and access, and a change to these rules |

For a job Saud asked for, the agent pushes the job's branch and opens a draft
pull request, and marks it ready at the end. The merge rule is from 2027-01-02.
The checks are the project's own and GitHub's, both read to the end. In doubt
whether a change shows on the site, it waits.

*Why the line sits there: the pull request is where CI runs the whole
integration check (the PDFs, Playwright, Lighthouse) that the local gate cannot
afford, and a draft changes nothing anyone else sees. The merge is what
publishes, because `main` deploys: the site is live and has visitors.*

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

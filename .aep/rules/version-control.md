---
use-when: "committing, branching, opening an effort, or preparing work to land"
---

# Version control

This file is yours. Its settings, the gate, the base branch and `stack`, are
in `settings.md`.

## What an agent may do

| Without asking | Only when Saud allows it |
| --- | --- |
| commit, branch, local rebase, worktrees through `aep open`, local tags | merge a pull request |
| push the effort's own branch and open its draft pull request; `aep land` marks it ready | push `main`, force-push, push tags, release, publish |
| read remotes: fetch, the forge's read commands | change the repository's settings, rulesets or labels |

For an effort Saud opened, the agent pushes the effort branch and opens a
draft pull request, and `aep land` marks it ready at the close. Merging stays
with Saud.

*Why the line sits there: the pull request is where CI runs the whole
integration check (the PDFs, Playwright, Lighthouse) that the local gate cannot
afford, and a draft changes nothing anyone else sees. The merge is what
publishes, because `main` deploys.*

## Saud checks on the local preview

Since 2026-12-21, every change is checked on the local preview before it
merges. Before the pull request is marked ready, the agent starts `pnpm dev` in
the effort's worktree and gives Saud the address of each page the change
touches. Merging is not how a change is reviewed here.

## Outside the checkout

Agents write inside the checkout, its worktrees, the AEP home and the OS temp
dir. Nothing here needs a folder elsewhere: the build writes `dist/` and the
PDFs inside the checkout. A build that ever needs one gets an `outside:` entry
here first, with an owner and a cleanup.

## Commits

Conventional Commits, `type(scope): summary`, adopted at install. Pull requests
are squash-merged, so the pull request's title becomes the commit on `main`,
and `.github/workflows/pull-request-title.yml` lints it.

- One logical change per commit. A summary needing "and" describes two commits.
- Say what capability changed and why, never a file-by-file account: the diff
  already lists the files.
- Never `--no-verify`, never bypass signing. A failing hook is a finding.
- Committing is part of finishing: `[[skills/effort]]` commits as it goes.

## Branches

An effort's branch is named for its directory, `<number>-<slug>`, and is
created by `aep open` from `main`. Older branches on the remote keep the names
they were made with.

Stacking is off (`stack: false`): every pull request from #22 to #40 went
straight to `main`. An effort that must build on unmerged work needs Saud's
`allow: [stack]` in its spec.

## The remote

`origin` is `https://github.com/saud-alnasser/saud-alnasser.git`, renamed from
`portfolio` on 2026-09-09 (GitHub redirects the old name). It is public, its
default branch is `main`, and every push to `main` deploys to GitHub Pages.
`[[references/github]]` has the commands and the labels. `[[references/graphite]]`
covers `gt`, which Saud may still use by hand; an agent lands through
`aep land`.

## Where the closing keyword goes

| This repository | `Closes #<issue>` goes |
| --- | --- |
| merges branches through squash-merged pull requests | in the pull request body, never in a commit |

The body follows `.github/pull_request_template.md`, whose closing `AEP` fold
`aep land` writes. Never a commit-by-commit account.

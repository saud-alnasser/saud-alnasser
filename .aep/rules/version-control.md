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

## Commits

Conventional Commits, `type(scope): summary`. Pull requests are squash-merged,
so the title becomes the commit on `main`, and
`.github/workflows/pull-request-title.yml` lints it.

- One logical change per commit, saying what changed and why.
- Never `--no-verify`. A failing hook is a finding.

## Branches

An effort's branch is named for its directory, `<number>-<slug>`, and is
created by `aep open` from `main`. Every pull request goes straight to `main`
(`stack: false`); an effort that must build on unmerged work needs Saud's
`allow: [stack]` in its spec. Saud sometimes branches by hand with Graphite:
its `gt submit` writes no `AEP` fold, so an effort never lands through it.

## Where the closing keyword goes

| This repository | `Closes #<issue>` goes |
| --- | --- |
| merges branches through squash-merged pull requests | in the pull request body, never in a commit |

The body follows `.github/pull_request_template.md`, whose closing `AEP` fold
`aep land` writes. `[[references/github]]` has the remote, the labels and
GitHub's traps.

---
use-when: "committing, branching, or preparing work to land"
---

# Rule — version control

**This file is yours.** Written at install on 2026-09-08, and rewritten on
2026-12-21 for AEP 5, which retired ticket branches and stacks only where the
human grants it. The settings it relies on (`tracker`, `gate`, `stack`, `base`)
are in `.aep/settings.md`.

## What an agent does, and what waits for Saud

`[[protocol]]` gives the human merge, push and publish. Here:

| An agent does | Waits for Saud |
| --- | --- |
| `git add`, `git commit`, local `git rebase`, the effort's branch and worktree through `aep open` | merging a pull request |
| pushing the effort's own branch and opening its draft pull request, through `aep land` | pushing `main`, force-pushing, pushing a tag, a release |
| reading remotes: `git fetch`, and the forge's read commands | changing the repository's settings, rulesets, or labels |

**Saud checks every change on the local preview before it merges**
(2026-12-21): before the pull request is marked ready, the agent starts
`pnpm dev` in the effort's worktree and gives Saud the address of each page the
change touches. Merging is not how a change is reviewed here.

*Why pushing the branch is allowed: the pull request is where CI runs the whole
integration check (the PDFs, Playwright, Lighthouse) that a local gate cannot
afford, and a draft changes nothing anyone else sees. The merge is what
publishes, because `main` deploys.*

## Commits

Conventional Commits — `type(scope): summary`. Adopted at install; there was
no history to detect a convention from. Pull requests are squash-merged, so the
pull request's title becomes the commit on `main`, and
`.github/workflows/pull-request-title.yml` lints it.

- One logical change per commit. A summary needing "and" describes two commits.
- Say what capability changed and why. **Never a file-by-file account** — the
  diff already lists the files.
- Never `--no-verify`; never bypass signing. A failing hook is a finding, not an
  obstacle.
- **Committing is part of finishing.** `[[skills/effort]]` commits as it goes;
  it does not wait to be asked.

## Branches

One branch per effort, named `<number>-<slug>` after its effort directory, made
with its worktree by `aep open`, from `main`. Branches made before 2026-12-21
keep the names they have, `tickets/…` ones included.

Stacking is off (`stack: false`): every pull request from #30 to #40 went
straight to `main`. An effort that must build on unmerged work says so with
`allow: [stack]` in its spec, on Saud's word.

## The remote

`origin` is `https://github.com/saud-alnasser/saud-alnasser.git`, renamed from
`portfolio` on 2026-09-09 (GitHub redirects the old name), public, default
branch `main`, which every push deploys to GitHub Pages. `[[references/github]]`
has the commands and the labels. `[[references/graphite]]` covers `gt`, which
Saud may still use by hand; an agent lands through `aep land`.

## Pull request descriptions

The body follows `.github/pull_request_template.md`, whose closing `AEP` fold
`aep land` writes. Never a commit-by-commit account.

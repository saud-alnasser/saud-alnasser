---
use-when: "reading or writing anything on the GitHub repository: issues, pull requests, labels, workflows, rulesets, or the Pages deployment"
version: gh 2.106.1
source: gh --help, and the repository's settings read with gh api on 2026-12-21
---

# Reference — GitHub

**This file is yours.** Seeded on 2026-09-08, corrected on 2026-09-09 when Saud
renamed the repository, and rewritten on 2026-12-21 for AEP 5 with
`tracker: github`. `origin` is
`https://github.com/saud-alnasser/saud-alnasser.git`, public, default branch
`main`. GitHub redirects the old name, `portfolio`, for git and for the API. The
repository carries the account's username, so GitHub shows its `README.md` on
the profile page and serves its Pages site as a project site under
`/saud-alnasser/`.

## Prerequisites

`gh auth status` reports the `saud-alnasser` account with the `repo` and
`workflow` scopes.

## How work reaches it

`aep land` pushes an effort's branch, opens its draft pull request with the body
from `.github/pull_request_template.md`, and rewrites the closing `AEP` fold;
`aep bodies` checks the fold on open pull requests. What an agent may do and
what waits for Saud is `[[rules/version-control]]`. Pull requests are
squash-merged, titled `type(scope): summary`.

```sh
gh pr list --state all --limit 50 --json number,title,state,headRefName,body
gh pr view <n> --json labels,title,isDraft,baseRefName,headRefName,statusCheckRollup
gh pr checks <n>
gh issue list --state all --limit 50
```

## Labels

The set is AEP's 37 labels (`status:`, `type:`, `size:`, `priority:`, `flag:`),
synced on 2026-12-21, plus a `🧭 area:` family for `.github/labeler.yml`.
Label names carry their emoji and are matched byte for byte: copy them from
`gh label list --limit 500`, never retype them, because a write naming a
missing label fails: `gh pr edit --add-label` refuses it, and the labeler
cannot create one.

One writer per family:

| Family | Written by |
| --- | --- |
| `status:`, `size:`, `type:` on pull requests, `flag: dependencies`, `flag: breaking changes`, `flag: release` | `.github/workflows/effort-status.yml`, from the pull request's state, diff, title and body |
| `🧭 area:` | `.github/workflows/labeler.yml`, from `.github/labeler.yml`'s paths |
| `type:` on issues, `priority:`, every other flag | people and agents; the issue forms set the first ones |

## Workflows

| Workflow | Runs on | Does |
| --- | --- | --- |
| `integration.yml` | every pull request commit, and every push to `main` | the `integration` job: AEP's records, the history scan, check, build, the PDFs, the dist checks, Playwright, Lighthouse, the content test |
| `pull-request-title.yml` | a pull request's title | the Conventional Commits lint, eleven types |
| `effort-status.yml` | every pull request event | the labels above |
| `labeler.yml` | pull request commits | the `area:` labels |
| `deploy.yml` | push to `main`, or by hand | builds, renders the PDFs, checks, deploys to Pages, checks the live site |

No workflow runs on `pull_request_target`: GitHub blocks it on public
repositories by default since 2026-12-02. Every workflow starts from
`permissions: {}` and grants per job.

## Rulesets

The ruleset `default` on `main`: no deletion, no force push, linear history,
pull requests only, squash merges only, no required approvals. Read it with:

```sh
gh api repos/saud-alnasser/saud-alnasser/rules/branches/main
```

## Pages

```sh
gh api repos/saud-alnasser/saud-alnasser/pages     # build_type is workflow
gh run list --workflow deploy.yml --limit 5         # the deploys, newest first
```

The site is served at `https://saud-alnasser.github.io/saud-alnasser/`, and the
base path lives in `astro.config.mjs`.

## Traps

- `blank_issues_enabled: false` in `.github/ISSUE_TEMPLATE/config.yml` affects
  the web form only. `gh issue create --body-file` is unaffected.
- An issue form drops a label that does not exist; the label job and the
  labeler fail on one. Create a label before naming it anywhere.
- `gh pr create` refuses when the head branch is not on the remote.

## Never run

`gh pr merge` without Saud's word. `gh repo delete`, `gh repo rename`,
`gh label delete`, and `gh issue delete` change or destroy shared data; the
rename also moves the profile README and the Pages address.

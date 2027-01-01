---
when: reading or writing anything on the GitHub repository: issues, pull requests, labels, workflows, rulesets, or the Pages deployment
checked: 2026-12-22
version: gh 2.106.1
source: gh --help, and the repository's settings read with gh api on 2026-12-22
---
# GitHub

`origin` is `https://github.com/saud-alnasser/saud-alnasser.git`, public,
default branch `main`; GitHub redirects the old name, `portfolio`, for git and
the API. The repository carries the account's username, so GitHub shows its
`README.md` on the profile page and serves Pages as a project site under
`/saud-alnasser/`. `gh auth status` reports the `saud-alnasser` account with
the `repo` and `workflow` scopes.

## How this repository runs it

A job's draft pull request is opened with the body from
`.github/pull_request_template.md`, titled `type(scope): summary`, once its
branch is pushed. The template's closing `AEP` fold was version 5's: leave it
out. Once the project's check passed, the pull request is marked ready and
GitHub's checks are read to the end. Pull requests are squash-merged. What an agent may do and what waits for Saud is
`[[rules/version-control]]`.

```sh
gh pr view <n> --json labels,title,isDraft,baseRefName,headRefName,statusCheckRollup
gh pr checks <n>
gh pr list --state all --limit 50 --json number,title,state,headRefName
gh api repos/saud-alnasser/saud-alnasser/rules/branches/main   # the ruleset
gh api repos/saud-alnasser/saud-alnasser/pages                 # build_type is workflow
gh run list --workflow deploy.yml --limit 5                    # the deploys, newest first
```

**Labels.** AEP's 37 labels (`status:`, `type:`, `size:`, `priority:`,
`flag:`), synced on 2026-12-21, plus a `🧭 area:` family. One writer per family:

| Family | Written by |
| --- | --- |
| `status:`, `size:`, `type:` on pull requests, `flag: dependencies`, `flag: breaking changes`, `flag: release` | `.github/workflows/effort-status.yml`, from the pull request's state, diff, title and body |
| `🧭 area:` | `.github/workflows/labeler.yml`, from `.github/labeler.yml`'s paths |
| `type:` on issues, `priority:`, every other flag | people and agents; the issue forms set the first ones |

**Workflows.** Each starts from `permissions: {}` and grants per job.

| Workflow | Runs on | Does |
| --- | --- | --- |
| `integration.yml` | every pull request commit, and every push to `main` | the `integration` job; its steps are in the file |
| `pull-request-title.yml` | a pull request's title | the Conventional Commits lint, eleven types |
| `effort-status.yml` | every pull request event | the labels above |
| `labeler.yml` | pull request commits | the `area:` labels |
| `deploy.yml` | push to `main`, or by hand | builds, renders the PDFs, checks, deploys to Pages, checks the live site |

**The ruleset** `default` on `main`: no deletion, no force push, linear history,
pull requests only, squash merges only, no required approvals.

## Traps

- Label names carry their emoji and are matched byte for byte: copy them from
  `gh label list --limit 500`, never retype them. A write naming a missing label
  fails (`gh pr edit --add-label` refuses it, and the labeler cannot create
  one), and an issue form drops it silently. Create a label before naming it.
- No workflow may run on `pull_request_target`: GitHub blocks it on public
  repositories by default since 2026-12-02.
- `blank_issues_enabled: false` in `.github/ISSUE_TEMPLATE/config.yml` affects
  the web form only; `gh issue create --body-file` is unaffected.
- `gh pr create` refuses when the head branch is not on the remote.
- Run `gh pr merge` without Saud's word only for what
  `[[rules/version-control]]` lets in by itself. `gh repo delete`,
  `gh repo rename`, `gh label delete` and `gh issue delete` change or destroy
  shared data; a rename also moves the profile README and the Pages address.

## Where the docs are

`gh help <command>`, and https://cli.github.com/manual/.

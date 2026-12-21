---
use-when: "running any git operation here — reading state, reviewing a diff, staging, or committing"
version: git 2.56.1.windows.2
source: git --help and this repository's history, verified 2026-12-21
---

# Reference — git

**This file is yours.** Reviewed at install on 2026-09-08, and rewritten on
2026-12-21 for AEP 5: `aep open` and `aep close` now make and remove an effort's
branch and worktree, so the commands for that left this file.
`~/.aep/references/windows.md` covers what git does differently on this
machine, such as a worktree that will not remove.

## Reading state

```sh
git status --porcelain=v1        # machine-readable; empty output means clean
git log --oneline -30            # the commit convention, read before writing one
git branch --show-current
```

## The diff under review

A review's subject is the **working tree**, not only what is committed.

```sh
git merge-base main HEAD         # compare against this, not the raw ref
git diff <merge-base>..HEAD      # committed
git diff                         # unstaged
git diff --staged                # staged
git ls-files --others --exclude-standard   # untracked
```

Comparing against the merge-base keeps commits that landed on `main` since the
effort started from being attributed to it.

## Staging and committing

```sh
git add -A                       # or name paths explicitly
git commit -F <message-file>     # a file, so the message survives shell quoting
```

Prefer `-F` over `-m` for anything multi-line: quoting differs between shells
and mangles the body silently.

## Traps

- **`git checkout -- <file>` drops uncommitted work.** It restores the committed
  version. To undo a temporary edit to a file with uncommitted changes, keep a
  copy and put it back.
- **History is scanned, not only the tree.** `pnpm scan:history` checks the
  patterns in `scripts/identifiers.mjs` over `git log -p --all`, so an
  identifier committed once fails it even after the file is fixed, and only a
  rewrite and a force-push clears it. See `[[contexts/repository]]`, "Traps".
- A branch a worktree holds refuses `git switch` and `git branch -f` from
  anywhere else, naming the holder. That is another effort's claim, never an
  error to route around.

## What is never run

Pushing `main`, force-pushing, or pushing a tag. `[[rules/version-control]]`
has the boundary.

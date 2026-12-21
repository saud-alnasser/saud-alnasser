---
use-when: "running any git operation here: reading state, reviewing a diff, staging, or committing"
version: git 2.56.1.windows.2
source: git --help and this repository's history, verified 2026-12-21
---

# git

`aep open` and `aep close` make and remove an effort's branch and worktree, so
those commands are not here. `~/.aep/references/windows.md` covers what git
does differently on this machine, such as a worktree that will not remove.

## How this repository runs it

```sh
git status --porcelain=v1        # machine-readable; empty output means clean
git log --oneline -30            # the commit convention, read before writing one
git merge-base main HEAD         # a review compares against this, not the raw ref
git diff <merge-base>..HEAD      # committed; add git diff, git diff --staged, and
git ls-files --others --exclude-standard   # the untracked files: a review reads the working tree
git commit -F <message-file>     # a file, so a multi-line message survives shell quoting
```

Comparing against the merge-base keeps commits that landed on `main` since the
effort started from being attributed to it.

## Traps

- **`git checkout -- <file>` drops uncommitted work.** It restores the committed
  version. To undo a temporary edit to a file with uncommitted changes, keep a
  copy and put it back.
- **History is scanned, not only the tree.** `pnpm scan:history` checks the
  patterns in `scripts/identifiers.mjs` over `git log -p --all`, so an
  identifier committed once fails it even after the file is fixed, and only a
  rewrite and a force-push clears it. See `[[contexts/repository]]`.
- **A branch a worktree holds** refuses `git switch` and `git branch -f` from
  anywhere else, naming the holder. That is another effort's claim, never an
  error to route around.
- `-m` mangles a multi-line body silently in some shells; `-F` does not.
- Pushing `main`, force-pushing and pushing a tag are Saud's:
  `[[rules/version-control]]`.

## Where the docs are

`git help <command>`, which opens the HTML pages shipped with Git for Windows.

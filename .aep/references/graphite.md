---
use-when: "Saud asks for Graphite, or a branch must be stacked on unmerged work under allow: [stack]"
version: gt 1.8.6
source: gt --help, and this repository's use from 2026-09-08 to 2026-12-21
tool: "@withgraphite/graphite-cli"
---

# Graphite

Stacking is off here (`stack: false`), and agents land through `aep land`.
`gt init` ran on 2026-09-08 with `main` as trunk, and Saud still makes some
branches by hand with `gt` (`graphite/...`, such as the one behind #40).

## How this repository runs it

```sh
gt log short                     # the stack as it stands
gt create -m "<message>"         # branch + commit, stacked on the current branch
gt modify                        # amend the current branch, then restack descendants
gt restack                       # after any history rewrite
gt submit --stack                # publishes: Saud's call, never an agent's
```

## Traps

- **Never `git commit --amend` on a stacked branch.** A bare amend leaves every
  descendant pointing at a commit that no longer exists; `gt modify` amends and
  restacks together.
- A restack conflict can silently drop the work of a branch in the middle of the
  stack. After resolving, check that each branch still contains what it was
  supposed to.
- `gt submit` publishes, and writes no `AEP` fold. An effort's pull request
  goes through `aep land`.

## Where the docs are

`gt --help`, `gt <command> --help`, and https://graphite.dev/docs.

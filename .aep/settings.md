---
# What this project settled, read by aep.mjs. ~/.aep/settings.md comes before
# this file and .aep/settings.local.md after it, the later one winning; what
# only the team may set says so. aep settings shows what is in force.

# The team's: none, github, or gitlab. none: no issue, pull request, label, or forge call.
tracker: github
# The team's: run in every new worktree before work starts.
setup: pnpm install --frozen-lockfile
# The team's: what a finished change has to pass before it closes or lands, read
# from main. The history scan stands first: what it finds cannot be fixed by a
# later commit. The PDFs, Playwright and Lighthouse are left to CI.
gate: pnpm scan:history && pnpm check && pnpm build
# The team's: true where changes are stacked: a new effort branches from the
# current branch, where the effort's spec or vision grants allow: [stack].
stack: false
# The team's: the branch merges land on. The guard asks before any push to it.
base: main
# The team's, on Windows: warn, or required, which refuses to make a worktree
# while Windows long paths are off. AEP never maps a drive letter instead.
long-paths: warn

# Nothing here builds outside the checkout, so there is no outside: entry. The
# rest fits a machine or a person and is on its default: cap, model,
# runtime-setup, disk-floor, disk-warn, builder-worktrees, trim-after, output-warn,
# pages.
---

# Settings

What the team shares: values above, and one-line preferences here, each with its
date. Longer rules go in `rules/`. Your own for this project go in
`settings.local.md`, beside this file and never committed.

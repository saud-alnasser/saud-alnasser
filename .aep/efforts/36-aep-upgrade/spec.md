---
status: accepted
title: AEP upgrade to 5.7.1
effort: medium
merge: human
bypass: never
allow: []
reviewed: 8121319606def9937265744d281f94097bb5aaed
rounds: 1
---

# Outcome
The repository runs AEP 5.7.1: `/aep:effort`, `/aep:catchup` and the rest of
the current skills work here, and nothing the repository owns (its rule,
context, references and effort history) is lost on the way. Its GitHub side
matches what AEP 5 expects of a static site: workflows on least privilege and
off `pull_request_target`, AEP's label job and an area labeler, AEP's label
set, the pull request template with the AEP fold, issue forms, CODEOWNERS, and
Claude Code guardrails.

# Context
The repository was installed on AEP 3.5.0. The human ran `/aep:manage all`
after `/aep:effort` refused to run on the older layout, then asked on
2026-12-21 for everything in the project upgraded, `/aep:ci`, `/aep:repo` and
`/aep:labels` included, the contexts updated, and a pull request opened.
The global `~/.aep/` was already updated, so nothing there changes. A 3.x layout upgrades
to 4.15.0 first (that release's `/aep:update`), then to 5.7.1.

# Constraints
- No change to the site's source, content or build.
- Repository-owned files change only where the human approves the change.
- The `integration` job keeps its name: the ruleset may require it.

# Checks
- [ ] `.aep/protocol.md` declares 5.7.1 and `.aep/skills/effort.md` exists.
- [ ] `node .aep/scripts/aep.mjs check` passes.
- [ ] `node .aep/scripts/aep.mjs upgrade` lists nothing the human approved.
- [ ] `pnpm build` still passes.
- [ ] Every workflow, issue form and the labeler config parse as YAML, and no
      workflow runs on `pull_request_target`.
- [ ] Every label a workflow, form or the labeler names exists on the repository.
- [ ] The `integration` check passes on the pull request.

# Out of scope
The site itself. Repository settings and the ruleset: proposed in the pull
request, applied once the workflows have run on `main`.

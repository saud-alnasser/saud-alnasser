---
status: implemented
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
After the pull request opened, Saud asked for every file under `.aep/` to read
as if the repository had started on 5.7.1 and used it from the first effort.

# Constraints
- No change to the site's source, content or build.
- Repository-owned files change only where the human approves the change.
- The `integration` job keeps its name: the ruleset may require it.

# Checks
- [x] `.aep/protocol.md` declares 5.7.1 and `.aep/skills/effort.md` exists: `grep version .aep/protocol.md` read 5.7.1, the file is there
- [x] `node .aep/scripts/aep.mjs check` passes: 93 artifacts, 0 failures, 0 warnings, after the past efforts were converted
- [x] `node .aep/scripts/aep.mjs upgrade` lists nothing the human approved: "nothing is left from an older release"; it names integration.yml and bug_report.yml as differing from the kit, on purpose
- [x] `pnpm build` still passes: `aep gate 36-aep-upgrade` ran `pnpm check && pnpm build`, passed in 14 s
- [x] Every workflow, issue form and the labeler config parse as YAML, and no
      workflow runs on `pull_request_target`: 10 files parsed with `yaml`, `grep pull_request_target:` found none
- [x] Every label a workflow, form or the labeler names exists on the repository: 36 names checked against `gh label list`, 0 missing
- [x] The `integration` check passes on the pull request: all 4 checks on #41 passed on d75f208, integration included

# Out of scope
The site itself, and the redesign Saud plans for it, which comes later as its
own effort. Repository settings and the ruleset: proposed in the pull
request, applied once the workflows have run on `main`.

# Decisions
- Two hops, 4.15.0 then 5.7.1: a 3.x layout cannot take 5's installer directly.
- `stack: false`: every pull request since the twenty-second went straight to `main`.
- `CLAUDE.md` removed: 5's installer had reduced it to a line that loads `AGENTS.md`, which Claude Code reads without it.
- `.github/labels.yml` removed: nothing read it, and the label job holds the size thresholds.
- The effort keeps the number 36, though a merged pull request shares it: AEP forbids renaming an effort by hand.
- `scripts/identifiers.mjs` now skips hex hashes of 32 characters or more: the comment above its patterns already said a hash is not an identifier, but a hex hash slipped past the digit-only bounds, and a SHA-256 in AEP's `contract.mjs` failed the history scan; left alone, every scan on `main` would fail after the merge.
- Review round 1 (1 important, 5 nits): the important one is the hash above. The gate now runs `pnpm scan:history` first, so the hash would have failed locally. The label sentence in `references/github.md` now says a missing label fails. The gate and the integration steps are quoted in one place each. The tone rule names the profile README as its exception. The package and build config files fall under `area: ci`. Two races in AEP's own label job and the labeler are AEP's to fix upstream.
- Every past effort is now a 5.7.1 effort: one `spec.md` in the current template, plus `evidence/` where it had any. Each plan and ticket was folded into its spec (criteria into checks, choices and reversals into dated decisions) and then deleted; git history keeps the originals. The rule on past efforts says a landed effort is history, and this goes past it on Saud's explicit request.
- The rules, the repository context and the three references were rewritten to the 5.7.1 templates, and the write style (no em dashes, no curly quotes) now holds in every file the repository owns under `.aep/`.
- `.aep/product.md` confirmed by Saud on 2026-12-21: "it's my portfolio". Its opening now names the product as Saud's portfolio; the rest of the draft stands. Saud set the style direction the same day (elegant, simple, minimalist, smart), recorded under Look and feel; the redesign itself is a later effort.

# Needs you
- After the merge, say whether the ruleset should require the `integration` check.
- Install the Renovate GitHub App, or `.github/renovate.json` does nothing.

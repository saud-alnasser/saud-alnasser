---
status: accepted
title: AEP upgrade to 5.7.1
effort: medium
merge: human
bypass: never
allow: []
---

# Outcome
The repository runs AEP 5.7.1: `/aep:effort`, `/aep:catchup` and the rest of
the current skills work here, and nothing the repository owns (its rule,
context, references and effort history) is lost on the way.

# Context
The repository was installed on AEP 3.5.0. The human ran `/aep:manage all`
after `/aep:effort` refused to run on the older layout. A 3.x layout upgrades
to 4.15.0 first (that release's `/aep:update`), then to 5.7.1.

# Constraints
- No change to the site's source, content or build.
- Repository-owned files change only where the human approves the change.

# Checks
- [ ] `.aep/protocol.md` declares 5.7.1 and `.aep/skills/effort.md` exists.
- [ ] `node .aep/scripts/aep.mjs check` passes.
- [ ] `node .aep/scripts/aep.mjs upgrade` lists nothing the human approved.
- [ ] `pnpm build` still passes.

# Out of scope
The site itself.

# Rules of this project

- **Merging stays with Saud,** also where the risk is low. One kind goes in without asking, since 2027-01-01: a change that touches only files under `.aep/` and passed the check. The site is built from none of them, so publishing it again shows nothing new. `.aep/rules/version-control.md` says when such a change waits all the same. What else was allowed for one change, or for one kind of change, holds for that alone. So do pushing `main`, force-pushing, pushing tags, releasing, publishing, and changing the repository's settings, rulesets or labels.
- **Saud checks each change on the local preview before it merges.** Start `pnpm dev` in the job's work folder and give the address of each page the change touches.
- **Never a national, student or phone number** in any file, commit or pull request. The history is public and scanned. Describe a number in words, never quote it.

## principles

The pillars, the core rules and the non-goals in `.aep/product.md` are this project's principles. That page is Saud's: an agent proposes a change to it in its report and never edits it.

Open the page whose moment has come:

- `.aep/rules/past-efforts.md`: a job reverses a decision an earlier effort recorded in its spec
- `.aep/rules/version-control.md`: committing, branching, starting a job, or preparing work to merge

The work done under version 5 stands in `.aep/efforts/`, as the record of what was decided and why. The rest of version 5 is only kept for the way back: `protocol-5.md`, `settings.md`, `index.md`, `skills/`, `agents/`, `templates/`, `scripts/`, `contexts/` and `references/`. The notes in `.aep/notes/` took the place of the last two: change the notes, never those.

This project is on version 6 on purpose. Where version 5's plugin is on, it calls this folder an older or broken install when a chat starts: that is wrong here. Don't offer its repair, and don't use its `/aep:` commands.

---
use-when: "an effort reverses a decision an earlier effort recorded in its spec"
---

# Rule — writing in an earlier effort's spec

**This file is yours.** Carried over on 2026-12-21 from the section Saud added
to AEP 3's execution policy on 2026-09-11; AEP 5 retired that policy, and this
is the part of it that was this repository's own. A landed effort's files are
history, and an effort writes only in its own.

## The one write that is not a violation

**An effort that reverses an earlier effort's decision may annotate that
effort's `spec.md` to say so, and nothing else of it.** The annotation is
additive: it carries the date, it links to the effort doing the reversing, and
it leaves every word already there standing.

*Why this is carved out rather than left to the general rule: a landed spec is
the record of what was decided and why, and the whole value of keeping it is
that a later reader can trust it. An effort that reverses one and writes only
in its own spec leaves the earlier one asserting something untrue to everybody
who reads it first, which is a worse outcome than the write. The alternative
considered was a pointer file beside the spec, and it was rejected for the
reason every second home is: the reader who lands on the spec does not see it.*

**This does not license editing what the earlier effort decided.** Rewriting its
requirements, removing its reasoning, or restating its history is the thing the
general rule exists to prevent, and it stays prevented. The test is whether the
earlier spec still says everything it said before.

**The visible cost**: the effort's diff touches two efforts' files, and its pull
request should say why.

**Added on 2026-09-11**, by Saud, after
[[efforts/13-one-page-resume-and-clean-generation/spec]] reversed the resume's
page budget and its own requirement 8 asked for exactly this write. Two review
rounds named the conflict, and it was put to him rather than settled by the run.

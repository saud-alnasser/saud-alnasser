---
use-when: "an effort reverses a decision an earlier effort recorded in its spec"
---

# Writing in an earlier effort's spec

An effort that reverses an earlier effort's decision may annotate that
effort's `spec.md` to say so, and nothing else of it. The annotation is
additive: it carries the date, it links to the effort doing the reversing, and
it leaves every word already there standing. Every other file of a landed
effort is history, and an effort writes only in its own.

*Why this is carved out rather than left to the general rule: a landed spec is
the record of what was decided and why, and the whole value of keeping it is
that a later reader can trust it. An effort that reverses one and writes only
in its own spec leaves the earlier one asserting something untrue to everybody
who reads it first, which is a worse outcome than the write. The alternative
considered was a pointer file beside the spec, and it was rejected for the
reason every second home is: the reader who lands on the spec does not see it.*

This does not license editing what the earlier effort decided. Rewriting its
requirements, removing its reasoning, or restating its history is the thing the
general rule exists to prevent, and it stays prevented.

The visible cost: the effort's diff touches two efforts' files, and its pull
request says why.

Saud added this on 2026-09-11, after
[[efforts/13-one-page-resume-and-clean-generation/spec]] reversed the resume's
page budget and one of its own checks asked for exactly this write. Two review
rounds named the conflict, and it was put to Saud rather than settled by the
run.

## How to tell it is followed

The earlier spec still says everything it said before: its diff in the
reversing effort's pull request only adds lines, and those lines are dated and
link to the reversing effort.

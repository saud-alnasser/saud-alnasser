---
use-when: "a job reverses a decision an earlier effort recorded in its spec"
---

# Writing in an earlier effort's spec

The records of the work done under version 5 are in `.aep/efforts/`. A job that
reverses a decision of one may add a note to that
effort's `spec.md` saying so, and change nothing else of it. The note carries
the date and a link to the job doing the reversing, and every word already
there stays. Where the decision stands in a note, that page is corrected too.

*Why: a finished spec is the record of what was decided and why. Left alone, it
would tell its next reader something untrue; rewritten, it could not be trusted.
A pointer file beside it was refused, because the reader who lands on the spec
does not see it.*

Saud added this on 2026-09-11, after an effort's own check asked for exactly
this write. The visible cost is that the diff touches an old record too, and
the pull request says why.

## How to tell it is followed

The earlier spec's diff only adds lines, dated and linked to the reversing
job.

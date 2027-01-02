# AEP 6.3.3 brings the merge rule

## goal

- serves: none
- release: i10

AEP 6.3.3 works out by itself which merges wait for Saud. The project's own copy
of that rule goes, and what only this project says stays.

## limits

- Nothing outside `.aep/`.
- Nothing may go in without Saud's yes that waited for it before.

## proof

- `merge.mjs` on a branch that touches only `.aep/`: low goes in, medium and high
  ask. With any other file changed, low asks too.
- The project's check passes.

## decisions

- 2027-01-02: the sentence that a change to the rules about what waits for Saud
  waits stays here, because AEP's rule doesn't say it: it would let such a change
  in at low risk, as it touches only `.aep/`.
- 2027-01-02: a low-risk change outside `.aep/` that leaves the site alone, such as
  a test, asks again. That is AEP's rule, and stricter than the copy was.

## done

- On this branch `merge.mjs` says: low goes in, medium and high ask. With a test file
  changed beside it, low asks too.
- This change itself waits for Saud: it changes the rules about what waits.

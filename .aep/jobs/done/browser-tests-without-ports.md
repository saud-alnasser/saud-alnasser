# Browser tests that open no network ports

## goal

The full browser tests pass while other projects' tests run on the same PC, so a
change is not held up by failures that have nothing to do with it.

## limits

- The same tests, none skipped or weakened, and the site itself unchanged.
- No change to Windows' settings, and no other project's programs stopped.
- The merge waits for Saud.

## proof

- The cause, from Windows' own log and a count of the ports one run holds.
- The full tests pass, and the browser opens no connection while they run.
- Two runs side by side both pass.
- Planted faults still fail the tests.

What came out on 2026-12-30: Windows' System log has events 4227 and 4231, and
one run left 5,036 closed connections holding a port. With the change all 1,106
tests pass, and the light and dark halves pass side by side (553 each) with no
connection added. A stylesheet, an old address and a link's base path were each
broken, and a build left out: every one failed the tests. A server put on the
site's address heard nothing, not even from a download. Not tried: a run while
Windows has no port left, which would disturb every program on the PC.

## decisions

- 2026-12-30: answer the browser from `dist/` inside Playwright and start no
  server. Another port would not help, since what ran out is the shared range
  every outgoing connection takes one from. Closing connections so that they
  leave no port behind would hold fewer, but still fail once others have taken
  them all.
- 2026-12-30: built on a branch in the main folder, not in a work folder: the
  guard of AEP 5's plugin still refuses to make one here.

## done

- `tests/test.ts`, `tests/origin.ts`, `tests/built.ts`, and `answer()` in
  `scripts/serve-dist.mjs`, which the server and the tests share.

## next

- Nothing. Saud gave the yes to merge on 2027-01-01.

---
status: implemented
title: Download form behind a private address
builds-on: [7-document-downloads-and-contact-details]
effort: medium
review: the first converge round found four files still saying the control presents the form, all corrected
merge: human
bypass: never
allow: []
---

# Outcome
A reader who clicks the download icon gets the published PDF at once, the way
the icon says. The form still exists, still stores and sends nothing, and opens
only at an address Saud keeps: the document page with `#me` on the end. Every
guarantee of the earlier efforts still holds, and the checks that run over a
form-produced document reach it through that same address.

# Context
[[efforts/7-document-downloads-and-contact-details/spec]] took every contact
detail off the site and put a form in front of both download controls, so a
document carrying an email and a phone number is produced in the browser
rather than published. It shipped with the form on every reader's path:

- Only Saud can fill it in. A recruiter on `/en/cv/` has no email or phone of
  Saud's to type, because the site publishes neither.
- For everyone else it stands between them and the PDF. The layout's click
  handler cancelled the download and opened the dialog, so one click became
  three and a decision.
- It is a one-click impersonation surface, as effort 7 named in its own risks:
  anyone can produce a document that looks like Saud's CV carrying someone
  else's phone and email.

Saud weighed the options on 2026-09-11 and chose a fragment marker.

# Constraints
- Everything the earlier efforts constrain still binds: free static hosting,
  one content source, two languages with one set of facts, two themes,
  parser-safe documents, no tracking, no external request, progressive script,
  stacked changes through Graphite.
- The gate is not a privacy mechanism. Privacy comes from absence: Saud's email
  and phone are in no published file, commit or build output. The fragment
  keeps the form out of a visitor's way and protects nothing.
- The gate is readable by anyone: the markup and script ship to every reader and
  the token is in a public repository.
- A check may not be satisfied by arranging that it cannot run. The filled
  document's extraction check keeps running over a document produced the way
  a reader produces one.
- The template, the type size and what the form collects do not change: two
  optional fields, the same two slots, the template at the size
  [[efforts/5-sections-and-resume/spec]] fixed.

# Checks
- [x] On `/en/cv/`, `/ar/cv/`, `/en/resume/` and `/ar/resume/` with script, a click on `[data-document-download]` downloads that page's PDF and `[data-document-dialog]` never gains `open`: a plain-address case per locale and variant in `tests/document-form.spec.ts` waits on the download
- [x] At the `#me` address a click opens the dialog; an email and a phone fill the contact line in order at effort 7's position, one value fills one, in both themes and directions and by keyboard alone: the cases effort 7 left, moved to the marked address, and the keyboard case in `tests/resume.spec.ts`
- [x] Opened at the marked address, the control still opens the dialog after the skip link moves the fragment to `#content` and after the fragment changes to any other in-page target: a skip-link case drives `location.hash` the way a reader does
- [x] After a visit to the marked address, a fresh visit to the plain address opens no dialog, and nothing survives: no cookie, `localStorage` or `sessionStorage` entry beyond the theme key: a case reads all three in the page
- [x] With JavaScript disabled all four pages render in full and the control is the plain link to the published PDF at both addresses, neither PDF carrying a contact detail: the no-script case, run at both addresses
- [x] `scripts/render-pdf.mjs` produces the filled document by navigating to the marked address and driving the same controls, the extraction check still finds the name and every entry's lines in reading order and fails on a missing one, and no test-only escape hatch exists: `renderFilled()` navigates to `#me` and passes its `form-did-not-fill` check
- [x] The token is written once, in `scripts/form-marker.mjs`, on the model of `scripts/placeholder.mjs`: both the render step and the tests import it
- [x] A test fails if the gate is removed, and a different one fails if the gate never opens: the plain-address and marked-address cases sit side by side in `tests/document-form.spec.ts`
- [x] Effort 7's spec carries a line at its requirement on presenting the form naming this effort, its status and other text unchanged: the "Superseded by" line is there
- [x] `docs/development.md` names the marked address where it describes the form and says the render step navigates there: the paragraph says so
- [x] No file still says the control presents the form: `src/content/README.md`, the comment above `form:` in `src/lib/i18n.ts`, the home page comment above `actions`, and the clause in `cv.astro` and `resume.astro` were corrected, comments and prose only
- [x] No new string enters `src/lib/i18n.ts` and the gap report does not grow: `pnpm build` reported `[localized] 0 gaps`
- [x] `pnpm check`, `pnpm build`, `pnpm test`, `pnpm check:dist`, `pnpm test:content` and the integration gate pass with the Lighthouse, contrast, reduced-motion, keyboard and no-script checks intact: all passed before the merge (#12)

# Out of scope
- Real authentication: no password, token check, private deployment or
  serverless function. There is nothing on GitHub Pages to authenticate against.
- Remembering the marker on a device: put to Saud on 2026-09-11 and declined. A
  stored flag keeps showing the form to whoever uses that machine next.
- Opening the form by a modifier key or from a second page, both weighed on
  2026-09-11. Alt-click leaves nothing to bookmark and has no phone equivalent;
  a second route costs four pages and exclusions and is no more private.
- Prefilling the form from the content source. The phone stays uncommitted, as
  effort 7 fixed; the browser's autocomplete is the closest thing.
- Hiding the form from the page source: not achievable on a static site.
- What the form collects, what the document carries, or where the contact line
  sits. The published PDFs, the JSON Resume documents and the README.
- Any means of reaching Saud from the site, and new content.

# Decisions
- A fragment, not a query parameter: a fragment is never sent in the request,
  never appears in a referrer, and never becomes a second indexable address.
- The token is `me`, not `contact`: the home page already has `id="contact"` on
  its contact heading, and one word for a heading and a behaviour would collide.
- A one-way latch: the marker is read when the script binds, and a `hashchange`
  can only turn it on. The skip link is the first focusable element and points
  at `#content`, so a gate read at click time would silently fail for the
  keyboard reader the form is for. Reading once at bind time lost because
  typing `#me` onto an open page would need a reload.
- The comparison is lowercased, so `#ME` works too.
- The guard sits in the click handler, after the control lookup and before
  `preventDefault()`, not in the early return of `documents()`: the handlers
  must be bound for the latch to fire later.
- The token lives in `scripts/form-marker.mjs`; the inline script cannot import
  it, so the gated test cases hold the two copies together by behaviour.
- The marker never goes into the shared test setup or the plain `url` constant:
  that would leave a visitor's click tested nowhere while the suite stayed green.
- The drivers moved to the marked address before the gate arrived, so every
  step landed green; first planned as one step, reordered when the work was cut.
- Effort 7's spec keeps its text as the record of what it built and gains one
  pointing line.
- Storing nothing costs a bookmark: Saud keeps `/en/cv/#me`, `/ar/cv/#me`,
  `/en/resume/#me` and `/ar/resume/#me`, or types the fragment. A print header,
  where switched on, shows `#me` in the address; accepted as cosmetic.

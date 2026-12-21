---
status: implemented
title: LinkedIn address as the QR code
builds-on: [13-one-page-resume-and-clean-generation, 23-degree-certificate-and-linkedin-profile]
effort: medium
review: one round on 2026-09-22; the profile-address requirement clarified, the mark drawing and the Arabic guard fixed
merge: human
bypass: never
allow: []
---

# Outcome
The header of each document, in both languages, carries one QR code that
decodes to the LinkedIn address in `src/content/profile.yaml`, with the
LinkedIn mark at its centre. The contact line writes no profile address out, so
the code is the one profile on paper. Every guarantee the code came with still
holds: built from the content at build time, the link on screen, named for
assistive technology, decoded back out of the rendered PDF, dark on a light
plate in both themes, no larger than the name block, above the module floor a
phone camera needs. The JSON Resume documents, the home page and the README
still carry both profiles.

# Context
The header's QR code encoded the GitHub address with the GitHub mark, chosen on
2026-09-11 in [[efforts/13-one-page-resume-and-clean-generation/spec]] when
GitHub was the only profile. The LinkedIn address arrived on 2026-09-22 through
[[efforts/23-degree-certificate-and-linkedin-profile/spec]] as text on the
contact line, and that effort kept the code GitHub's.

Saud asked on 2026-09-22 for the reverse: LinkedIn off the contact line and
onto the code, with its mark. Asked the same day where the GitHub address goes,
with "write it out as text" put first because it loses no fact, Saud chose the
other: it leaves both documents. On paper a reader gets one profile, the one a
recruiter opens; the rest stays in the machine-readable documents.

Three places each decided which profile is the code (the component, the dist
check and the browser test), and the prose in comments, `docs/development.md`
and the repository context said it was GitHub's.

# Constraints
- The code is a pure function of the content source: no committed SVG, no
  external service, nothing drawn by script.
- One graphic: `documentHazards` refuses any other `<svg>`, `<img>` or
  `<table>` in the document and a second code. The mark goes inside the same SVG.
- Dark on a light plate in both themes, the plate drawn inside the SVG.
- The box does not grow. The LinkedIn address is eight characters longer, which
  takes the symbol from 33 to 37 modules and the module from about 0.52 mm to
  0.47 mm, measured on 2026-09-22; the 0.4 mm floor stays.
- No profile is written out on either document; the contact line carries
  nationality, location and the two slots the form fills.
- The profiles' order is not a signal: GitHub stays first for the home page and
  the README, and the code is found by its network.
- The 10 pt type floor and the resume's one page do not move.
- Everything the earlier efforts constrain still binds.

# Checks
- [x] On all four document pages one `[data-qr-code]` names the LinkedIn address for assistive technology, its header link has that `href`, and the mark is the `linkedin` body from `src/lib/icons.ts`; `pnpm check:dist` prints one `qr code:` line per PDF: each decodes to the LinkedIn address, 37 modules at 0.47 mm
- [x] `[data-cv-contact]` on all four pages and `pdftotext` over the four PDFs and the filled copies carry no `linkedin.com`, no `github.com` and no address from the profiles list, read from the content rather than a literal, while a project's repository link that continues the GitHub address as a path does not count: the browser case and `documentPdfs` refuse each; `cv.en.pdf` shows only the ten project links
- [x] The component, `scripts/check-dist.mjs` and `tests/resume.spec.ts` reach the coded profile through one function, `codedProfile` in `src/lib/networks.ts`; a unit case gets the same entry for `linkedin`, `LinkedIn` and ` LINKEDIN `, and nothing without one: `pnpm test` went from 642 to 644 cases, both passing
- [x] The dist check fails naming the file when a code decodes to the wrong address, when none is found, and when the module is under the floor: tried once each and put back (wrong slug, component suppressed, box shrunk to 0.18 mm modules)
- [x] With the LinkedIn address changed to a sibling slug, rebuilt and re-rendered with no other edit, all four codes decode to the new address: they did, at 41 modules and 0.43 mm; put back
- [x] No comment in `QrCode.astro`, `CvDocument.astro`, `src/lib/icons.ts` or `Icon.astro` says the code carries the GitHub address or draws its mark: every `grep -n -i github` line read; only history lines and the licence remain
- [x] The comment over `profiles` in `profile.yaml`, `docs/development.md` and the repository context say the code is LinkedIn's and no profile is written out: each reads so
- [x] The two earlier specs are marked, the GitHub-code requirement of effort 13 and the LinkedIn exclusion of effort 23, each with one dated line pointing here and every earlier word standing: `validate.mjs` resolved both links
- [x] `pnpm render:pdf` reports both resumes and their filled copies at one page on A4 and Letter with at least 10 mm free at Letter, the numbers in the commit: English 54.8 mm at A4 and 36.8 mm at Letter, Arabic 54.3 mm and 36.3 mm, filled copies the same
- [x] Both `resume.json` carry GitHub then LinkedIn in `basics.profiles`, `tests/home.spec.ts` passes unchanged, and `pnpm readme --check` exits 0 with `README.md` unchanged: all three held
- [x] `pnpm build` prints `[localized] 0 gaps`, and `pnpm build`, `pnpm check`, `pnpm render:pdf`, `pnpm check:dist`, `pnpm test`, `pnpm test:content` and `pnpm scan:history` exit 0: `check` 0 errors, `test` 644 passed, `scan:history` no match

# Out of scope
- Two codes, or a code for GitHub as well: the header has room for one.
- A text line for GitHub or any profile on the documents: put to Saud on
  2026-09-22 and declined. Restoring it is one line in the component.
- The home page, the README and the JSON Resume documents.
- The LinkedIn slug itself, which is Saud's to set on LinkedIn.
- The size of the code. Growing it is the lever if a phone will not read
  0.47 mm off paper, and that is a measurement Saud makes.
- `docs/linkedin.md`, untracked at the time and read by no build step.

# Decisions
- The GitHub address leaves both documents, by Saud's decision on 2026-09-22.
  This retires the rule that a profile which is not the code is written out:
  the drop is decided, and the fact survives at `basics.profiles[].url`.
- Clarified at review on 2026-09-22: a project's repository link on the CV is
  the project's address, not the profile's, and stays; a check reads a profile
  address as written out only where nothing continues it as a path.
- One function decides the coded profile, so three readers cannot disagree on
  a spelling of the network's name.
- The two earlier specs are annotated where a reader lands, not only recorded
  here, so neither is believed on its own.
- Corrected at review on 2026-09-22: the QR component draws a fill body and
  refuses a stroke one at build time instead of painting a body by its kind;
  the centre group is marked `data-icon`, not `data-qr-mark`; and the
  profile-address guard covers all eight PDFs and strips the bidi control
  characters the Arabic PDFs extract with, which had let its Arabic half fail.
- Two stale comments beyond the list were fixed on landing: the hazards comment
  in the dist check, and a project-row comment pointing at a contact-line link
  that never existed.

# Needs you
- Scan a printed code with a phone. The module is a tenth smaller than
  before, the dist check's floor does not catch a code a camera reads badly,
  and the earlier effort's phone scan was never recorded.

---
status: implemented
title: Degree certificate and LinkedIn profile
effort: medium
review: the review round found the degree preview drew no QR code; fixed
merge: human
bypass: never
allow: []
---

# Outcome
The university card on the education page offers the degree certificate the way a course card offers its certificate: the same dialog, the same preview, the same link to the PDF. The PDF the site publishes carries neither the student number nor the national ID number, and keeps the QR code the university verifies it by. The LinkedIn address is authored once in the profile and reaches every output that lists profiles: the home page, both documents, both JSON Resume files, and the README, where a generated line sits directly above the Portfolio line.

# Context
Saud asked for both on 2026-09-22.

- **The degree is complete and nothing shows it.** The university entry is dated 2023-09 to 2026-09 and prints as a card with its courses folded. Every course card opens its certificate in the page's dialog; the university card opened nothing, because the education contract had no `document` field. The certificate in Saud's Drive is one landscape page with a text layer: the degree, the field, the grade, the council date, a verification QR code, and, on a line of its own in both languages, the student number and the national ID number. `src/content/README.md` says no file in this repository carries either identifier, and `scripts/identifiers.mjs`, the dist check and the history scan enforce it, so the file could not be added as it was.
- **The LinkedIn profile was nowhere.** `profile.yaml` listed GitHub alone, and every output that lists profiles reads that list. Saud gave a generated LinkedIn address first and the custom one, `https://www.linkedin.com/in/saudalnasser`, a moment later as "the link for the account", so the custom one is what the profile carries. Saud wanted it on the site and in the README directly above the Portfolio line.

# Constraints
- **Never an identifier in any file.** The document is redacted once, before it is added, by removing the numbers from the content stream rather than painting over them, so the text layer and the pixels agree. The committed PDF is the published PDF; the redaction is not a build step.
- **One dialog, one mechanism.** The card's control reuses the `[data-document]` attributes and the click handler in `Base.astro`; no second handler.
- **No interactive content inside a link.** The university card holds a `<details>` fold, so the control is a link inside the card, not the card.
- **The email stays unpublished.** A new profile changes nothing about the address the site never renders.
- **Length on the resume is paid out of headroom, never out of type size.** `scripts/render-pdf.mjs` fails with that sentence.
- **The README block is generated.** `scripts/readme-profile.mjs` writes the line from the profile; nothing about Saud is written by hand in the README.
- **GitHub stays the first profile.** The QR code on the documents, the home page test and the JSON check read the first entry as GitHub.

# Checks
- [x] The education contract accepts an optional `document` (`files/<name>.pdf` under `src/content/education/`), and the build refuses an entry whose PDF or preview is missing, naming the file: a temporary entry naming `files/missing.pdf` failed `pnpm build` with `document: files/missing.pdf does not exist under src/content/education/` and the same for the `.webp`; removed, the build passed
- [x] On `/en/education/` and `/ar/education/` the university card is an `<article>` holding one `[data-document]` link to the PDF under `_astro/`, with `data-preview`, `data-preview-width`, `data-preview-height` and `data-caption` set and the text `strings[locale].certificate.open`: read in `dist/en/education/index.html`; the new case in `tests/education.spec.ts` passed in both languages and both palettes
- [x] The link opens `[data-certificate-dialog]` with that preview, caption and PDF link; Escape closes it and focus returns to the link; the courses fold still opens and lists every course; without JavaScript the control is the link to the PDF: the dialog case passed four times (two languages, two palettes) and the no-script case passed
- [x] `tests/certificates.spec.ts` still counts only the two grids' cards: `pnpm test tests/education.spec.ts tests/certificates.spec.ts` printed 98 passed, the certificate cases unchanged
- [x] The published degree PDF carries neither identifier, in its text or in its bytes, and keeps everything else: `pdftotext -enc UTF-8` piped to `grep -c` printed 0, `grep -c` over the file printed 0, a 150 dpi render shows the "Student No:" and "ID No:" labels empty on both language sides
- [x] The QR code survives in the PDF and in the preview the site serves: `jsqr` over the render and over the re-rendered preview decoded the university's verification address
- [x] `pnpm check:dist` and `pnpm scan:history` pass with the document committed: `identifiers: no pattern matches in 19 text files and the text of 13 of 32 PDFs`; the scan printed `no identifier pattern matches`
- [x] `pnpm certificates:previews` renders a preview beside every PDF under `src/content/certificates/` and `src/content/education/`, and a second run leaves the tree clean: it wrote the degree preview at 1600 by 1131 pixels and 28 previews in all; a second run left `git status --short` clean and the degree preview's hash unchanged
- [x] The preview command fails on an image it cannot decode: with the decoder path broken on purpose it exited 1 with `image-not-decoded` naming the file
- [x] `profile.yaml` lists LinkedIn second, after GitHub; on `/en/` and `/ar/` `[data-contact="linkedin"]` links to the address with `[data-icon="linkedin"]` and GitHub is still first: `dist/en/index.html` carries the actions in the order github, linkedin, cv, resume; the extended contact case in `tests/home.spec.ts` passed in both languages and palettes
- [x] On all four document pages `[data-cv-contact]` carries the LinkedIn address and not `github.com`: each built page carries `linkedin.com/in/saudalnasser`; the existing GitHub-only-in-the-code case passed on all four routes
- [x] Both `resume.json` files carry two `basics.profiles`, GitHub then LinkedIn, and validate: `pnpm check:dist` printed `en/resume.json: valid` and `ar/resume.json: valid`
- [x] `README.md` carries the generated LinkedIn line directly above the Portfolio line inside the profile markers, and `pnpm readme --check` fails when the README is behind: `pnpm readme` wrote it as the first list item and the check passed; with the profile cut from `profile.yaml` the check exited 1
- [x] The resume, published and filled, is one page at A4 and Letter in both languages with at least 10mm free at Letter: `pnpm render:pdf` reported 36.8mm (en), 36.3mm (ar), 31.5mm (en filled) and 31.0mm (ar filled) free at Letter; the filled copies lost 5.3mm because their contact line now wraps
- [x] `src/content/README.md` documents `document` on the education table, the redaction rule and the preview command, and `docs/development.md` names both directories: read after the edit
- [x] The card's link and the dialog's caption read in the page's language: the Arabic case asserts the caption joined by the Arabic separator, and `pnpm build` printed `[localized] 0 gaps`
- [x] `pnpm build`, `pnpm check`, `pnpm render:pdf`, `pnpm check:dist`, `pnpm test`, `pnpm test:content` and `pnpm scan:history` pass: 10 pages built; `pnpm check` 0 errors, 0 warnings; `pnpm test` 616 passed; `test-content-mechanism: passed`

# Out of scope
- The degree document on the CV, the resume or the JSON files: the documents print the education entry as text.
- A high school entry: the Drive's folder for it is empty, and nothing names the school or its dates.
- The Qiyas test results in the Drive: they carry the national ID and are not certificates of study.
- Removing the grade from the certificate: it is what the certificate says, and redaction covers identifiers alone.
- Filling in the LinkedIn profile itself, which happens on LinkedIn; the text was written separately for Saud to paste.
- Changing the custom LinkedIn address: if Saud changes it, `profile.yaml` changes with it and everything follows.

# Decisions
- The document is a `document` field on the education entry, with its files under `src/content/education/files/`: the fact sits on the entry it belongs to, and the certificate's existence check is reused. A degree entry in the certifications grid would show one fact twice, and pointing into the certificates folder would tie one collection's entry to another's files.
- The certificate's refinement became one function, `documentUnder(collection)`, declared as a function so the education collection, which comes first in the file, can call it.
- The control is a link inside the card, carrying the course card's data attributes, at the bottom in the course card's muted style with the file icon: valid markup, no handler change, and a working no-script path. A whole-card link would have pushed the courses out of the card; a button would do nothing without script.
- The redaction was done once with PyMuPDF, removing the four number runs (two numbers, once per language side) from the content stream and leaving images and line art alone. The background was re-encoded from PNG to JPEG at the same size, taking the file from 6.6 MB to 1.3 MB. The redaction script is not committed.
- The preview script passes pdf.js its WebAssembly decoders and treats an undecoded image as a failure: the QR code is a CCITT fax image, and without the decoders pdf.js warned, drew the page without it, and exited 0.
- The README line is generated by `scripts/readme-profile.mjs`, one line per profile that is not GitHub, with the username as link text; GitHub is skipped because the README is the GitHub profile page.
- The LinkedIn mark is the Simple Icons one, with its licence line beside the GitHub mark's.
- No LinkedIn icon on the documents: the contact line wrote a non-GitHub address out as text and the QR code stayed GitHub's. This stood until 2026-09-22.
- Reversed on 2026-09-22 by [[efforts/27-the-linkedin-address-as-the-code/spec]]: the code on the documents is LinkedIn's, with its mark at the centre, and the contact line writes no profile out.

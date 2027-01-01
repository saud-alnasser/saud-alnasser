---
when: changing the CV, the resume, the download form, the QR code, or how the PDFs are rendered and checked
checked: 2026-12-24
---
# The CV and the resume

`docs/development.md` says how the documents work. This says which obvious
other way was turned down. Dates are when Saud decided. The full record is in
`[[efforts/5-sections-and-resume/spec]]`,
`[[efforts/7-document-downloads-and-contact-details/spec]]`,
`[[efforts/11-private-download-form/spec]]`,
`[[efforts/13-one-page-resume-and-clean-generation/spec]]`,
`[[efforts/27-the-linkedin-address-as-the-code/spec]]`,
`[[efforts/29-credentials-as-one-self-study-line/spec]]` and
`[[efforts/53-the-woven-portfolio/spec]]`.

## Decisions that still bind

**The page.**

- **The resume is one page, with 10mm free at Letter** (2026-09-11). It once
  fitted here by 16 pixels and took two pages on the runner. A longer
  `resumeSummary` breaks this first: measure with `pnpm render:pdf`.
- **The print fonts are bundled**, after system fonts made the runner and this
  machine differ by about 40mm. Source Sans 3 won for being narrow and small;
  the name alone is in Kufam, as is all the Arabic, whose bold text a parser
  reads from Kufam and could not from Noto Naskh.
- **Skills come first on both** (2026-12-23), and the resume follows them with
  the projects: they are the words an application is matched on.
- **Black, one dark blue and a hairline** (2026-12-23), after Saud found the
  dyed version too much for employers here.
- **One component, two variants.** `CvDocument.astro` renders both, so their
  layouts cannot drift. The two summaries are separate required fields: a
  fallback would silently put the CV's paragraph on the resume.
- **Print is the browser's own.** A PDF library would be a second layout, and
  none tried shaped Arabic.
- **A period is years only, with a plain hyphen**: resume parsers read
  `2022-2026` as a range, and it keeps its direction in Arabic.
- **A period follows its title on the same line**, on both documents. Set at the
  far edge it reads as a second column, and `pdftotext -layout` parted a
  project from its dates.
- **A hyphenated word never breaks at its hyphen**: "QR-code" had come out of
  the PDF as "QRcode".
- **The PDFs are tagged and have no bookmarks**: Chrome writes the Arabic ones
  with their words reversed.

**Contact details and profiles.**

- **The form hides behind `#me` and stores nothing.** A fragment is never sent
  or logged. Someone could fill it with another number, which gives them nothing
  a word processor does not; a watermark was refused because it would print on
  the copy Saud sends.
- **The QR code is the only profile on paper, and it is LinkedIn**
  (2026-09-22), so a parser finds no profile address in the PDF. The JSON Resume
  still carries every profile.
- **A module under 0.4mm is refused**, so a longer address cannot make the code
  unreadable unseen.
- **The code is 37 modules of 0.47mm** for the LinkedIn address. Making it larger
  is the remedy if a phone can't read it off paper; nobody has recorded trying.
- **The form does not remember anything on a device**, offered and declined
  (2026-09-11): it would show itself to whoever uses that machine next.
- **Printing from Firefox and Safari was never tried**, only Chromium.

**What is on them.**

- **The typing assessment left the record** (2026-09-23): it read as no
  credential. The certifications section returns by itself with the first real
  one.
- **The courses are one self-study line** on the CV, and none reach the resume
  (2026-09-23).
- **English is "Working proficiency"**, from what a STEP score of 85 supports.
- **Left out on purpose**: a grade average, put to Saud and not chosen
  (2026-09-10), and a date of birth, marital status, gender, photograph or
  identity number, which no Saudi employer's form seen then asked for at the
  point of applying. Nationality is in.
- **No Word file and no contact form** (2026-09-08, 2026-09-10): every parser read
  about takes a PDF, and sending a message needs a server.
- **The JSON Resume follows the CV alone.** The one-page resume has none.

**The checks.**

- **PDF text is read with pdf.js, not `pdftotext`**: the runner's build of it
  refused the option that worked here.
- **The preview script fails on an image it cannot decode.** It once drew a
  certificate without its QR code and exited 0.

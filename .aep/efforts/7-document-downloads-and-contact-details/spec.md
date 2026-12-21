---
status: implemented
title: Document downloads and contact details
builds-on: [1-portfolio-site, 3-site-redesign, 5-sections-and-resume]
effort: high
review: the first review round found the positioned-element check missing; added
merge: human
bypass: never
allow: []
---

# Outcome
Each document page opens with one icon: download this document. The site and the README publish no email and no phone number anywhere. A reader who wants contact details on a document types them into a form at the point of downloading and gets a document carrying what they typed; the published files carry none. Both documents gain a nationality line, and the resume carries the three projects worth putting in front of an employer. Every guarantee of the earlier efforts still holds: one content source, two languages, two themes, parser-safe documents, and the gates.

# Context
The site built across [[efforts/1-portfolio-site/spec]], [[efforts/3-site-redesign/spec]] and [[efforts/5-sections-and-resume/spec]] published two documents and every contact detail Saud had. On 2026-09-10 Saud asked for:

- **One download control per document page, as an icon.** The CV page offered three underlined links ("Download PDF", "Download JSON Resume", "View the resume") and the resume page two of them, a row of prose in a page whose header controls are icons.
- **No email and no phone number published.** The email was in every page's footer, the home page's contact actions, both document pages, the README's profile block and both JSON Resume files. Saud did not want it public, nor the phone number a Saudi employer will ask for, and there was no phone number anywhere for a recruiter to call.
- **What this market screens on.** The research in [[efforts/7-document-downloads-and-contact-details/evidence/research/saudi-resume-conventions]] found nationality is the one personal field Saudi hiring gates turn on: every programme and employer track read on 2026-09-10 states "Saudi national" as a condition, and the Ministry of Human Resources and Social Development's March 2025 controls leave it out of the list an employer may not discriminate on.
- **The strongest project missing from the resume.** Mudaraj, the senior project built by a team of six, was finished but unmarked, while the resume carried two solo projects.

# Constraints
- Everything the earlier efforts constrain still binds: free static hosting, one content source, truthful academic status, two languages with one set of facts, no tracking, no external request, progressive script.
- **Privacy comes from absence, not access control.** This is a static site on a public repository, so a value stays private only by never being committed or built into a published file. The phone number lives only in what a reader types.
- **The published documents stay the fallback, and stay checked.** The build still renders a PDF per document per language, and the page-count and extraction checks still run over them.
- **The type size and the template do not bend**, as [[efforts/5-sections-and-resume/spec]] fixed.
- **A hiring document claims only what is true.** The nationality is authored as a fact, and a project on the resume is finished, which is why Mudaraj qualifies and ETG does not.
- A generated document is never written into `dist/`, which is what the deploy uploads.

# Checks
- [x] Each document page's actions row holds exactly one element, a link whose visible content is an icon, whose accessible name names its document, and whose `href` is that page's own PDF: the rewritten actions-row test in `tests/resume.spec.ts` passed
- [x] Neither document page links to `resume.json` or to the other document's page, and the header navigation on both still links to the CV and the resume: asserted in `tests/resume.spec.ts`
- [x] The control is keyboard-reachable with a visible focus ring in both themes, its tooltip matches its accessible name, and the row stays hidden in print: covered by `tests/resume.spec.ts` and `tests/theme.spec.ts`
- [x] No page under `dist/`, neither `resume.json`, no published PDF and no line of `README.md` carries the authored email, `mailto:`, or a phone-shaped digit run, and `pnpm readme --check` passes without the email: the new `noContactDetails` check in `scripts/check-dist.mjs` passed, and failed once each when the email, a `mailto:` and a phone number were put back
- [x] `noContactDetails` fails loudly when `profile.yaml` holds no email, rather than passing with nothing to look for: tried once
- [x] With script, the download control opens a form; entering an email and a phone produces a document whose contact line carries both, in that order, where the email used to sit, and entering one produces a document carrying the one: a Playwright case fills the dialog and asserts `[data-cv-contact]`
- [x] The page makes no network request while the form is open or generating: asserted by a test that fails on any request
- [x] Without JavaScript both document pages render in full and the control is a plain link to the published PDF, which carries no contact details; dismissing the form by its close control, Escape or the backdrop leaves the slots hidden and empty: the no-script test extended, and the dismissal cases passed
- [x] After printing the slots are empty and hidden again, on both the `afterprint` and the dialog `close` path: asserted in the form's tests
- [x] The profile schema requires a localized `nationality`, and `profile.yaml` carries it in English and Arabic: the build refuses a profile without it
- [x] The CV and resume pages and all four published PDFs show the nationality in both languages; the home page, the README and both `resume.json` files do not: Playwright assertions on the document pages and the sibling assertion in `noContactDetails`
- [x] The contact line shows no doubled or leading separator with the two slots hidden, in both directions: checked on screen and on paper in Arabic
- [x] The resume shows Mudaraj, rentable and cachescribe and no other project, and removing one marker removes that project from the resume alone: `tests/resume.spec.ts` derives the set from the content; tried once
- [x] The document has no `<table>`, no `<img>`, and the contact block sits in `<main>`: `documentHazards` passed over all four pages with `[data-cv-contact]` as its proof, and failed once with the list moved out of `<main>`
- [x] No element inside `article.cv` has a computed `position` of `fixed` or `absolute`: a test in `tests/resume.spec.ts` over both documents in both languages passed, and failed once with an element positioned; it is scoped to the document because ten positioned elements outside it (the skip link, `sr-only` names, the language menu, the dialog) would fail a page-wide rule
- [x] The extraction check runs over both published PDFs and over a form-filled document, and finds the placeholder email and phone first, then the name and every experience and education fact in reading order: `scripts/render-pdf.mjs` renders `.artifacts/<document>.<locale>.filled.pdf`, `.artifacts/` is gitignored and not deployed, and the check failed once on a missing line
- [x] The resume, published and filled, runs to at most two pages at A4 and Letter in both languages, and the render step and the dist check each fail past that: tried once
- [x] Both `resume.json` files drop `basics.email` and still validate against `@jsonresume/schema`: the `jsonResume` check passed
- [x] Every new string exists in English and Arabic and the gap report does not grow; the form is labelled, keyboard-completable, returns focus on Escape, and respects both themes, both directions and reduced motion: `pnpm check` clean, the dialog keyboard test modelled on `tests/certificates.spec.ts` passed
- [x] Lighthouse scores at least 90 in the three categories for the home, CV and resume pages in both languages on mobile: ticked on the form's build
- [x] `src/content/README.md` documents the nationality field and says the email in the content source is held but never rendered: `pnpm test:content` passed
- [x] The full gate passes: `pnpm build`, `pnpm render:pdf`, `pnpm check:dist`, `pnpm test`, `pnpm test:content`

# Out of scope
- **The resume's section order.** Put to Saud on 2026-09-10 with the evidence; Saud kept experience before education. The research could not settle it.
- **Any other personal field**: no date of birth, marital status, gender, photograph, national ID or Iqama number. No Saudi employer portal observed asks for them at the point of applying, and the March 2025 controls restrict gender and marital status.
- **A GPA.** Put to Saud on 2026-09-10 with the finding that three large employers publish a numeric floor, and not chosen.
- **A contact form or mail relay.** Sending a message needs a server or a third-party endpoint, which the no-external-request rule forbids. The site gives up its contact channel deliberately.
- **A phone number in the content source**, committed, gitignored or read at build.
- **New content.** ETG stays in progress and appears nowhere.
- **A JSON Resume document for the resume**: the machine-readable output follows the CV.
- **Reviewing the Arabic**: new Arabic strings are drafts until Saud reads them on the site.

# Decisions
- The page fills itself and prints itself: the form writes the typed values into the contact line on screen and calls `window.print()`, the same browser pipeline `scripts/render-pdf.mjs` drives. One layout and one renderer behind both documents, Arabic shaping for free, and CI can produce the filled document with `page.fill()` and `page.pdf()`.
- Building the PDF with pdf-lib or jsPDF was rejected: the layout would exist twice, and neither shapes Arabic. Rasterising with html2canvas destroys the text layer.
- Stamping the published PDF in the browser was rejected: no Arabic shaping, and a stamped line's place in extracted reading order is not guaranteed.
- A local-only build was put to Saud on 2026-09-10 as the option that keeps the number off every machine but Saud's; Saud chose the form, which works from any browser.
- The impersonation risk is accepted, deliberately: the form gives no one a capability a word processor lacks, and the published PDFs, which carry no contact details, are the copies with authority. A watermark would print on the document Saud actually sends.
- The form stores nothing (no `localStorage`, cookie or query parameter): Saud chose this on 2026-09-10 over a remember-on-this-device checkbox.
- The contact line is a list with two hidden slots first (email, phone), then nationality, location and the profile address last; separators moved to each item's trailing edge so hidden leading items leave no stray bar.
- The control is an `<a download>`, not a button, so it works without script; the script intercepts its click.
- Slots clear on both `afterprint` and the dialog's `close`, because `afterprint` is not reliable everywhere.
- The email stays in `profile.yaml`, unrendered: it is a fact about Saud, and the content docs say so in case a later reader adds it back.
- The resume's projects are Mudaraj, rentable and cachescribe, which Saud delegated on 2026-09-10: a team system under Scrum, a recent desktop application, and a published package. If the budget refused three, cachescribe was to go.
- The filled renders use `check@example.com` and a Saudi mobile that is zeros after the prefix, assembled in `scripts/placeholder.mjs` rather than written out, since the history scan refuses a written mobile.
- `noContactDetails` reads the email from the content rather than a literal, so it stays true if the address changes.
- `print-color-adjust: exact` does override a reader's background-graphics setting in Chromium: renders with `printBackground` on and off both carry the band's fill. Firefox and Safari were not tried.
- Superseded on 2026-09-11 by [[efforts/11-private-download-form/spec]]: a click on the control downloads the published PDF, and the form opens only where the page's address carries `#me`. Until then the form stood in front of every download; what the form collects, prints and never sends is unchanged.

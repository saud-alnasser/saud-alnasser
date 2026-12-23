---
use-when: "building what this prototype showed"
title: Portfolio redesign
status: ready
time: "2h (an idea, thirty hand-drawn motifs, and every page in two languages and two themes)"
try: "pnpm dev --port 4377 in .aep/worktrees/prototype-the-cloth, then http://localhost:4377/saud-alnasser/en/resume/ and /en/cv/, /ar/resume/, /ar/cv/"
---

# Question
Does one idea, the record woven as a cloth, make the portfolio unmistakably Saud's:
elegant, minimal, clever, and readable to someone hiring?

# Who and how
Recruiters and engineers Saud sends the address to. Saud is on a phone, so the
pictures come first; the running version is `pnpm dev` in this folder.

# Feel
Saud, 2026-12-23: "made by a single artist, coherent, interactive, convey knowledge
through patterns, colors, consistency, fonts, decorations, components", "elegant
design, simple, minimalist, smart", "something that like you usually not tend to go
towards", and that people "see that I know how to work with AI".

# The idea
Weavers call the written instructions for a cloth a draft. Saud writes the draft, a
machine weaves it. So the record is a cloth: each thread down it is a technology, each
band across it is a project, and the pattern shows where they cross. Every technology
has one hand-drawn motif, the same everywhere on the site. Colour is only ever yarn.

# Assumed, not asked
- The content, the order of the projects, and the addresses stay as they are.
- The hidden form at `#me` keeps working and stores nothing.
- The CV and the resume stay one column, real text and parser-friendly.

# Yes means
Saud wants it built for real.

# Faked
- Which project backs five skills no project lists (GitHub Actions, CSS, Interpreters,
  Compilers, Lexers and parsers) is copied from tests/skills.test.mjs into
  src/lib/threads.ts. The real one needs it once, in the content.
- The Arabic of the new lines and of the thirty motif names is an agent's draft.
- The browser tests still describe the old page and the old documents, and those about
  cards, filter, exact colours, section order and the keyword columns fail. The ones for
  the private form pass, and so do the PDF checks and check:dist.
- The phone copy opens certificates on the live site, and cannot print.

# Decided on the way
- Projects come before Experience, because the cloth leads into them.
- Language levels stay on the documents alone, as check:dist holds.
- Nothing woven goes on paper: the documents allow one graphic, the QR code. The
  strip sits on the page above them and never prints.
- `pnpm dev` never loaded the site's fonts, because an address in a stylesheet misses
  the base path there. The faces are declared in the layout now, which mends it.

# The documents, designed again
- A period follows its title. At the far edge, `pdftotext` in reading order took the
  dates for a second column and put the degree's years under Key skills.
- The Arabic is Kufam. Noto Naskh Arabic draws dots as glyphs of their own: pdf.js read
  none of the resume's 128 Arabic words whole and `pdftotext` 86; with Kufam 111 and 126.
- The resume leads with skills and projects and names each project's technologies. The
  CV is two pages: the person, then the work.
- Skills print by group on both. A group's dye starts its line and underlines its
  technologies in the projects, as borders and underlines, so nothing is a graphic.
- A hyphenated word never breaks at the hyphen: "QR-code" had come out as "QRcode".
- The PDFs are tagged, so they carry their language, headings and lists. No bookmarks:
  Chrome writes the Arabic ones with the words reversed.
- An Arabic filled copy prints the phone's plus sign at its start.
- For Saud: a written LinkedIn address would let software read it. Only the QR code
  carries it, as they decided on 2026-09-22.

# The documents, calmer
The colourful documents (commit 1b21c2c) drew each skill group's dye as a bar and under
every technology. The human asked whether employers, in Saudi Arabia above all, would
find colour over the top. The documents now carry one dark blue, on the section headings,
and a grey hairline after each; the name alone is Kufam in English. Order, dates beside
titles, tagging and what a parser reads are as they were, and the PDFs are 45 to 75 KB
smaller. Which of the two stays is the human's to say.

# The weave, checked and made lighter
- Right already: each of the 30 threads and every pair of them name the projects the
  record gives them, in both languages, by mouse and by touch.
- Mended: a thread learned in self-study did not light that band or count it; Escape did
  nothing; letting go by keyboard dropped focus to the top of the page; the bar covered
  the end of the page.
- One shape for each part of a thread, a swatch is one filled rectangle, and what a pick
  shows is made when it is picked. A pick touches that thread's shapes alone.
- Two `:root:has()` rules made every pick restyle the page. The page's path does their
  work now, as `data-page` on the root.
- The page script is a file the build minifies and every page shares (`src/scripts/`).
  Only the stored theme stays inline. The six components of the old page, and the code
  that ran its reveal, counters and filter, are gone.
- A page loads the faces it draws with. Bold Arabic is Kufam, so Naskh Bold is gone, and
  each face has a stand-in of its own width, so its arrival moves nothing.
- Measured on a phone at a quarter of this machine's speed and 1.6 Mbit/s, home page in
  English: HTML 288 to 133 KB, elements 2,582 to 1,470, a pick 96 to 7 ms. Arabic pages:
  fonts 225 KB to 173 KB at home and 121 KB on a document.

# Lines of product.md it goes against
- "one type family per script": Kufam carries names and headings in both scripts.
- "A design that outshines the record: no decorative imagery": the cloth is the record,
  drawn. A truer line would be "no imagery that says nothing about the record".

# What they said
- 2026-12-23: "that's very good but not the design of the pdf files them self opmtize it
  for machine and human review"
- 2026-12-23: "make sure that the top design that uses the weaves, it works well. Just
  check the logic and make it more efficient in code, optimized", "Check for bugs in it",
  "make the website more optimized", "show me the PDFs in images after you finish"
- 2026-12-23, on the documents: "Very good. But do you think the collabs they don't like it
  when we use collabs in PDFs, especially in Saudi Arabia? Or they think it's over the
  top?" ("collabs" read as "colours")

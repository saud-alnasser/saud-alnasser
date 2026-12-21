---
use-when: "starting a vision or an effort, to judge it against what the product is for its whole life"
---

# Product

Saud Alnasser's portfolio: Saud's professional record, in one public place
that costs nothing and stays true for years. It is a website on GitHub Pages,
in English and Arabic, with a CV that carries the whole record and a one-page
resume for an application, both derived from the same content. It is for the
people Saud sends it to: recruiters, collaborators, and the screening systems
that read a resume before a person does. The detail is in [effort 1's
spec](efforts/1-portfolio-site/spec.md) and the efforts after it.

# Pillars

- **One source of truth.** Every fact lives once, in `src/content/`, and the
  site, both documents, the JSON Resume, and the profile README are made from it.
- **Truthful.** It claims nothing the record does not hold: a pending
  certificate reads as pending, and a skill is shown only where a project,
  a course, or the record backs it.
- **Two languages, one record.** Every page exists in English and Arabic, with
  text written per language and every other fact written once.
- **Readable by people and by machines.** The documents print cleanly and
  parse cleanly: one column, real text, standard headings.
- **Maintained by editing content.** Adding a project, a job, or a course
  changes `src/content/` and nothing else.

# Core rules

- No national, student, or phone identifier, anywhere in the repository's
  history or on the site: the repository is public.
- Free and static: GitHub Pages from this repository, nothing served from
  another origin, and no server.
- The resume fits one page; the CV carries everything.
- Accessible and fast: WCAG AA contrast, keyboard reachable, reduced motion
  honoured, and 90 or more on Lighthouse on a phone.

# Non-goals

- A blog, a CMS, or anything that needs a server or a paid service.
- Analytics, tracking, or anything loaded from another origin.
- A design that outshines the record: no decorative imagery.

# Look and feel

Content first and restrained: one palette with a light and a dark theme that
follow the visitor, generous whitespace, one type family per script, motion
that is subtle and switches off when asked, technology marks where they name a
tool. The printed documents are always light. The site and the documents
speak plainly and factually, never in the first person; the GitHub profile
README is the one page that greets in it.

The style Saud wants is elegant, simple, minimalist and smart. A redesign to
that direction is planned for later, as an effort of its own, not part of this
upgrade.

Changes to this page are rare and Saud's call: an agent proposes one in its
report and never edits the page itself.

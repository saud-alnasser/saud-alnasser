# saud-alnasser

Saud Alnasser's portfolio: a free, static Astro site in English and Arabic on
GitHub Pages, with a CV and a one-page resume made from the same content. The
repository is public, its `README.md` is Saud's GitHub profile page, and every
push to `main` deploys.

## Start here

Read `.aep/rules.md` and `.aep/project.md`: this project's rules, what it is, and
its check. The pages in `.aep/notes/` say in their first lines when each applies.

Check a change with `pnpm scan:history && pnpm check && pnpm build`; CI runs the
PDFs, the browser tests and Lighthouse as well.

## On every turn here

- **Never write a national, student or phone number into any file, commit or
  pull request.** The history is public and scanned, and only a rewrite clears it.
- **Saud checks each change on the local preview (`pnpm dev`) before it merges.**

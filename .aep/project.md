# This project

- format: 1
- what: Saud Alnasser's portfolio: Saud's professional record, in one public place that costs nothing and stays true for years. It is a website on GitHub Pages, in English and Arabic, with a CV that carries the whole record and a one-page resume for an application, both derived from the same content. It is for the people Saud sends it to: recruiters, collaborators, and the screening systems that read a resume before a person does. The detail is in [effort 1's spec](efforts/1-portfolio-site/spec.md) and the efforts after it.
- more: `.aep/product.md`
- base: work starts from `main` and goes into it
- stage: production since 2027-01-02
- users: yes, the visitors of the site, since 2027-01-02
- auto-merge: low, and only where nothing on the site changes: `.aep/rules/version-control.md`
- setup: `pnpm install --frozen-lockfile`, in each new work folder
- quick check: `pnpm build && pnpm exec playwright test tests/<name>.spec.ts`
- check: `pnpm scan:history && pnpm check && pnpm build && pnpm test`

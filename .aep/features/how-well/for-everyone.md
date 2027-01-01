---
iteration: i1
proof: `tests/contrast.spec.ts`, `tests/layout.spec.ts` "does not scroll horizontally", `tests/cloth.spec.ts` "works from the keyboard and never loses the focus", `tests/document-form.spec.ts` "is completable by the keyboard alone, with both fields labelled", `tests/navigation.spec.ts` "keeps every element focused by Shift+Tab from the foot clear of the header"
---
# Everybody can read and use it

Every text meets WCAG AA contrast in both themes, axe finds no violation, the cloth, the form and
the links are used by keyboard, a link at the top skips to the content, and no page scrolls sideways
at 360 pixels.

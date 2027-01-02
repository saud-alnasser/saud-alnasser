# Arabic CV page holds still as its fonts load

## goal

The Arabic CV page moves no more than the test allows (0.05) while its fonts load, in whatever
order they come, on GitHub's runner too. The cause is repaired and the limit stays.

- serves: none
- release: i10

## limits

- Nothing visible changes once the fonts are there. No test is loosened, nothing is done by script
  (`.aep/notes/site.md`), and no font is added to the site.
- The merge changes the site, so it waits for Saud's own yes.

## proof

The loading test, made stricter, fails on GitHub with the old page and passes with the new one.
Old and new measured in turn on both languages' pages, with Arial and with Android's Arabic.

## decisions

- 2027-01-02: two causes. The stand-in's space was as wide as Arial's, a quarter too wide, and Arabic text takes its
  spaces from there. And Arial's twins have no Arabic, so an Android phone, like the runner, drew it with no width set at all.
- 2027-01-02: the space gets a stand-in of its own, Noto Naskh (Android's Arabic) its own widths, bold Latin its own,
  and every stand-in the real face's height.
- 2027-01-02: GitHub's runner installs Noto Naskh Arabic, so the test there is the Android case. An agent's choice.

## done

- Measured here at 360, 390, 412 and 1440 pixels, in four orders of arrival. With Android's Arabic simulated the
  Arabic CV moved by up to 0.18, now at most 0.014. With Arial up to 0.041, now at most 0.010.
- Not checked: a real Android phone, and an iPhone.

## next

- Saud looks at the preview and says yes or no to the merge.

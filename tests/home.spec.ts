import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { parse as parseYaml } from 'yaml';
import { strings } from '../src/lib/i18n';
import { profileIcon } from '../src/lib/networks';
import { repository } from '../src/lib/paths';
import { motifs } from '../src/lib/motifs';
import { sections as sectionIds } from '../src/lib/sections';
import { woven } from '../src/lib/woven';
import { at, laidOut, locales, open, type Locale } from './pages';

// The home page, which holds the whole portfolio: the first screen with the
// contact actions and the cloth, then Projects, Experience, Education,
// Skills, and how the site was made, each a section of its own. What the page says about the content is
// checked against src/content/ itself, read here the way
// scripts/check-dist.mjs reads it, so a count that drifts from the source
// fails rather than being believed. The cloth is tests/cloth.spec.ts's to
// check, and the entries inside each section are the work and education
// suites' (tests/work.spec.ts, tests/education.spec.ts,
// tests/certificates.spec.ts), which run on this page.

const content = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content');

// The YAML files of one collection.
function entriesOf(collection: string): string[] {
  return readdirSync(path.join(content, collection))
    .filter((file) => file.endsWith('.yaml'))
    .sort();
}

function entryData(...file: string[]): Record<string, any> {
  return parseYaml(readFileSync(path.join(content, ...file), 'utf8'));
}

const profile = entryData('profile.yaml').profile as {
  name: Record<Locale, string>;
  label: Record<Locale, string>;
  summary: Record<Locale, string>;
  location: Record<Locale, string>;
  email: string;
  profiles: { network: string; username: string; url: string }[];
};

const skillEntries = entriesOf('skills').map((file) => entryData('skills', file));

// The entries whose cards carry an id of their own, which an address can
// still name on this page.
const entryIds = [
  ...entriesOf('experience').map((file) => `experience-${file.replace(/\.yaml$/, '')}`),
  ...entriesOf('education').map((file) => `education-${file.replace(/\.yaml$/, '')}`),
];

// Where each element sits in the document order of `main`, so reading order is
// asserted on the page rather than inferred from the template.
function positions(page: Page, selectors: string[]) {
  return page.evaluate((list) => {
    const nodes = Array.from(document.querySelectorAll('main, main *'));
    return list.map((selector) => {
      const element = document.querySelector(selector);
      return element ? nodes.indexOf(element) : -1;
    });
  }, selectors);
}

// The first screen in the order a visitor reads it, then the sections that
// follow it, each heading before what it holds.
const reading = [
  'main h1',
  '.first-label',
  '.first-summary',
  '[data-contact-actions]',
  '[data-cloth]',
  'h2#projects',
  '[data-grid="projects"]',
  'h2#experience',
  '[data-grid="experience"]',
  'h2#education',
  '[data-courses-node]',
  '[data-course-list]',
  'h2#skills',
  '.sampler',
  'h2#draft',
];

for (const locale of locales) {
  test.describe(`the home page in ${locale}`, () => {
    test('reads as the first screen, then each section in turn', async ({ page }) => {
      await page.goto(at(`/${locale}/`));
      await laidOut(page);

      await expect(page.locator('main h1')).toHaveText(profile.name[locale]);
      await expect(page.locator('.first-label')).toContainText(profile.label[locale]);
      await expect(page.locator('.first-label')).toContainText(profile.location[locale]);
      await expect(page.locator('.first-summary')).toHaveText(profile.summary[locale]);

      const found = await positions(page, reading);
      expect(found, `every part of ${reading.join(', ')} is on /${locale}/`).not.toContain(-1);
      for (let index = 1; index < found.length; index += 1) {
        expect(found[index], `${reading[index]} comes after ${reading[index - 1]}`).toBeGreaterThan(found[index - 1]!);
      }
    });

    test('carries no contact detail anywhere on the page', async ({ page }) => {
      // The site publishes no address and no number, the footer included.
      // docs/development.md says why, and what a reader who wants one does
      // instead.
      await page.goto(at(`/${locale}/`));
      await laidOut(page);
      const text = await page.locator('body').innerText();
      expect(text, `the email address anywhere on /${locale}/`).not.toContain(profile.email);
      await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    });

    // The foot of every page: the copyright in the build's year over the
    // name, every profile with its network's mark, and the source with the
    // code glyph.
    for (const route of ['/', '/cv/', '/resume/']) {
      test(`closes ${route} with the copyright, the profiles, and the source`, async ({ page }) => {
        await page.goto(at(`/${locale}${route}`));
        const footer = page.locator('body > footer');
        await expect(footer.locator('[data-copyright]')).toHaveText(`© ${new Date().getFullYear()} ${profile.name[locale]}`);
        for (const entry of profile.profiles) {
          const link = footer.locator(`a[href="${entry.url}"]`);
          await expect(link, `the ${entry.network} link`).toHaveText(entry.network);
          await expect(link.locator('svg')).toHaveAttribute('data-icon', profileIcon(entry.network));
        }
        const source = footer.locator(`a[href="${repository}"]`);
        await expect(source).toHaveText(strings[locale].footer.sourceCode);
        await expect(source.locator('svg')).toHaveAttribute('data-icon', 'code');
      });
    }

    test('offers the contact actions with icons and names', async ({ page }) => {
      await page.goto(at(`/${locale}/`));
      await laidOut(page);
      const actions = page.locator('[data-contact-actions] a');
      await expect(actions).toHaveCount(2 + profile.profiles.length);

      for (const action of await actions.all()) {
        await expect(action.locator('svg')).toHaveCount(1);
        await expect(action).toHaveAccessibleName(/\S/);
      }

      await expect(page.locator('[data-contact="email"]')).toHaveCount(0);

      const github = page.locator('[data-contact="github"]');
      await expect(github).toHaveAttribute('href', profile.profiles[0]!.url);
      await expect(github.locator('svg')).toHaveAttribute('data-icon', 'github');
      await expect(github).toHaveAccessibleName('GitHub');
      // The CV leads, filled in the accent as the one primary action, the
      // resume beside it, then GitHub as the first profile; every other
      // profile follows it, each with its network's mark where the icon set
      // has one (src/lib/networks.ts), the LinkedIn profile among them.
      const order = await actions.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-contact')));
      expect(order.slice(0, 3)).toEqual(['cv', 'resume', 'github']);
      const fills = await actions.evaluateAll((nodes) => nodes.map((node) => getComputedStyle(node).backgroundColor));
      expect(new Set(fills.slice(1)).size, 'every other action shares one fill').toBe(1);
      expect(fills[0], 'the CV is filled differently from the rest').not.toBe(fills[1]);
      for (const entry of profile.profiles.slice(1)) {
        const action = page.locator(`[data-contact="${entry.network.toLowerCase()}"]`);
        await expect(action).toHaveAttribute('href', entry.url);
        await expect(action).toHaveAccessibleName(entry.network);
        await expect(action.locator('svg')).toHaveAttribute('data-icon', profileIcon(entry.network));
      }
      // The profile the content must list, by name: the loop above would pass
      // with LinkedIn removed, and its absence is the thing to notice.
      expect(
        profile.profiles.map((entry) => entry.network),
        'the content lists a LinkedIn profile',
      ).toContain('LinkedIn');

      const cv = page.locator('[data-contact="cv"]');
      await expect(cv).toHaveAttribute('href', at(`/${locale}/cv/`));
      await expect(cv.locator('svg')).toHaveAttribute('data-icon', 'file-text');
      await expect(cv).toHaveAccessibleName(strings[locale].nav.cv);

      const resume = page.locator('[data-contact="resume"]');
      await expect(resume).toHaveAttribute('href', at(`/${locale}/resume/`));
      await expect(resume.locator('svg')).toHaveAttribute('data-icon', 'file-text');
      await expect(resume).toHaveAccessibleName(strings[locale].nav.resume);
    });

    test('shows every skill group with its threads, each named and drawn', async ({ page }) => {
      await page.goto(at(`/${locale}/`));
      await laidOut(page);
      const cards = page.locator('[data-skill-card]');
      await expect(cards).toHaveCount(skillEntries.length);

      for (const entry of skillEntries) {
        const card = cards.filter({ has: page.getByRole('heading', { name: entry.name[locale], exact: true }) });
        await expect(card, `the group ${entry.name.en}`).toHaveCount(1);
        // Every keyword a thread, in the content's order and spelling, with exactly one drawing, hidden from assistive technology,
        // and under it what the drawing is of.
        const swatches = await card.locator('[data-thread]').evaluateAll((nodes) =>
          nodes.map((node) => ({
            lines: (node as HTMLElement).innerText.trim().split(/\s*\n\s*/),
            drawings: [...node.querySelectorAll('svg')].map((svg) => svg.getAttribute('aria-hidden')),
          })),
        );
        expect(swatches.map(({ lines }) => lines[0]), `the threads of ${entry.name.en}`).toEqual(entry.keywords);
        for (const { lines, drawings } of swatches) {
          if (motifs[lines[0]!]) expect(lines[1], `what ${lines[0]}'s motif is of`).toBe(motifs[lines[0]!]!.reads[locale]);
          expect(drawings).toEqual(['true']);
        }
      }
    });

    // The last part says how the site was made, and leads to the project it
    // was made with.
    test('says how it was made, and leads to the project it was made with', async ({ page }) => {
      await page.goto(at(`/${locale}/`));
      await laidOut(page);
      const part = page.locator('section[aria-labelledby="draft"]');
      await expect(part.locator('h2')).toHaveText(woven[locale].draft);
      await expect(part).toContainText(woven[locale].draftText);
      const href = (await part.locator('a').getAttribute('href'))!;
      await expect(page.locator(href)).toHaveCount(1);
    });

    // The portfolio's five sections, in order, each a landmark labelled by
    // its heading, whose id is the section's anchor and which the header
    // finds by `data-section`.
    test('holds the five sections in order, each labelled by its heading', async ({ page }) => {
      await page.goto(at(`/${locale}/`));
      await laidOut(page);
      const found = await page.locator('main [data-section]').evaluateAll((nodes) =>
        nodes.map((node) => ({
          id: node.id,
          level: node.localName,
          landmark: node.closest('section')?.getAttribute('aria-labelledby') ?? null,
        })),
      );
      expect(found).toEqual(sectionIds.map((id) => ({ id, level: id === 'about' ? 'h1' : 'h2', landmark: id })));
      for (const id of sectionIds) {
        const name = (await page.locator(`#${id}`).innerText()).trim();
        await expect(page.getByRole('region', { name, exact: true }), `the ${id} landmark`).toHaveCount(1);
      }
      // The courses node is a timeline item of Education, a level down, and
      // the courses it lists are rows rather than headings.
      await expect(page.locator('section[aria-labelledby="education"] [data-courses-node]#courses h3')).toHaveCount(1);
      await expect(page.locator('[data-course-list] :is(h3, h4)')).toHaveCount(0);
      expect(await page.locator('[data-course-list] > li').count()).toBeGreaterThan(0);
    });

    test('keeps every entry id an address can name', async ({ page }) => {
      await page.goto(at(`/${locale}/`));
      await laidOut(page);
      for (const id of entryIds) await expect(page.locator(`main [id="${id}"]`), `#${id}`).toHaveCount(1);
    });
  });
}

test('a network with a mark takes it, and one without falls back to the link icon', () => {
  // The two networks the content lists each have a mark; the fallback is what
  // any other network would render, so it is asserted where it is decided.
  expect(profileIcon('GitHub')).toBe('github');
  expect(profileIcon('github')).toBe('github');
  expect(profileIcon('LinkedIn')).toBe('linkedin');
  expect(profileIcon('Mastodon')).toBe('external-link');
});

for (const locale of locales) {
  // What is on the first screen at the two sizes that matter, in both palettes
  // (the project decides the palette): on a desktop the name, the actions, and
  // the cloth down to its first band; on a 390 by 844 phone the name, the
  // actions, and the head of the cloth.
  const sizes = [
    { width: 1440, height: 900 },
    { width: 390, height: 844 },
  ];
  for (const { width, height } of sizes) {
    test.describe(`the first screen of /${locale}/ at ${width} by ${height}`, () => {
      test.use({ viewport: { width, height } });

      test('holds the name and the actions, and the cloth begins on it', async ({ page }) => {
        await page.goto(at(`/${locale}/`));
        await page.evaluate(() => document.fonts.ready);
        for (const part of ['main h1', '.first-label', '[data-contact-actions]']) {
          const box = (await page.locator(part).boundingBox())!;
          expect(box.y + box.height, `${part} ends within the first ${height} pixels`).toBeLessThanOrEqual(height);
        }
        const cloth = (await page.locator('[data-cloth]').boundingBox())!;
        expect(height - cloth.y, 'the cloth shows on the first screen').toBeGreaterThan(200);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      });
    });
  }

  // The words and the cloth stand side by side on a desktop, the words where
  // the language reads from.
  for (const path of [`/${locale}/`, `/${locale}/cv/`, `/${locale}/resume/`]) test(`the name on ${path} is one line on every phone, with room to spare`, async ({ page }) => {
    await open(page, at(path));
    for (const width of [320, 360, 375, 390, 412, 430]) {
      await page.setViewportSize({ width, height: 844 });
      const { needs, has } = await page.locator('h1').evaluate((heading) => {
        const has = heading.clientWidth;
        const line = heading.cloneNode(true) as HTMLElement;
        line.style.cssText = 'position: absolute; width: max-content; max-width: none; white-space: nowrap';
        heading.after(line);
        const needs = line.getBoundingClientRect().width;
        line.remove();
        return { needs, has };
      });
      expect(needs, `the name at ${width}`).toBeLessThan(has * 0.985);
    }
  });

  // Begun in the middle of a line, the invite would jump aside as its face
  // arrives and the sentence before it breaks elsewhere.
  test(`the invite on /${locale}/ starts a line of its own`, async ({ page }) => {
    for (const width of [360, 390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await open(page, at(`/${locale}/`));
      const { edge, starts } = await page.locator('.first-cloth').evaluate((paragraph) => {
        const words = paragraph.querySelector('span')!.firstChild!;
        const range = document.createRange();
        range.setStart(words, 0);
        range.setEnd(words, 1);
        const side = getComputedStyle(paragraph).direction === 'rtl' ? 'right' : 'left';
        return { edge: paragraph.getBoundingClientRect()[side], starts: range.getBoundingClientRect()[side] };
      });
      expect(Math.abs(starts - edge), `the invite at ${width}`).toBeLessThan(3);
    }
  });

  test(`the first screen of /${locale}/ starts with the words on the reading side`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(at(`/${locale}/`));
    const words = (await page.locator('.first-words').boundingBox())!;
    const cloth = (await page.locator('[data-cloth]').boundingBox())!;
    if (locale === 'ar') expect(words.x).toBeGreaterThan(cloth.x + cloth.width - 1);
    else expect(words.x + words.width).toBeLessThan(cloth.x + 1);
  });
}

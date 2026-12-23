import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';
import { parse as parseYaml } from 'yaml';
import { formatPeriod, strings } from '../src/lib/i18n';
import { byOrderThenStartDescending, byStartDescending } from '../src/lib/order';
import { isShown } from '../src/lib/shown';
import { at, locales } from './pages';

// The projects and experience sections: every project and every placement an
// entry whose name stands beside what it says, one column on a phone and two
// on a desktop, with nothing folded away. What the entries must show is read
// from src/content/, the way scripts/check-dist.mjs reads it, so an entry that
// drifts from the content source fails here rather than passing against a
// copy of itself. The threads of each project are tests/cloth.spec.ts's.
//
// Both sections are on the home page.

interface Localized {
  en: string;
  ar: string;
}

interface Project {
  name: string;
  period: { start: string; end?: string };
  order?: number;
  visibility: 'public' | 'described' | 'hidden';
  status: 'completed' | 'in-progress';
  technologies: string[];
  role: Localized;
  summary: Localized;
  links?: { repository?: string; live?: string };
}

interface Experience {
  position: Localized;
  organisation: Localized;
  location: Localized;
  period: { start: string; end?: string };
  summary: Localized;
  highlights: Localized[];
}

const content = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content');

// Every YAML file of one collection, parsed, in file-name order as the build
// loads them.
function collection<T>(name: string): T[] {
  const dir = path.join(content, name);
  return readdirSync(dir)
    .filter((file) => file.endsWith('.yaml'))
    .sort()
    .map((file) => parseYaml(readFileSync(path.join(dir, file), 'utf8')) as T);
}

// A hidden or unfinished project stays in the source and out of every output
// (src/lib/shown.ts), so the page shows fewer entries than the directory holds.
const projects = collection<Project>('projects').filter(isShown).sort(byOrderThenStartDescending);

const experience = collection<Experience>('experience').sort(byStartDescending);

test.describe('the projects and experience sections', () => {
  for (const locale of locales) {
    const url = at(`/${locale}/`);
    const t = strings[locale];

    test(`${url} shows every project in order, with what the content says of it`, async ({ page }) => {
      await page.goto(url);
      const items = page.locator('[data-grid="projects"] > li');
      await expect(items).toHaveCount(projects.length);
      for (const [index, entry] of projects.entries()) {
        const item = items.nth(index);
        await expect(item.locator('h3')).toHaveText(entry.name);
        await expect(item.locator('[data-period]')).toHaveText(formatPeriod(locale, entry.period));
        await expect(item).toContainText(entry.role[locale]);
        await expect(item).toContainText(entry.summary[locale]);
        const threads = item.getByRole('list', { name: t.project.technologies });
        for (const technology of entry.technologies) await expect(threads.locator('li', { hasText: technology }).first()).toBeVisible();
      }
    });

    test(`${url} shows every placement in order, its highlights in view`, async ({ page }) => {
      await page.goto(url);
      const items = page.locator('[data-grid="experience"] > li');
      await expect(items).toHaveCount(experience.length);
      for (const [index, entry] of experience.entries()) {
        const item = items.nth(index);
        await expect(item.locator('h3')).toHaveText(entry.position[locale]);
        await expect(item.locator('[data-period]')).toHaveText(formatPeriod(locale, entry.period));
        for (const words of [entry.organisation, entry.location, entry.summary]) await expect(item).toContainText(words[locale]);
        await expect(item).toContainText(t.experience.training);
        await expect(item.getByRole('list', { name: t.experience.highlights }).locator('li')).toHaveText(entry.highlights.map((highlight) => highlight[locale]));
        await expect(item.locator('details')).toHaveCount(0);
      }
    });

    test(`${url} links a public project and leaves a described one unlinked`, async ({ page }) => {
      await page.goto(url);
      const found = await page.locator('[data-entry="project"]').evaluateAll((nodes) =>
        nodes.map((node) => ({
          name: node.querySelector('h3')?.textContent?.trim() ?? '',
          links: [...node.querySelectorAll('a[href]')].map((link) => link.getAttribute('href')),
        })),
      );

      // The entries in the order the collection was sorted into, each with the
      // destinations it allows: a described project is private work and points
      // at nothing.
      const expected = projects.map((entry) => ({
        name: entry.name,
        links:
          entry.visibility === 'public'
            ? [entry.links?.repository, entry.links?.live].filter((href): href is string => Boolean(href))
            : [],
      }));
      expect(found).toEqual(expected);
      expect(expected.some((entry) => entry.links.length > 0)).toBe(true);
    });
  }
});

for (const { width, height, columns } of [
  { width: 360, height: 780, columns: 1 },
  { width: 1440, height: 900, columns: 2 },
]) {
  test.describe(`at ${width} pixels wide`, () => {
    test.use({ viewport: { width, height } });

    for (const locale of locales) {
      const url = at(`/${locale}/`);

      test(`${url} lays each entry in ${columns === 1 ? 'one column' : 'two columns, the name on the reading side'}`, async ({ page }) => {
        await page.goto(url);
        await page.evaluate(() => document.fonts.ready);
        const entries = await page.locator(':is([data-entry="project"], [data-entry="experience"])').evaluateAll((nodes) =>
          nodes.map((node) => [...node.children].map((child) => child.getBoundingClientRect().toJSON())),
        );
        expect(entries.length).toBe(projects.length + experience.length);
        for (const [index, [name, says]] of entries.entries()) {
          if (columns === 1) expect(says.top, `entry ${index} on ${url}`).toBeGreaterThanOrEqual(name.bottom);
          else if (locale === 'ar') expect(name.left, `entry ${index} on ${url}`).toBeGreaterThanOrEqual(says.right);
          else expect(name.right, `entry ${index} on ${url}`).toBeLessThanOrEqual(says.left);
        }
        expect(await page.evaluate(() => document.documentElement.scrollWidth), `scrollWidth of ${url}`).toBeLessThanOrEqual(width);
      });
    }
  });
}

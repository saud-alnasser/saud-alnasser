import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test, type Page } from '@playwright/test';
import { parse as parseYaml } from 'yaml';
import { motifs, slug } from '../src/lib/motifs';
import { isShown } from '../src/lib/shown';
import { woven } from '../src/lib/woven';
import { at, locales, type Locale } from './pages';

// The cloth: a thread down it is a technology, a band across it a project,
// and picking threads answers which bands hold all of them. What it should
// answer is worked out here from src/content/ alone, never from
// src/lib/threads.ts, so the weave cannot be wrong in the same way twice.

const content = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'content');
const collection = (name: string) =>
  readdirSync(path.join(content, name))
    .filter((file) => file.endsWith('.yaml'))
    .map((file) => ({ id: file.replace(/\.yaml$/, ''), ...parseYaml(readFileSync(path.join(content, name, file), 'utf8')) }));

const projects = collection('projects').filter((entry) => isShown(entry));
const groups = collection('skills');
const topics: string[] = parseYaml(readFileSync(path.join(content, 'self-study.yaml'), 'utf8')).selfStudy.topics.map((topic: { en: string }) => topic.en.toLowerCase());
const selfStudy = 'self-study';

// Every thread's bands: the shown projects that name the technology or that
// its group's backing names, and the self-study where a course taught it.
const names = [...new Set([...groups.flatMap((group) => group.keywords as string[]), ...projects.flatMap((entry) => entry.technologies as string[])])];
const bands = new Map(
  names.map((name) => {
    const backed: string[] = groups.flatMap((group) => group.backing?.[name]?.by ?? []);
    return [
      slug(name),
      new Set([
        ...projects.filter((entry) => entry.technologies.includes(name) || backed.includes(`projects/${entry.id}`)).map((entry) => entry.id as string),
        ...(topics.includes(name.toLowerCase()) ? [selfStudy] : []),
      ]),
    ];
  }),
);
const together = (slugs: string[]) => [...new Set([...projects.map((entry) => entry.id as string), selfStudy])].filter((band) => slugs.every((one) => bands.get(one)!.has(band))).sort();

// What the page answers: the bands its line names, and the tags lit on the
// cloth. The one thread the self-study alone holds is answered in a sentence.
const answer = (page: Page) =>
  page.evaluate(() => {
    const bar = document.querySelector<HTMLElement>('[data-picked]')!;
    const line = bar.querySelector('[data-picked-line]')!;
    return {
      shown: !bar.hidden,
      line: line.textContent ?? '',
      named: [...line.querySelectorAll('a')].map((link) => (link.hash === '#courses' ? 'self-study' : link.hash.replace('#project-', ''))).sort(),
      lit: [...document.querySelectorAll('[data-tag][data-on]')].map((tag) => tag.getAttribute('data-tag')!).sort(),
      picked: [...bar.querySelectorAll('[data-thread]')].map((button) => button.getAttribute('data-thread')!),
    };
  });

function expectAnswer(found: Awaited<ReturnType<typeof answer>>, locale: Locale, slugs: string[]) {
  const expected = together(slugs);
  const what = slugs.join(' and ');
  expect(found.shown, `the bar shows for ${what}`).toBe(true);
  expect(found.lit, `the bands lit for ${what}`).toEqual(expected);
  if (expected.length === 0) expect(found.line, `no band holds ${what}`).toBe(woven[locale].apart);
  else if (slugs.length === 1 && expected[0] === selfStudy && expected.length === 1) expect(found.line).toBe(woven[locale].studied);
  else expect(found.named, `the bands named for ${what}`).toEqual(expected);
}

// Where a thread's end hangs at the foot of the cloth, brought to the middle
// of the window: at the bottom of it, the bar a pick opens would lie over it.
const end = (page: Page, thread: string) =>
  page.evaluate((thread) => {
    const cloth = document.querySelector('[data-cloth]')!;
    window.scrollBy(0, cloth.getBoundingClientRect().bottom - window.innerHeight / 2);
    const column = cloth.querySelector(`[data-column][data-cell="${thread}"]`)!.getBoundingClientRect();
    return { x: column.left + column.width / 2, y: cloth.getBoundingClientRect().bottom - 8 };
  }, thread);

const swatch = (page: Page, thread: string) => page.locator(`main .sampler [data-thread="${thread}"]`).first();

for (const locale of locales) {
  const url = at(`/${locale}/`);

  test.describe(`the cloth on /${locale}/`, () => {
    test('weaves a thread for every technology the record names, and a band for every project', async ({ page }) => {
      await page.goto(url);
      const columns = await page.locator('[data-column]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-cell')));
      expect([...columns].sort()).toEqual([...bands.keys()].sort());
      const tags = await page.locator('[data-tag]').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-tag')));
      expect([...tags].sort()).toEqual([...projects.map((entry) => entry.id), selfStudy].sort());
    });

    test('names a thread and its motif under the pointer', async ({ page }) => {
      await page.goto(url);
      const place = await end(page, slug('Rust'));
      await page.mouse.move(place.x, place.y);
      await expect(page.locator('[data-pointer]')).toBeVisible();
      await expect(page.locator('[data-pointer]')).toContainText('Rust');
      await expect(page.locator('[data-pointer]')).toContainText(motifs.Rust!.reads[locale]!);
    });

    test('answers each thread picked by its end with the bands the content gives it', async ({ page }) => {
      await page.goto(url);
      for (const thread of bands.keys()) {
        const place = await end(page, thread);
        await page.mouse.click(place.x, place.y);
        const found = await answer(page);
        expect(found.picked, `the thread under the end of ${thread}`).toEqual([thread]);
        expectAnswer(found, locale, [thread]);
        await page.mouse.click(place.x, place.y);
        expect((await answer(page)).shown, `pressing ${thread} again lets it go`).toBe(false);
      }
    });

    test('answers every pair of threads with the bands that hold both', async ({ page }) => {
      await page.goto(url);
      const slugs = [...bands.keys()];
      const pairs = slugs.flatMap((one, index) => slugs.slice(index + 1).map((other) => [one, other] as const));
      const found = await page.evaluate((pairs) => {
        const press = (thread: string) => document.querySelector<HTMLElement>(`[data-column][data-cell="${thread}"]`)!;
        const cloth = document.querySelector('[data-cloth]')!;
        const click = (thread: string) => {
          const box = press(thread).getBoundingClientRect();
          cloth.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: box.left + box.width / 2, clientY: box.top + 5 }));
        };
        return pairs.map(([one, other]) => {
          click(one);
          click(other);
          const line = document.querySelector('[data-picked-line]')!;
          const named = [...line.querySelectorAll('a')].map((link) => (link.hash === '#courses' ? 'self-study' : link.hash.replace('#project-', ''))).sort();
          const lit = [...document.querySelectorAll('[data-tag][data-on]')].map((tag) => tag.getAttribute('data-tag')!).sort();
          const text = line.textContent ?? '';
          click(one);
          click(other);
          return { one, other, named, lit, text };
        });
      }, pairs);
      expect(found).toEqual(
        pairs.map(([one, other]) => {
          const expected = together([one, other]);
          return { one, other, named: expected, lit: expected, text: expected.length ? expect.any(String) : woven[locale].apart };
        }),
      );
    });

    test('gives each skill and each project the threads of its own', async ({ page }) => {
      await page.goto(url);
      for (const entry of projects) {
        const own = await page.locator(`[data-work="${entry.id}"] [data-thread]`).evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-thread')!));
        expect([...own].sort(), `the threads of ${entry.name}`).toEqual([...bands].filter(([, held]) => held.has(entry.id)).map(([thread]) => thread).sort());
      }
      await swatch(page, slug('TypeScript')).click();
      await expect(page.locator(`main [data-thread="${slug('TypeScript')}"][aria-pressed="false"]`)).toHaveCount(0);
      expectAnswer(await answer(page), locale, [slug('TypeScript')]);
    });

    test('is let go by the bar, by Escape, and by pressing again, and leaves nothing behind', async ({ page }) => {
      await page.goto(url);
      const left = () =>
        page.evaluate(() => ({
          shown: !document.querySelector<HTMLElement>('[data-picked]')!.hidden,
          marks: document.querySelectorAll('[data-own] > *, [data-picked-threads] > *, [data-on]').length,
          pressed: document.querySelectorAll('[aria-pressed="true"]').length,
          picking: document.documentElement.hasAttribute('data-picking'),
        }));
      const nothing = { shown: false, marks: 0, pressed: 0, picking: false };
      const thread = swatch(page, slug('Rust'));
      for (const how of ['bar', 'Escape', 'again'] as const) {
        await thread.click();
        await expect(page.locator('[data-picked]')).toBeVisible();
        if (how === 'bar') await page.locator('[data-let-go]').click();
        else if (how === 'Escape') await page.keyboard.press('Escape');
        else await thread.click();
        expect(await left(), `after letting go by ${how}`).toEqual(nothing);
      }
    });

    test('works from the keyboard and never loses the focus', async ({ page }) => {
      await page.goto(url);
      const focused = () => page.evaluate(() => ({ thread: document.activeElement?.getAttribute('data-thread') ?? null, bar: Boolean(document.activeElement?.closest('[data-picked]')) }));
      const [first, second] = [slug('Rust'), slug('TypeScript')];
      for (const thread of [first, second]) {
        await swatch(page, thread).focus();
        await page.keyboard.press('Enter');
      }
      expectAnswer(await answer(page), locale, [first, second]);

      // Unpicked in the bar, the focus goes to the thread left there, and
      // then to the last one's own swatch.
      await page.locator(`[data-picked] [data-thread="${second}"]`).focus();
      await page.keyboard.press('Space');
      expect(await focused()).toEqual({ thread: first, bar: true });
      await page.keyboard.press('Space');
      expect(await focused()).toEqual({ thread: first, bar: false });

      await page.keyboard.press('Enter');
      await page.locator('[data-let-go]').focus();
      await page.keyboard.press('Enter');
      expect(await focused()).toEqual({ thread: first, bar: false });
    });

    // A screen reader announces what changes in a region it already knows, so
    // the answer is written where one stood before the first pick.
    test('tells a screen reader each answer, the first among them', async ({ page }) => {
      await page.goto(url);
      const said = page.getByRole('status');
      await expect(said).toHaveCount(1);
      await expect(said).toBeEmpty();
      const before = await said.elementHandle();
      await swatch(page, slug('Rust')).click();
      for (const id of together([slug('Rust')])) {
        const name = projects.find((entry) => entry.id === id)?.name ?? woven[locale].selfStudy;
        await expect(said).toContainText(name);
      }
      expect(await said.evaluate((node, first) => node === first, before), 'the same region as before').toBe(true);
      await page.keyboard.press('Escape');
      await expect(said).toBeEmpty();
    });

    // What the record knows is what a project lists, so that is all the answer
    // may say: most of these projects are Git repositories, and none lists Git.
    test('never says a project went without a technology it only does not list', async ({ page }) => {
      await page.goto(url);
      const studied = [...bands].filter(([, held]) => held.size === 1 && held.has(selfStudy)).map(([thread]) => thread);
      expect(studied).toContain(slug('Git'));
      await swatch(page, slug('Git')).click();
      await expect(page.locator('[data-picked-line]')).toHaveText(locale === 'en' ? 'Learned in self-study. No project here lists it.' : 'من التعلم الذاتي، ولا يذكره مشروع هنا.');
    });

    test('keeps Escape for what is open over the page', async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(url);
      await swatch(page, slug('Rust')).click();
      await page.locator('[data-language-menu] summary').click();
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-language-menu]')).not.toHaveAttribute('open');
      await expect(page.locator('[data-picked]')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('[data-picked]')).toBeHidden();
    });

    test('stores and sends nothing that is picked', async ({ page }) => {
      await page.goto(url, { waitUntil: 'networkidle' });
      const asked: string[] = [];
      page.on('request', (request) => asked.push(request.url()));
      await swatch(page, slug('Rust')).click();
      await page.waitForTimeout(300);
      expect(asked).toEqual([]);
      expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, '']);
    });
  });

  for (const { width, height } of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test.describe(`threads picked on /${locale}/ at ${width} by ${height}`, () => {
      test.use({ viewport: { width, height }, hasTouch: width < 500 });

      test('leave the end of the page and the footer in view', async ({ page }) => {
        await page.goto(url);
        await swatch(page, slug('Rust')).click();
        await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForTimeout(100);
        const found = await page.evaluate(() => {
          const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
          return { main: box('main').bottom, bar: box('[data-picked]'), footer: box('body > footer'), width: document.documentElement.scrollWidth };
        });
        expect(found.bar.top, 'the bar rests below the page').toBeGreaterThanOrEqual(found.main - 1);
        expect(found.bar.bottom, 'and above the footer').toBeLessThanOrEqual(found.footer.top + 1);
        expect(found.width).toBeLessThanOrEqual(width);
      });
    });
  }

  // Ten threads make the bar tall on a small phone, and what takes the focus
  // still has to stop clear of it.
  test.describe(`the bar on /${locale}/ at its tallest`, () => {
    test.use({ viewport: { width: 320, height: 568 } });

    test('never hides what has the focus', async ({ page }) => {
      await page.goto(url);
      await expect(page.locator('html')).not.toHaveAttribute('data-parts-wait');
      await page.evaluate((slugs) => {
        for (const one of slugs) document.querySelector<HTMLElement>(`main .sampler [data-thread="${one}"]`)!.click();
      }, groups.flatMap((group) => group.keywords as string[]).slice(0, 10).map(slug));
      await page.locator('#about').evaluate((node) => node.scrollIntoView());
      for (let press = 0; press < 110; press += 1) {
        await page.keyboard.press('Tab');
        const found = await page.evaluate(() => {
          const element = document.activeElement!;
          const bar = document.querySelector('[data-picked]')!;
          if (!element.closest('main')) return null;
          return { name: element.textContent!.trim().slice(0, 30), top: element.getBoundingClientRect().top, bar: bar.getBoundingClientRect().top };
        });
        if (found) expect(found.top, `${found.name} shows above the bar`).toBeLessThan(found.bar);
      }
    });
  });

  test.describe(`the cloth on /${locale}/ under a finger`, () => {
    test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

    test('picks the thread that was tapped, and shows no pointer name', async ({ page }) => {
      await page.goto(url);
      for (const thread of [...bands.keys()].filter((_, index) => index % 6 === 0)) {
        const place = await end(page, thread);
        await page.touchscreen.tap(place.x, place.y);
        expectAnswer(await answer(page), locale, [thread]);
        await expect(page.locator('[data-pointer]')).toBeHidden();
        await page.touchscreen.tap(place.x, place.y);
      }
    });
  });

  test.describe(`the cloth on /${locale}/ with JavaScript disabled`, () => {
    test.use({ javaScriptEnabled: false });

    test('still shows the record, and offers nothing it cannot do', async ({ page }) => {
      await page.goto(url);
      await expect(page.locator('[data-cloth]')).toBeVisible();
      for (const element of await page.locator('[data-needs-script]').all()) await expect(element).toBeHidden();
      // Nothing in the page's content can be pressed or reached by Tab that
      // would not answer.
      expect(await page.locator('main [data-thread]').count()).toBeGreaterThan(bands.size);
      await expect(page.locator('main button:enabled')).toHaveCount(0);
      await expect(page.locator('[data-picked]')).toBeHidden();
      await expect(page.locator('[data-work]')).toHaveCount(projects.length);
    });
  });
}

// A technology with no drawing of its own gets one made from its name, so a
// project can be added to the content before anyone draws for it.
test('every thread has a motif, and no two of the drawn ones are alike', () => {
  const drawn = Object.values(motifs).map(({ rows }) => rows.join('/'));
  expect(new Set(drawn).size).toBe(drawn.length);
  for (const [name, { rows, reads }] of Object.entries(motifs)) {
    expect(rows.map((row) => row.length), `the motif of ${name} is nine stitches by ten`).toEqual(Array(10).fill(9));
    expect(reads.en && reads.ar, `the motif of ${name} is named in both languages`).toBeTruthy();
  }
  expect(new Set(names.map(slug)).size, 'no two technologies share a thread').toBe(names.length);
});

import { expect, test } from './test';
import { sections } from '../src/lib/sections';
import { at, atFoot, belowHeader, locales, pages } from './pages';

// How a page arrives. The parts of the home page far below the first screen
// are laid out once the page is idle (`rest` in src/scripts/page.js), and the
// text is drawn in a stand-in of the same width until its own face is in
// (src/layouts/Base.astro). Both are only worth having if nobody can tell: a
// jump made before the page is idle has to land where it would have, and
// nothing may move when a face arrives.

for (const { width, height } of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  test.describe(`arriving at ${width} by ${height}`, () => {
    test.use({ viewport: { width, height } });

    for (const locale of locales) {
      const home = at(`/${locale}/`);

      test(`${home} lands every jump made before it is idle`, async ({ page }) => {
        // The browser's word that it is idle never comes, so every part is
        // still waiting when the link is pressed.
        await page.addInitScript(() => {
          window.requestIdleCallback = () => 0;
        });
        for (const id of sections.slice(1)) {
          await page.goto(home);
          await expect(page.locator('html')).toHaveAttribute('data-parts-wait', '');
          await page.evaluate((id) => document.querySelector<HTMLElement>(`a[data-section-link="${id}"]`)!.click(), id);
          await expect(page).toHaveURL(`${home}#${id}`);
          await expect(page.locator('html')).not.toHaveAttribute('data-parts-wait');
          const gap = await belowHeader(page, id);
          expect(gap, `#${id} below the header`).toBeGreaterThanOrEqual(0);
          if (!(await atFoot(page))) expect(gap, `#${id} just below the header`).toBeLessThanOrEqual(24);
        }
      });

      test(`${home} has every part laid out once it is idle, and a page opened at a section never waits`, async ({ page }) => {
        await page.goto(home);
        await expect(page.locator('html')).not.toHaveAttribute('data-parts-wait');
        await page.goto('about:blank');
        await page.addInitScript(() => {
          window.requestIdleCallback = () => 0;
        });
        await page.goto(`${home}#skills`);
        await expect(page.locator('html')).not.toHaveAttribute('data-parts-wait');
        expect(await belowHeader(page, 'skills')).toBeGreaterThanOrEqual(0);
      });
    }

    for (const path of pages) {
      test(`${path} holds still as its faces arrive`, async ({ page }) => {
        // A phone places letters between its pixels. Linux at a desktop's
        // density rounds each one to a whole pixel, which widens a line by
        // several and breaks it where no phone would.
        if (width < 768) {
          await page.addInitScript(() => {
            const sheet = new CSSStyleSheet();
            sheet.replaceSync('* { text-rendering: geometricPrecision !important; }');
            document.adoptedStyleSheets = [sheet];
          });
        }
        await page.addInitScript(() => {
          type Shift = PerformanceEntry & { value: number; sources: { node: Node | null; previousRect: DOMRect; currentRect: DOMRect }[] };
          const shifts: { value: number; moved: string[] }[] = ((window as unknown as { shifts: unknown }).shifts = [] as never);
          new PerformanceObserver((list) => {
            for (const { value, sources } of list.getEntries() as Shift[]) {
              const moved = sources.map(({ node, previousRect: was, currentRect: is }) => `${node?.textContent?.trim().slice(0, 24)}: ${[was.x, was.y, was.width, was.height].map(Math.round)} to ${[is.x, is.y, is.width, is.height].map(Math.round)}`);
              shifts.push({ value, moved });
            }
          }).observe({ type: 'layout-shift', buffered: true });
        });
        // Every face held back until the page has been painted without it, and
        // Kufam let in before the rest: in which order they come is chance,
        // and a page between two of them moved the most.
        let release = () => {};
        const painted = new Promise<void>((resolve) => (release = resolve));
        await page.route('**/*.woff2', async (route) => {
          await painted;
          if (!route.request().url().includes('Kufam')) await new Promise((resolve) => setTimeout(resolve, 150));
          await route.fallback();
        });
        await page.goto(path, { waitUntil: 'commit' });
        await page.waitForFunction(() => performance.getEntriesByType('paint').length > 0);
        await page.waitForTimeout(200);
        release();
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(200);
        // What moved, and which stand-ins this machine has: a failure on
        // another machine cannot be looked at, so it has to say.
        const { shifts, standIns } = await page.evaluate(() => ({
          shifts: (window as unknown as { shifts: { value: number; moved: string[] }[] }).shifts,
          standIns: [...document.fonts].filter((face) => face.family.includes('fallback')).map((face) => `${face.family} ${face.weight} ${face.status}`),
        }));
        const shift = shifts.reduce((sum, { value }) => sum + value, 0);
        expect(shift, `how far ${path} moves: ${JSON.stringify({ shifts, standIns })}`).toBeLessThanOrEqual(0.05);
      });
    }
  });
}

import { expect, test, type Page } from '@playwright/test';
import { sections } from '../src/lib/sections';
import { at, atFoot, belowHeader, jumped, locales } from './pages';

// An address that names a section, opened where nothing is cached and the
// connection is slow: the page is laid out in the fallback, the browser jumps
// to the section, and only then do the bundled faces arrive and change the
// height of everything above it. A browser with scroll anchoring moves the
// page to make up for that; Safari on iOS has none, and there the heading
// ended under the header, by up to 104px (measured on 2026-12-23). The script
// aims at the section again once the faces are in, and never once the reader
// has moved.
//
// Scroll anchoring is off here, which is what stands in for such a browser.
// Chromium also makes its jump a second time when the faces come before the
// load event, so they come after it: the stylesheet is served without its
// `@font-face` rules, and the test puts the same rules back when it is ready.

async function withoutAnchoring(page: Page) {
  await page.addInitScript(() => {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync('* { overflow-anchor: none !important; }');
    document.adoptedStyleSheets = [sheet];
  });
}

// Keeps the faces from the next page; what it returns brings them in and waits
// for the page to be laid out in them.
async function hold(page: Page) {
  let rules = '';
  await page.route('**/*.css', async (route) => {
    const response = await route.fetch();
    const css = await response.text();
    rules = (css.match(/@font-face\s*\{[^}]*\}/g) ?? []).join('\n');
    await route.fulfill({ response, body: css.replace(/@font-face\s*\{[^}]*\}/g, '') });
  });
  return async () => {
    await page.waitForLoadState('load');
    const loaded = await page.evaluate(async (rules) => {
      const frames = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const style = document.createElement('style');
      style.textContent = rules;
      document.head.append(style);
      await frames();
      await document.fonts.ready;
      await frames();
      return [...document.fonts].filter((face) => face.status === 'loaded').length;
    }, rules);
    expect(loaded, 'the faces came in').toBeGreaterThan(1);
  };
}

// The jump in the fallback, on screen. The browser may jump again until the load
// event has passed and the jump has been drawn, so both are waited for.
const jumpedInFallback = async (page: Page, id: string) => {
  await page.waitForLoadState('load');
  await expect
    .poll(async () => {
      const gap = await belowHeader(page, id).catch(() => -1);
      return gap >= 0 && (gap <= 24 || (await atFoot(page)));
    })
    .toBe(true);
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
};

const scrollY = (page: Page) => page.evaluate(() => window.scrollY);

for (const { width, height } of [
  { width: 1440, height: 900 },
  { width: 390, height: 844 },
]) {
  test.describe(`at ${width} by ${height}, the faces arriving after the jump`, () => {
    test.use({ viewport: { width, height } });

    for (const locale of locales) {
      const home = at(`/${locale}/`);

      for (const id of sections) {
        test(`${home}#${id} ends with its heading below the header`, async ({ page }) => {
          await withoutAnchoring(page);
          const letGo = await hold(page);
          await page.goto(`${home}#${id}`, { waitUntil: 'commit' });
          await jumpedInFallback(page, id);
          await letGo();
          const gap = await belowHeader(page, id);
          expect(gap, `#${id} below the header`).toBeGreaterThanOrEqual(0);
          if (gap > 24) expect(await atFoot(page), `#${id} lower than just below the header only at the foot`).toBe(true);
        });
      }
    }
  });
}

// The page hears of the browser's jump a frame late. Where the faces come in
// that frame, the section has already been moved by the time it looks, which
// is not the reader's doing. The move is made here, just before it looks.
test('a section moved in the frame of the jump itself is still aimed at', async ({ page }) => {
  await withoutAnchoring(page);
  await page.addInitScript(() => {
    const move = () => document.querySelector('main')!.style.setProperty('padding-top', '120px');
    window.addEventListener('scroll', move, { once: true });
  });
  const letGo = await hold(page);
  await page.goto(`${at('/ar/')}#education`, { waitUntil: 'load' });
  await expect(page.locator('main')).toHaveCSS('padding-top', '120px');
  await letGo();
  const gap = await belowHeader(page, 'education');
  expect(gap).toBeGreaterThanOrEqual(0);
  expect(gap).toBeLessThanOrEqual(24);
});

test.describe('a reader who has moved is left where they are', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  const ways: Record<string, (page: Page) => Promise<void>> = {
    'the wheel': (page) => page.mouse.wheel(0, -400),
    'the keyboard': (page) => page.keyboard.press('PageUp'),
  };

  for (const [way, move] of Object.entries(ways)) {
    test(`by ${way}, before the faces arrive`, async ({ page }) => {
      await withoutAnchoring(page);
      const letGo = await hold(page);
      await page.goto(`${at('/ar/')}#education`, { waitUntil: 'commit' });
      await jumpedInFallback(page, 'education');
      const jumpedTo = await scrollY(page);
      await page.mouse.move(700, 500);
      await move(page);
      await expect.poll(() => scrollY(page)).toBeLessThan(jumpedTo - 100);
      await expect(async () => {
        const before = await scrollY(page);
        await page.waitForTimeout(150);
        expect(await scrollY(page)).toBe(before);
      }).toPass();
      const chosen = await scrollY(page);
      await letGo();
      expect(await scrollY(page)).toBe(chosen);
    });
  }

  // A tap on the status bar of a phone, or a screen reader, scrolls the page
  // with no press, key or wheel for it to hear.
  test('with no input the page can hear, before the faces arrive', async ({ page }) => {
    await withoutAnchoring(page);
    const letGo = await hold(page);
    await page.goto(`${at('/ar/')}#education`, { waitUntil: 'commit' });
    await jumpedInFallback(page, 'education');
    await page.evaluate(() => window.scrollTo(0, 0));
    await letGo();
    expect(await scrollY(page)).toBe(0);
  });

  // A press counts by itself: the reader may be selecting text or opening
  // something where they are.
  test('by a press that scrolls nothing', async ({ page }) => {
    await withoutAnchoring(page);
    const letGo = await hold(page);
    await page.goto(`${at('/ar/')}#education`, { waitUntil: 'commit' });
    await jumpedInFallback(page, 'education');
    const chosen = await scrollY(page);
    await page.mouse.click(5, 600);
    await letGo();
    expect(await scrollY(page)).toBe(chosen);
  });

  // A link to highlighted text can name a section as well. The browser goes to
  // the text, and hides that part of the address from the page.
  test('at the text a link quotes, not at the section it also names', async ({ page }) => {
    const quoted = page.locator('main').getByText('Mudaraj').first();
    const letGo = await hold(page);
    await page.goto(`${at('/en/')}#education:~:text=Mudaraj`);
    await expect(quoted).toBeInViewport();
    await letGo();
    await expect(quoted).toBeInViewport();
    await expect(page.locator('#education')).not.toBeInViewport();
  });

  // On a reload the browser restores the reader's place, not the anchor's.
  test('on a reload further up the page', async ({ page }) => {
    await withoutAnchoring(page);
    await page.goto(`${at('/ar/')}#education`);
    await jumped(page, 'education');
    await page.evaluate(() => window.scrollTo(0, 900));
    const letGo = await hold(page);
    await page.reload({ waitUntil: 'commit' });
    await expect.poll(() => scrollY(page)).toBe(900);
    await letGo();
    expect(await scrollY(page)).toBe(900);
  });
});

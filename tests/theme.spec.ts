import { expect, test } from '@playwright/test';
import { at, background, control, storageKey } from './pages';

// The themes: the page follows the system preference, the
// control overrides it, a reload keeps the choice, and print is always light.

const rootBackground = () =>
  getComputedStyle(document.documentElement).backgroundColor;

test('the page follows the system preference with nothing stored', async ({ page, colorScheme }) => {
  await page.goto(at('/en/'));
  expect(await page.evaluate((key) => localStorage.getItem(key), storageKey)).toBeNull();
  expect(await page.evaluate(rootBackground)).toBe(background[colorScheme === 'dark' ? 'dark' : 'light']);
});

test('the theme control switches the palette and a reload keeps it', async ({ page, colorScheme }) => {
  const initial = colorScheme === 'dark' ? 'dark' : 'light';
  const chosen = initial === 'dark' ? 'light' : 'dark';

  await page.goto(at('/en/'));
  await page.locator(control).click();
  expect(await page.evaluate(rootBackground)).toBe(background[chosen]);
  expect(await page.evaluate((key) => localStorage.getItem(key), storageKey)).toBe(chosen);
  await expect(page.locator('html')).toHaveAttribute('data-theme', chosen);

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', chosen);
  expect(await page.evaluate(rootBackground)).toBe(background[chosen]);

  // And back, so the control is not a one-way switch.
  await page.locator(control).click();
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', initial);
  expect(await page.evaluate(rootBackground)).toBe(background[initial]);
});

test('the control shows the icon of the theme it switches to', async ({ page, colorScheme }) => {
  // Under the light palette the control offers the dark theme, so it shows
  // the moon; under the dark palette, the sun. Both icons are in the markup
  // and the stylesheet shows one, with its label, so the visible icon and
  // the accessible name change together with the palette.
  const dark = colorScheme === 'dark';
  const moon = page.locator(`${control} svg[data-icon="moon"]`);
  const sun = page.locator(`${control} svg[data-icon="sun"]`);

  await page.goto(at('/en/'));
  await expect(dark ? sun : moon).toBeVisible();
  await expect(dark ? moon : sun).toBeHidden();
  await expect(page.locator(control)).toHaveAccessibleName(dark ? 'Switch to Light theme' : 'Switch to Dark theme');

  await page.locator(control).click();
  await expect(dark ? moon : sun).toBeVisible();
  await expect(dark ? sun : moon).toBeHidden();
  await expect(page.locator(control)).toHaveAccessibleName(dark ? 'Switch to Dark theme' : 'Switch to Light theme');
});

// Both document pages print the same way, because both are the same template
// (src/components/CvDocument.astro).
for (const route of ['/en/cv/', '/en/resume/'] as const) {
  test(`printing ${route} applies the light palette with dark stored`, async ({ page }) => {
    await page.addInitScript((key) => localStorage.setItem(key, 'dark'), storageKey);
    await page.goto(at(route));
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(rootBackground), 'on screen the stored dark palette applies').toBe(background.dark);

    await page.emulateMedia({ media: 'print' });
    expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toBe('light');
    expect(await page.evaluate(rootBackground), 'in print the page is white').toBe('rgb(255, 255, 255)');
    // The chrome around the document, and the download control above it, are
    // off the page.
    await expect(page.locator('body > header')).toBeHidden();
    await expect(page.locator('.cv-actions')).toBeHidden();

    // Nothing inside the document declares a background colour. It used to:
    // the section headings sat in a tinted band, which is a background, and a
    // browser drops background colours when printing unless the page insists
    // with `print-color-adjust: exact`. The redesign replaced the band with a
    // rule, and a border is not a background, so the document stopped needing
    // that declaration and stopped depending on the reader's
    // background-graphics setting along with it. This asserts the absence,
    // because the absence is the guarantee: a future background would print
    // or not print according to a setting nobody here controls.
    const painted = await page.locator('article.cv').evaluate((article) => {
      const transparent = (value: string) => value === 'transparent' || value === 'rgba(0, 0, 0, 0)';
      return [article, ...article.querySelectorAll('*')]
        .filter((element) => !transparent(getComputedStyle(element).backgroundColor))
        .map((element) => `${element.tagName.toLowerCase()}.${element.className}`);
    });
    expect(painted, 'nothing in the document paints a background, so nothing needs print-color-adjust').toEqual(
      [],
    );
  });
}

test('both documents print at 10pt, and no smaller', async ({ page }) => {
  // The one page the resume has is bought with what it says and the space
  // around it, never with the type size: 10pt is the floor.
  for (const route of ['/en/cv/', '/en/resume/']) {
    await page.goto(at(route));
    await page.emulateMedia({ media: 'print' });
    const size = await page.evaluate(() => Number.parseFloat(getComputedStyle(document.documentElement).fontSize));
    expect(size, `${route} in the pixels a browser reports`).toBeCloseTo((10 * 96) / 72, 1);
  }
});

// What the tests share: the routes the site publishes, under the base path
// the config gives it, the width of each route's content column, and the
// palette values they assert on, taken from src/styles/global.css so a
// failure names the colour that was expected.

import { expect } from '@playwright/test';
import { base } from '../astro.config.mjs';
import { forwards as forwarded } from '../src/lib/forwards';
import { joinBase } from '../src/lib/paths';
import { sections } from '../src/lib/sections';

export const locales = ['en', 'ar'] as const;
export const routes = ['/', '/cv/', '/resume/'] as const;

export type Locale = (typeof locales)[number];
export type Route = (typeof routes)[number];

// The width of `main` at 1440 pixels, in pixels, per route: the `column`
// each page passes to src/layouts/Base.astro, `grid` at the page's whole
// width for the home page, whose cloth needs it, and `document` at max-w-3xl
// for the two document pages.
export const columns: Record<Route, number> = {
  '/': 1408,
  '/cv/': 768,
  '/resume/': 768,
};

// A path on the site as the server publishes it, under the base path from
// astro.config.mjs: at("/en/") is "/saud-alnasser/en/".
export const at = (path: string) => joinBase(base, path);

// Every page of the site, as at("/en/"), at("/ar/cv/"), and so on.
export const pages = locales.flatMap((locale) => routes.map((route) => at(`/${locale}${route}`)));

// The same pages with what a test needs to know about each: its language,
// its route, and the width its column takes.
export const pageList = locales.flatMap((locale) =>
  routes.map((route) => ({ locale, route, path: at(`/${locale}${route}`), width: columns[route] })),
);

// The addresses that were pages and now only forward to a section of the
// home page (src/lib/forwards.ts), in both languages: not pages, so none of
// the suites above visits them; tests/forwards.spec.ts does.
export const forwards = locales.flatMap((locale) =>
  forwarded.map(({ route, section }) => ({ locale, path: at(`/${locale}${route}`), section })),
);

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'ar' : 'en');

// How far below the sticky header's bottom edge a heading sits: zero where
// it touches, negative where the header covers it.
export const belowHeader = (page: import('@playwright/test').Page, id: string) =>
  page.evaluate((id) => {
    const header = document.querySelector('body > header')!.getBoundingClientRect();
    return document.getElementById(id)!.getBoundingClientRect().top - header.bottom;
  }, id);

// Whether the page is scrolled as far as it goes.
export const atFoot = (page: import('@playwright/test').Page) =>
  page.evaluate(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2);

// Waits for the bundled faces. One that arrives late lays the page out again,
// which moves a place already read or already scrolled to. The browser asks for
// a face only once it lays out text drawn in it, so the layout is read first:
// before it, `ready` holds with nothing asked for.
export const faces = (page: import('@playwright/test').Page) =>
  page.evaluate(async () => {
    do {
      document.body.getBoundingClientRect();
      await document.fonts.ready;
    } while (document.fonts.status === 'loading');
  });

// Opens a page and waits for its faces.
export async function open(page: import('@playwright/test').Page, path: string) {
  await page.goto(path);
  await faces(page);
}

// Waits until every part of the home page is laid out, which happens once the
// page is idle (`rest` in src/scripts/page.js). Read before it, `innerText` of a
// part far below is empty.
export const laidOut = (page: import('@playwright/test').Page) =>
  expect(page.locator('html')).not.toHaveAttribute('data-parts-wait');

// Waits until the browser has made its jump to an anchor, and for the faces.
// The address changes and the page is there before the jump: read then, a
// heading stands where it does on an unscrolled page. This only waits; what
// the place must be is for the caller to read and judge afterwards.
//
// `top` is for a press on the home page itself, where the script leads the
// first section's link to the very top. The browser's own jump never does, so
// without it a page still at its top has not jumped.
export async function jumped(page: import('@playwright/test').Page, id: string, { top = false } = {}) {
  await expect(async () => {
    const gap = await belowHeader(page, id);
    expect(gap).toBeGreaterThanOrEqual(0);
    const led = top && id === sections[0] && (await page.evaluate(() => window.scrollY)) === 0;
    if (gap > 24 && !led) expect(await atFoot(page)).toBe(true);
  }, `the jump to #${id}`).toPass({ timeout: 5_000 });
  await faces(page);
}

// The `--background` token of each palette, as a browser reports it.
export const background = {
  light: 'rgb(244, 244, 246)',
  dark: 'rgb(20, 18, 22)',
} as const;

// The key and the control the page's script (src/scripts/page.js) uses,
// and the language menu it dismisses.
export const storageKey = 'theme';
export const control = '[data-theme-toggle]';
export const menu = '[data-language-menu]';

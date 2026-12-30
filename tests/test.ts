// Playwright's `test`, with the browser answered from dist/ and not over the
// network. Every spec imports from here.
//
// Each test has a browser context of its own, and each context opened its own
// connections to a local server. Windows keeps the port of a closed connection
// for two minutes, so one run held about 5,000 of the 16,384 a machine has, and
// beside another project's tests they ran out: ERR_ADDRESS_IN_USE, on tests
// that had nothing wrong. Answered here, a run opens no connection at all.
//
// A browser answered this way keeps no HTTP cache, so a second page fetches its
// faces again: no test here may count on one page's files being there for the
// next. Nor does a download come through here: the tests see that it starts and
// from which address, and the file itself is `pnpm check:dist`'s to check.

import { test as base, type BrowserContext } from '@playwright/test';
import { answer } from '../scripts/serve-dist.mjs';
import { origin } from './origin';

export * from '@playwright/test';

// Answers every request a context makes for the site. A test that makes a
// context of its own calls this on it. A test that holds a request back with
// `page.route` lets it go with `route.fallback()`, which leads here;
// `route.continue()` would ask the network, which has no such address.
export const answerFromDist = (context: BrowserContext) =>
  context.route(`${origin}/**`, async (route) => {
    const { status, headers, file } = await answer(route.request().url());
    await route.fulfill({ status, headers, path: file });
  });

export const test = base.extend({
  context: async ({ context }, use) => {
    await answerFromDist(context);
    await use(context);
  },
});

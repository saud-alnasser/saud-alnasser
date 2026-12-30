import { defineConfig, devices } from '@playwright/test';
import { origin } from './tests/origin';

// The browser tests under tests/ run against dist/, under the site's base path
// as Pages serves it, never the live site, so a pull request is judged on its
// own build. No server is started: tests/test.ts answers the browser from the
// files. Run after `pnpm build`:
//
//   pnpm test
//
// Every test runs twice, once per colour scheme, because both palettes must
// meet the contrast criterion and the theme control has to work from either
// starting point.
//
// Every test reads a settled page by default: reduced motion is asked for in
// the shared options, so no entrance, fold, or dialog is mid-transition when a
// test measures a colour or a box or clicks. The tests about motion ask for it
// back in their own context.

export default defineConfig({
  testDir: './tests',
  // Stops with `no-build` before the first test when dist/ is missing.
  globalSetup: './tests/built.ts',
  // The browser tests only; tests/skills.test.mjs and its like are Node tests that
  // `pnpm test:content` runs.
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: origin,
    // What tests/test.ts cannot answer, a download, finds no address and so opens
    // no connection either.
    launchOptions: { args: [`--host-resolver-rules=MAP ${new URL(origin).hostname} ~NOTFOUND`] },
    trace: 'retain-on-failure',
    reducedMotion: 'reduce',
  },
  projects: [
    {
      name: 'light',
      use: { ...devices['Desktop Chrome'], colorScheme: 'light' },
    },
    {
      name: 'dark',
      use: { ...devices['Desktop Chrome'], colorScheme: 'dark' },
    },
  ],
});

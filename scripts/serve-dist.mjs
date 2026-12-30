// A static server over dist/, under the site's base path, for anything that
// must run against the built output and never the live site: the PDF render and
// the Lighthouse run import `serve()` and close it when done. The Playwright
// tests take the same answers from `answer()` and start no server
// (tests/test.ts says why).
//
//   node scripts/serve-dist.mjs [port]
//
// It serves dist/ the way GitHub Pages serves a project site: under `base`
// from astro.config.mjs and nowhere else, so a link written without the base
// answers 404 here as it would live. The bare base redirects to the base with
// its slash, and a path ending in a slash serves its index.html. Run
// directly, the port defaults to 4173 and the address is printed once the
// server listens. It exits non-zero with the reason when dist/ has not been
// built, so a missing build reads as that rather than as every test failing
// to connect.

import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { base } from '../astro.config.mjs';
import { joinBase } from '../src/lib/paths.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

// Throws `no-build` when `directory` has no index.html.
export async function requireBuild(directory = dist) {
  try {
    await stat(path.join(directory, 'index.html'));
  } catch {
    throw new Error(`no-build: ${path.relative(root, directory) || directory} has no index.html; run \`pnpm build\` first`);
  }
}

// What Pages would answer for an address, given `directory` as the site: the
// status, the headers, and the file to send where there is one.
/** @returns {Promise<{ status: number, headers: Record<string, string>, file?: string }>} */
export async function answer(address, directory = dist) {
  // "/saud-alnasser/", or "/" when the site is served at the root.
  const prefix = joinBase(base, '/');
  let pathname = decodeURIComponent(new URL(address, 'http://localhost').pathname);
  if (`${pathname}/` === prefix) return { status: 301, headers: { location: prefix } };
  if (!pathname.startsWith(prefix)) return { status: 404, headers: {} };
  pathname = pathname.slice(prefix.length - 1);
  if (pathname.endsWith('/')) pathname += 'index.html';
  const file = path.join(directory, pathname);
  if (!file.startsWith(directory + path.sep)) return { status: 403, headers: {} };
  try {
    const info = await stat(file);
    if (!info.isFile()) throw new Error('not a file');
  } catch {
    return { status: 404, headers: {} };
  }
  return {
    status: 200,
    // The ten minutes Pages gives every file, so a face one page fetched is there
    // for the next.
    headers: {
      'content-type': types[path.extname(file)] ?? 'application/octet-stream',
      'cache-control': 'max-age=600',
    },
    file,
  };
}

// Serves `directory` on 127.0.0.1 under the base path. Port 0 takes an
// ephemeral one. Resolves to the origin, `at(path)` giving the full address
// of a path on the site, and a `close()`; throws `no-build` when the
// directory has no index.html.
export async function serve(directory, port = 0) {
  await requireBuild(directory);

  const server = http.createServer(async (request, response) => {
    const { status, headers, file } = await answer(request.url, directory);
    response.writeHead(status, headers);
    if (file) createReadStream(file).pipe(response);
    else response.end();
  });

  await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
  const { port: bound } = server.address();
  const origin = `http://127.0.0.1:${bound}`;
  return {
    origin,
    at: (sitePath) => origin + joinBase(base, sitePath),
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

const runDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (runDirectly) {
  const port = Number(process.argv[2] ?? process.env.PORT ?? 4173);
  try {
    const { at } = await serve(dist, port);
    console.log(`serve-dist: serving dist/ at ${at('/')}`);
  } catch (error) {
    console.error(`serve-dist: ${error.message}`);
    process.exit(1);
  }
}

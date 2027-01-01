// Where the tests find the site. Nothing listens there: tests/test.ts answers
// every request for it. A name under `.localhost`, which a browser trusts as it
// does the https site, and which never leads off this machine.
export const origin = 'http://site.localhost';

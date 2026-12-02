import { test, expect, type APIRequestContext } from '@playwright/test';

const PERMANENT = 308;
/** Resolves relative Location headers; only the pathname is compared. */
const LOCATION_BASE_URL = 'http://localhost';

async function expectRedirect(request: APIRequestContext, from: string, to: string) {
  const res = await request.get(from, { maxRedirects: 0 });
  expect(res.status()).toBe(PERMANENT);
  expect(new URL(res.headers()['location'], LOCATION_BASE_URL).pathname).toBe(to);
}

test('removed destination redirects permanently to its replacement', async ({ request }) => {
  await expectRedirect(request, '/kiruna', '/abisko');
});

test('locale-prefixed month page of a removed destination keeps locale and month', async ({ request }) => {
  await expectRedirect(request, '/ja/kiruna/march', '/ja/abisko/march');
});

test('compare pair with a removed destination goes to the surviving one', async ({ request }) => {
  await expectRedirect(request, '/compare/tromso-vs-kiruna', '/tromso');
});

test('compare pair of two removed destinations goes to the first one in one hop', async ({ request }) => {
  await expectRedirect(request, '/compare/senja-vs-kiruna', '/tromso');
});

test('compare pair with a removed destination and a non-destination is not redirected', async ({ request }) => {
  const res = await request.get('/compare/kiruna-vs-privacy', { maxRedirects: 0 });
  expect(res.status()).not.toBe(PERMANENT);
});

test('scottish-highlands best-time goes to the destinations hub', async ({ request }) => {
  await expectRedirect(request, '/scottish-highlands/best-time', '/destinations');
});

test('a non-month segment under a removed slug is not redirected as a month', async ({ request }) => {
  const res = await request.get('/kiruna/not-a-month', { maxRedirects: 0 });
  expect(res.status()).not.toBe(PERMANENT);
});

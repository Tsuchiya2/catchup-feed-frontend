/**
 * 本番ビルドの Service Worker の回帰テスト(D-54)。
 *
 * Service Worker は生成・登録のどちらが欠けても画面は普通に動くため、
 * 他のテストでは気づけない。
 */
import { globSync } from 'node:fs';
import path from 'node:path';
import type { Page } from '@playwright/test';
import { corsHeaders, MOCK_API_URL } from '../e2e/support/api-mock';
import { expect, test } from '../e2e/support/test';

const ROOT = path.resolve(__dirname, '../..');

/** src/sw.ts の SENSITIVE_API_SEGMENTS と同じ並び。 */
const SENSITIVE_API_SEGMENTS = ['/subscribers', '/tokens', '/access-logs', '/viewers', '/auth/me'];

/** install(precache の全件取得)と有効化が終わり、このページを制御するまで待つ。 */
async function waitForServiceWorker(page: Page) {
  await page.waitForFunction(
    () => navigator.serviceWorker.controller?.state === 'activated',
    null,
    {
      timeout: 30_000,
    }
  );
}

/** Cache Storage の中身を、キャッシュ名ごとの URL 一覧で返す。 */
function readCaches(page: Page): Promise<Record<string, string[]>> {
  return page.evaluate(async () => {
    const result: Record<string, string[]> = {};
    for (const name of await caches.keys()) {
      const requests = await (await caches.open(name)).keys();
      result[name] = requests.map((request) => request.url);
    }
    return result;
  });
}

test('ログイン画面を開くだけで登録され、静的ファイルをすべて precache する', async ({
  page,
  baseURL,
}) => {
  await page.goto('/login');
  await waitForServiceWorker(page);

  const stored = await readCaches(page);
  const precacheName = Object.keys(stored).find((name) => name.includes('precache'));
  const precached = (stored[precacheName!] ?? []).map((url) =>
    decodeURIComponent(new URL(url).pathname)
  );

  const files = [
    ...globSync('.next/static/**/*.{js,css,woff2,png,ico}', { cwd: ROOT }).map((file) =>
      file.replace(/^\.next/, '/_next')
    ),
    ...globSync('public/**/*.*', { cwd: ROOT })
      .map((file) => file.replace(/^public/, ''))
      .filter((file) => file !== '/sw.js'),
  ];

  // 余分(認証で守られた画面の HTML、ソースマップ、sw.js 自身)も漏れもないこと。
  expect(precached.sort()).toEqual(files.sort());
  expect(precached.some((file) => file.endsWith('.woff2'))).toBe(true);

  const worker = await page.evaluate(() => navigator.serviceWorker.controller?.scriptURL);
  expect(worker).toBe(`${baseURL}/sw.js`);
});

test('開いた画面はオフラインでも表示でき、機微 API の応答はどのキャッシュにも残らない', async ({
  page,
  context,
  authenticated: _authenticated,
}) => {
  // ApiMock に無い API。成功応答でないとそもそもキャッシュされず、検査にならない。
  await context.route(`${MOCK_API_URL}/viewers`, (route) =>
    route.fulfill({ json: [], headers: corsHeaders(route) })
  );

  await page.goto('/dashboard');
  await waitForServiceWorker(page);

  const succeeded: string[] = [];
  page.on('response', (response) => {
    if (response.fromServiceWorker() && response.ok() && response.url().startsWith(MOCK_API_URL)) {
      succeeded.push(new URL(response.url()).pathname);
    }
  });
  for (const path of ['/subscribers/1', '/subscribers', '/access-logs', '/viewers', '/dashboard']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }

  const cached = Object.values(await readCaches(page))
    .flat()
    .filter((url) => url.startsWith(MOCK_API_URL))
    .map((url) => new URL(url).pathname);
  for (const segment of SENSITIVE_API_SEGMENTS) {
    // Service Worker を通って成功したのに、残っていないこと。
    expect(succeeded.filter((path) => path.includes(segment))).not.toEqual([]);
    expect(cached.filter((path) => path.includes(segment))).toEqual([]);
  }

  await context.setOffline(true);
  await page.reload();
  await expect(page.getByRole('heading', { name: '明朝の候補' })).toBeVisible();
});

test('ログアウトすると api-cache が消える', async ({ page, authenticated: _authenticated }) => {
  await page.goto('/dashboard');
  await waitForServiceWorker(page);
  await page.evaluate(async () => {
    await (await caches.open('api-cache')).put('/api/example', new Response('{}'));
  });

  await page.getByRole('button', { name: 'ログアウト' }).first().click();
  await page.waitForURL('**/login');

  await expect.poll(() => page.evaluate(() => caches.has('api-cache'))).toBe(false);
});

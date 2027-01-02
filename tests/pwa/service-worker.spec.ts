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

test('機微 API の応答はどのキャッシュにも残らない', async ({ page, context }) => {
  // 成功応答でないとそもそもキャッシュされず、検査にならない。
  await context.route(`${MOCK_API_URL}/**`, (route) =>
    route.fulfill({ json: [], headers: corsHeaders(route) })
  );
  await page.goto('/login');
  await waitForServiceWorker(page);

  // /sources は対照。これが残ることで、応答が Service Worker を通ったと分かる。
  await page.evaluate(
    async (urls) => {
      for (const url of urls) await (await fetch(url, { credentials: 'include' })).text();
    },
    [...SENSITIVE_API_SEGMENTS, '/sources'].map((segment) => `${MOCK_API_URL}${segment}`)
  );

  await expect
    .poll(async () =>
      Object.values(await readCaches(page))
        .flat()
        .filter((url) => url.startsWith(MOCK_API_URL))
    )
    .toEqual([`${MOCK_API_URL}/sources`]);
});

test('一度開いた画面はオフラインでも表示できる', async ({
  page,
  context,
  authenticated: _authenticated,
}) => {
  await page.goto('/login');
  await waitForServiceWorker(page);
  await page.goto('/dashboard');
  await page.waitForLoadState('networkidle');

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

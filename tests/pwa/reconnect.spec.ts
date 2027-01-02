/**
 * 回線の切断と復帰。本番ビルドと Service Worker の組み合わせでしか起きない
 * 挙動(オフラインの画面表示、古いキャッシュ応答)を含むので、ここで検査する。
 */
import type { BrowserContext, Page, Route } from '@playwright/test';
import { fulfillJsonError, MOCK_API_URL } from '../e2e/support/api-mock';
import { loseFirstWriteResponse } from '../e2e/support/lost-response';
import { ISSUED_FEED_URL } from '../e2e/support/mock-data';
import { expect, test } from '../e2e/support/test';
import { waitForServiceWorker } from './support';

/** 以降に再読み込みが起きたら isSameDocument が false になる。 */
async function markDocument(page: Page) {
  await page.evaluate(() => {
    (window as unknown as { __marked: boolean }).__marked = true;
  });
}
const isSameDocument = (page: Page) =>
  page.evaluate(() => (window as unknown as { __marked?: boolean }).__marked === true);

const failApi = (route: Route) => route.abort('internetdisconnected');

/**
 * 実回線を切る。route で差し替えた応答は setOffline の後も返り続けるため、
 * backend も同時に届かなくする。
 */
async function disconnect(context: BrowserContext) {
  await context.route(`${MOCK_API_URL}/**`, failApi);
  await context.setOffline(true);
}

async function reconnect(context: BrowserContext) {
  await context.unroute(`${MOCK_API_URL}/**`, failApi);
  await context.setOffline(false);
}

test('ログイン画面に入力した内容が残る', async ({ page, context }) => {
  await page.goto('/login');
  await waitForServiceWorker(page);
  await page.getByLabel('メールアドレス').fill('admin@example.com');
  await page.getByLabel('パスワード').fill('typed-password');
  await markDocument(page);

  await disconnect(context);
  await reconnect(context);

  // 再読み込みは非同期に始まるので、起きる時間を与えてから見る。
  await page.waitForTimeout(1_500);
  expect(await isSameDocument(page)).toBe(true);
  await expect(page.getByLabel('メールアドレス')).toHaveValue('admin@example.com');
  await expect(page.getByLabel('パスワード')).toHaveValue('typed-password');
});

test.describe('ログイン後の画面', () => {
  test.beforeEach(({ authenticated: _authenticated }) => {});

  test('編集ダイアログに入力した内容が残り、背後の一覧は最新になる', async ({
    page,
    context,
    api,
  }) => {
    await page.goto('/subscribers/1');
    await waitForServiceWorker(page);
    await page.getByRole('button', { name: '編集' }).click();
    await page.getByLabel('名前').fill('入力途中の名前');

    await disconnect(context);
    api.tokens[0].active = false;
    api.tokens[0].revoked_at = new Date().toISOString();
    await reconnect(context);

    await expect(page.getByText('失効済', { exact: true })).toHaveCount(2);
    await expect(page.getByLabel('名前')).toHaveValue('入力途中の名前');
  });

  test('一度しか出ない購読 URL のダイアログが残る', async ({ page, context, api }) => {
    await page.goto('/subscribers/1');
    await waitForServiceWorker(page);
    await page.getByTestId('token-issue-button').click();
    await expect(page.getByTestId('issued-token-feed-url')).toHaveText(ISSUED_FEED_URL);
    await expect(page.getByText('TOKEN #9000')).toBeAttached();

    await disconnect(context);
    api.tokens = api.tokens.filter((token) => token.id !== 102);
    await reconnect(context);

    await expect(page.getByText('TOKEN #102')).toHaveCount(0);
    await expect(page.getByTestId('issued-token-feed-url')).toHaveText(ISSUED_FEED_URL);
  });

  test('復帰直後の取り直しが失敗しても購読 URL のダイアログが残る', async ({ page, context }) => {
    await page.goto('/subscribers/1');
    await waitForServiceWorker(page);
    await page.getByTestId('token-issue-button').click();
    await expect(page.getByTestId('issued-token-feed-url')).toHaveText(ISSUED_FEED_URL);

    await context.setOffline(true);
    await context.route(`${MOCK_API_URL}/subscribers/1`, (route) =>
      fulfillJsonError(route, 404, { error: '取り直しの失敗' })
    );
    await context.setOffline(false);

    await expect(page.getByText('対象のデータが見つかりませんでした')).toBeAttached({ timeout: 15_000 });
    await expect(page.getByTestId('issued-token-feed-url')).toHaveText(ISSUED_FEED_URL);
  });

  test('開いたまま切れた画面は、復帰すると最新になる', async ({ page, context, api }) => {
    await page.goto('/sources');
    await waitForServiceWorker(page);
    await expect(page.getByText(api.sources[0].name)).toBeVisible();

    await disconnect(context);
    api.sources[0].name = '復帰後の名前';
    await reconnect(context);

    await expect(page.getByText('復帰後の名前')).toBeVisible();
  });

  test('オフラインで開き直した画面は、復帰すると最新になる', async ({ page, context, api }) => {
    const before = api.sources[0].name;
    await page.goto('/sources');
    await waitForServiceWorker(page);
    await page.reload();
    await expect(page.getByText(before)).toBeVisible();
    await page.waitForLoadState('networkidle');

    await disconnect(context);
    await page.reload();
    await expect(page.getByText(before)).toBeVisible();
    api.sources[0].name = '復帰後の名前';
    await reconnect(context);

    await expect(page.getByText('復帰後の名前')).toBeVisible();
  });

  // 次の2件は TanStack Query の標準の復帰処理だけでも通る。QueryProvider の
  // online リスナーを検査しているのは、上の「最新になる」の各テスト。
  test('役割の取得に失敗して隠れた操作は、復帰すると戻る', async ({ page, context, api }) => {
    await page.goto('/sources');
    await waitForServiceWorker(page);
    await page.reload();
    await expect(page.getByRole('button', { name: 'ソースを追加' })).toBeVisible();
    await page.waitForLoadState('networkidle');

    // オフラインで開き直すと /auth/me(NetworkOnly)が失敗し、管理用の操作が出ない。
    await disconnect(context);
    await page.reload();
    await expect(page.getByText(api.sources[0].name)).toBeVisible();
    await expect(page.getByRole('button', { name: 'ソースを追加' })).toHaveCount(0);
    await reconnect(context);

    await expect(page.getByRole('button', { name: 'ソースを追加' })).toBeVisible();
  });

  test('取得失敗のエラー表示は、復帰すると自動で消える', async ({ page, context, api }) => {
    test.slow(); // API クライアントと TanStack Query の再試行を待つため、約 15 秒かかる。
    await page.goto('/sources');
    await waitForServiceWorker(page);

    // 切断の検知より先に通信が届かなくなった状態。
    await context.route(`${MOCK_API_URL}/**`, failApi);
    await page.goto('/subscribers');
    await expect(page.getByRole('button', { name: '再試行' })).toBeVisible({ timeout: 40_000 });
    await context.setOffline(true);
    await reconnect(context);

    await expect(page.getByText(api.subscribers[0].name).first()).toBeVisible();
    await expect(page.getByRole('button', { name: '再試行' })).toHaveCount(0);
  });

  test('オフライン中の操作は、取りやめたら復帰後に実行されない', async ({ page, context, api }) => {
    await page.goto('/subscribers/1');
    await waitForServiceWorker(page);
    await page.getByRole('button', { name: 'トークン #101 を失効' }).click();

    await disconnect(context);
    await page.getByRole('button', { name: '完全に失効させる' }).click();
    await expect(page.getByTestId('token-revoke-dialog').getByRole('alert')).toBeVisible({
      timeout: 30_000,
    });
    await page.keyboard.press('Escape');
    await reconnect(context);

    await page.waitForTimeout(1_500);
    expect(api.tokens.find((token) => token.id === 101)?.active).toBe(true);
  });

  test('切断中に別の場所で無効にされたソースは、復帰するとスイッチも無効になる', async ({
    page,
    context,
    api,
  }) => {
    await page.goto('/sources');
    await waitForServiceWorker(page);
    const toggle = page.getByRole('switch', { name: 'Go Blog の有効状態を切り替え' });
    await expect(toggle).toBeChecked();

    await disconnect(context);
    api.sources[0].active = false;
    await reconnect(context);

    await expect(toggle).not.toBeChecked();
  });

  // サーバーでは成立し、応答だけが失われ、その後に回線が切れて戻る。再送すると
  // 友人が二重に増え、URL を誰も知らない有効なトークンが残る。
  test('応答が失われた友人の追加を、復帰後に再送しない', async ({ page, context, api }) => {
    await page.goto('/subscribers');
    await waitForServiceWorker(page);
    const count = api.subscribers.length;
    const writes = await loseFirstWriteResponse(context, () =>
      api.subscribers.push({ ...api.subscribers[0], id: 500, name: 'Erin' })
    );
    await page.getByRole('button', { name: '友人を追加' }).first().click();
    await page.getByTestId('subscriber-name-input').fill('Erin');
    await page.getByTestId('subscriber-save-button').click();
    await expect.poll(() => writes.length).toBe(1);
    await disconnect(context);
    await reconnect(context);

    await expect(page.getByText('Erin', { exact: true }).first()).toBeAttached();
    await page.waitForTimeout(2_500);
    expect(writes).toEqual(['POST /subscribers']);
    expect(api.subscribers).toHaveLength(count + 1);
  });

  test('応答が失われたトークンの発行を、復帰後に再送しない', async ({ page, context, api }) => {
    await page.goto('/subscribers/1');
    await waitForServiceWorker(page);
    const count = api.tokens.length;
    const writes = await loseFirstWriteResponse(context, () =>
      api.tokens.push({ ...api.tokens[0], id: 500 })
    );
    await page.getByTestId('token-issue-button').click();
    await expect.poll(() => writes.length).toBe(1);
    await disconnect(context);
    await reconnect(context);

    await expect(page.getByText('TOKEN #500')).toBeAttached();
    await page.waitForTimeout(2_500);
    expect(writes).toEqual(['POST /subscribers/1/tokens']);
    expect(api.tokens).toHaveLength(count + 1);
  });

  test('応答が失われたソースの無効化は、復帰するとスイッチに反映される', async ({
    page,
    context,
    api,
  }) => {
    await page.goto('/sources');
    await waitForServiceWorker(page);
    const toggle = page.getByRole('switch', { name: 'Go Blog の有効状態を切り替え' });
    const writes = await loseFirstWriteResponse(context, () => {
      api.sources[0].active = false;
    });
    await toggle.click();
    await expect.poll(() => writes.length).toBe(1);
    await disconnect(context);
    await reconnect(context);

    await expect(toggle).toBeEnabled();
    await expect(toggle).not.toBeChecked();
    await page.waitForTimeout(2_500);
    expect(writes).toEqual(['PUT /sources/1']);
  });
});

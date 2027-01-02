/**
 * 本番ビルドのブラウザのコンソールに、開発用のログ(DEBUG / INFO)を出さない。
 * 設定がブラウザへ埋め込まれたかどうかは、ビルドした成果物でしか確かめられない。
 */
import { corsHeaders, fulfillJsonError, MOCK_API_URL } from '../e2e/support/api-mock';
import { TEST_CREDENTIALS } from '../e2e/support/auth';
import { expect, test } from '../e2e/support/test';

const CSRF_TOKEN = 'csrf-token-for-logging-test';

test('DEBUG / INFO を出さず、WARN / ERROR は JSON で残す', async ({ page, context, api: _api }) => {
  test.setTimeout(60_000);
  const logs: { type: string; text: string }[] = [];
  page.on('console', (message) => logs.push({ type: message.type(), text: message.text() }));

  // 実際の backend と同じく、GET の応答で CSRF トークンを渡す(受け取ると DEBUG を出す)。
  await page.route(`${MOCK_API_URL}/auth/me`, (route) =>
    route.request().method() === 'GET'
      ? route.fulfill({
          json: { sub: TEST_CREDENTIALS.email, role: 'admin' },
          headers: {
            ...corsHeaders(route),
            'access-control-expose-headers': 'X-CSRF-Token',
            'X-CSRF-Token': CSRF_TOKEN,
          },
        })
      : route.fallback()
  );

  await page.goto('/login');
  await page.getByLabel('メールアドレス').fill(TEST_CREDENTIALS.email);
  await page.getByLabel('パスワード').fill(TEST_CREDENTIALS.password);
  await page.getByRole('button', { name: 'ログイン' }).click();
  await page.waitForURL('**/dashboard');
  for (const path of ['/articles', '/articles?keyword=go', '/subscribers/1', '/access-logs', '/sources']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }

  // 検索の失敗は、操作とステータスを残し、検索語は残さない。
  // 画面は Service Worker の配下にあり、GET は page.route では捕まらない
  await context.route(`${MOCK_API_URL}/articles/search**`, (route) =>
    fulfillJsonError(route, 400, {
      error: "invalid keyword: keyword 'himitsu' exceeds maximum length of 100 characters",
    })
  );
  await page.goto('/articles?keyword=himitsu');
  await expect(page.getByText('検索キーワードが長すぎるか')).toBeVisible();
  await context.unroute(`${MOCK_API_URL}/articles/search**`);
  await context.route(`${MOCK_API_URL}/articles/search**`, (route) =>
    fulfillJsonError(route, 500, { error: 'internal server error' })
  );
  await page.goto('/articles?keyword=himitsu');
  // 5xx は間隔を空けて再試行してから画面に出る
  await expect(page.getByText('サーバーで問題が発生しました')).toBeVisible({ timeout: 30_000 });
  await page.goto('/sources');

  await page.getByRole('button', { name: 'ソースを削除: Hacker News' }).click();
  await page.getByTestId('source-delete-confirm-button').click();
  await expect(page.getByTestId('source-delete-confirm-button')).toHaveCount(0);

  await page.route(`${MOCK_API_URL}/sources/1`, (route) =>
    route.request().method() === 'DELETE'
      ? fulfillJsonError(route, 400, { error: 'delete failed' })
      : route.fallback()
  );
  await page.getByRole('button', { name: 'ソースを削除: Go Blog' }).click();
  await page.getByTestId('source-delete-confirm-button').click();
  await expect(page.getByTestId('source-delete-error')).toBeVisible();

  expect(logs.filter(({ type }) => type !== 'error' && type !== 'warning')).toEqual([]);
  const entries = logs
    .filter(({ text }) => text.startsWith('{'))
    .map(({ text }) => JSON.parse(text) as Record<string, string>);
  expect(entries[0]).toMatchObject({ operation: 'GET /articles/search', status: 500 });
  expect(entries.map(({ level, message }) => [level, message])).toEqual([
    ['warn', 'Server error'],
    ['error', 'Source deletion failed'],
    // 画面には出さない backend の文言(D-55)
    ['warn', 'Untranslated API error'],
    ['warn', 'Cache rollback triggered'],
  ]);

  // ブラウザ自身が出す「Failed to load resource」は本文に URL を含まない
  const everything = logs.map(({ text }) => text).join('\n');
  for (const secret of [CSRF_TOKEN, TEST_CREDENTIALS.email, TEST_CREDENTIALS.password, '@', 'himitsu']) {
    expect(everything).not.toContain(secret);
  }
});

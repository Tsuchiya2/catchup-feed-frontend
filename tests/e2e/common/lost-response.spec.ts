/**
 * 書き込みの応答だけが失われたとき。画面には失敗と出るが、サーバーでは成立して
 * いる。再送して二重に登録しないこと、一覧が実際の状態に追いつくことを確かめる。
 */
import type { BrowserContext } from '@playwright/test';
import { corsHeaders, MOCK_API_URL } from '../support/api-mock';
import { loseFirstWriteResponse } from '../support/lost-response';
import { expect, test } from '../support/test';

/** 再送があれば始まっている時間。API クライアントの最初の再送は約 1 秒後。 */
const RESEND_WINDOW_MS = 2_000;
const MAY_BE_DONE =
  'サーバーに接続できませんでした。操作は完了している場合があります。一覧を確認してから、もう一度お試しください。';
const createdAt = new Date().toISOString();

const hanako = {
  id: 500,
  name: 'Hanako',
  email: 'hanako@example.com',
  active: true,
  created_at: createdAt,
};

/** ApiMock は閲覧者を扱わないので、一覧だけをここで返す。 */
async function mockViewers(context: BrowserContext, viewers: (typeof hanako)[]) {
  await context.route(`${MOCK_API_URL}/viewers`, (route) =>
    route.request().method() === 'OPTIONS'
      ? route.fallback()
      : route.fulfill({ json: viewers, headers: corsHeaders(route) })
  );
  return viewers;
}

test.describe('応答が失われた書き込み', () => {
  test.beforeEach(({ authenticated: _authenticated }) => {});

  test('友人の追加', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () =>
      api.subscribers.push({
        id: 500,
        name: 'Erin',
        email: null,
        note: null,
        active: true,
        created_at: createdAt,
        deactivated_at: null,
      })
    );
    await page.goto('/subscribers');
    await page.getByRole('button', { name: '友人を追加' }).first().click();
    await page.getByTestId('subscriber-name-input').fill('Erin');
    await page.getByTestId('subscriber-save-button').click();

    await expect(page.getByText('有効 4 名 ／ 無効化 1 名')).toBeAttached();
    await expect(page.getByRole('dialog').getByRole('alert')).toContainText(MAY_BE_DONE);
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['POST /subscribers']);
  });

  test('トークンの発行', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () =>
      api.tokens.push({
        id: 500,
        subscriber_id: 1,
        active: true,
        created_at: createdAt,
        revoked_at: null,
      })
    );
    await page.goto('/subscribers/1');
    await page.getByTestId('token-issue-button').click();

    await expect(page.getByText('TOKEN #500')).toBeVisible();
    await expect(page.getByText(/失効させてから発行し直してください/)).toBeVisible();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['POST /subscribers/1/tokens']);
  });

  test('トークンの失効', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () => {
      api.tokens[0].active = false;
      api.tokens[0].revoked_at = createdAt;
    });
    await page.goto('/subscribers/1');
    await page.getByRole('button', { name: 'トークン #101 を失効' }).click();
    await page.getByRole('button', { name: '完全に失効させる' }).click();

    await expect(page.getByText('失効済', { exact: true })).toHaveCount(2);
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['DELETE /tokens/101']);
  });

  test('ソースの追加', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () =>
      api.sources.push({ ...api.sources[0], id: 500, name: 'Lost Source' })
    );
    await page.goto('/sources');
    await page.getByRole('button', { name: 'ソースを追加' }).click();
    await page.getByTestId('source-name-input').fill('Lost Source');
    await page.getByTestId('source-url-input').fill('https://lost.example.test/rss');
    await page.getByTestId('source-category-input').fill('tech');
    await page.getByTestId('source-save-button').click();

    await expect(page.getByText('Lost Source')).toBeAttached();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['POST /sources']);
  });

  test('ソースの編集', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () => {
      api.sources[0].name = 'Renamed Blog';
    });
    await page.goto('/sources');
    await page.getByRole('button', { name: 'ソースを編集: Go Blog' }).click();
    await page.getByTestId('source-name-input').fill('Renamed Blog');
    await page.getByTestId('source-save-button').click();

    await expect(page.getByTestId('source-edit-dialog').getByRole('alert')).toBeVisible();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    await expect(
      page.getByRole('heading', { name: 'Renamed Blog', includeHidden: true })
    ).toBeAttached();
    expect(writes).toEqual(['PUT /sources/1']);
  });

  test('ソースの削除', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () => {
      api.sources = api.sources.filter((source) => source.id !== 1);
    });
    await page.goto('/sources');
    await page.getByRole('button', { name: 'ソースを削除: Go Blog' }).click();
    await page.getByTestId('source-delete-confirm-button').click();

    await expect(page.getByTestId('source-delete-error')).toHaveText(MAY_BE_DONE);
    await page.waitForTimeout(RESEND_WINDOW_MS);
    await expect(page.getByText('全 2 件')).toBeAttached();
    expect(writes).toEqual(['DELETE /sources/1']);
  });

  test('ソースの切り替え', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () => {
      api.sources[0].active = false;
    });
    await page.goto('/sources');
    const toggle = page.getByRole('switch', { name: 'Go Blog の有効状態を切り替え' });
    await toggle.click();

    await expect(
      page.getByRole('listitem', { name: 'ソース: Go Blog' }).getByRole('alert')
    ).toHaveText(MAY_BE_DONE);
    await expect(toggle).not.toBeChecked();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['PUT /sources/1']);
  });

  test('友人の編集', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () => {
      api.subscribers[0].name = 'Alicia';
    });
    await page.goto('/subscribers');
    await page.getByRole('button', { name: '友人を編集: Alice' }).click();
    await page.getByTestId('subscriber-name-input').fill('Alicia');
    await page.getByTestId('subscriber-save-button').click();

    await expect(page.getByRole('heading', { name: 'Alicia', includeHidden: true })).toBeAttached();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['PUT /subscribers/1']);
  });

  test('友人の無効化', async ({ page, context, api }) => {
    const writes = await loseFirstWriteResponse(context, () => {
      api.subscribers[1].active = false;
      api.subscribers[1].deactivated_at = createdAt;
    });
    await page.goto('/subscribers');
    await page.getByRole('button', { name: '友人を無効化: Bob' }).click();
    await page.getByTestId('subscriber-deactivate-confirm-button').click();

    await expect(page.getByText('有効 2 名 ／ 無効化 2 名')).toBeAttached();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['DELETE /subscribers/2']);
  });

  test('閲覧者の追加', async ({ page, context }) => {
    const viewers = await mockViewers(context, []);
    const writes = await loseFirstWriteResponse(context, () => viewers.push(hanako));
    await page.goto('/viewers');
    await page.getByRole('button', { name: '視聴者を追加' }).first().click();
    await page.getByTestId('viewer-name-input').fill('Hanako');
    await page.getByTestId('viewer-email-input').fill('hanako@example.com');
    await page.getByTestId('viewer-password-input').fill('long-enough-password');
    await page.getByTestId('viewer-save-button').click();

    await expect(page.getByText('hanako@example.com')).toBeAttached();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['POST /viewers']);
  });

  test('閲覧者の編集', async ({ page, context }) => {
    const viewers = await mockViewers(context, [hanako]);
    const writes = await loseFirstWriteResponse(context, () => {
      viewers[0] = { ...hanako, name: 'Renamed' };
    });
    await page.goto('/viewers');
    await page.getByRole('button', { name: '視聴者を編集: Hanako' }).click();
    await page.getByTestId('viewer-name-input').fill('Renamed');
    await page.getByTestId('viewer-save-button').click();

    await expect(
      page.getByRole('heading', { name: 'Renamed', includeHidden: true })
    ).toBeAttached();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['PUT /viewers/500']);
  });

  test('閲覧者の切り替え', async ({ page, context }) => {
    const viewers = await mockViewers(context, [hanako]);
    const writes = await loseFirstWriteResponse(context, () => {
      viewers[0] = { ...hanako, active: false };
    });
    await page.goto('/viewers');
    await page.getByRole('button', { name: '視聴者を無効化: Hanako' }).click();

    await expect(page.getByRole('button', { name: '視聴者を再有効化: Hanako' })).toBeVisible();
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toHaveLength(1);
  });

  test('閲覧者の削除', async ({ page, context }) => {
    const viewers = await mockViewers(context, [hanako]);
    const writes = await loseFirstWriteResponse(context, () => viewers.pop());
    await page.goto('/viewers');
    await page.getByRole('button', { name: '視聴者を削除: Hanako' }).click();
    await page.getByTestId('viewer-delete-confirm-button').click();

    await expect(page.getByRole('heading', { name: 'Hanako', exact: true, includeHidden: true })).toHaveCount(0);
    await page.waitForTimeout(RESEND_WINDOW_MS);
    expect(writes).toEqual(['DELETE /viewers/500']);
  });
});

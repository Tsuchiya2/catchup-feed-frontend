/**
 * 編集画面を開いている間に別の端末で変更された項目を、保存で元に戻さない。
 * 利用者が編集した項目だけが変わる。
 */
import { corsHeaders, MOCK_API_URL } from '../support/api-mock';
import { loseFirstWriteResponse } from '../support/lost-response';
import { expect, test } from '../support/test';

test.describe('別の端末で変更された項目', () => {
  test.beforeEach(({ authenticated: _authenticated }) => {});

  test('ソースの名前を変えても、無効化とカテゴリの変更は残る', async ({ page, api }) => {
    const bodies: unknown[] = [];
    await page.route(`${MOCK_API_URL}/sources/*`, (route) => {
      if (route.request().method() === 'PUT') bodies.push(route.request().postDataJSON());
      return route.fallback();
    });
    await page.goto('/sources');
    await page.getByRole('button', { name: 'ソースを編集: Go Blog' }).click();

    Object.assign(api.sources[0], { active: false, category: 'elsewhere' });
    await page.getByTestId('source-name-input').fill('Renamed Blog');
    await page.getByTestId('source-save-button').click();

    await expect(page.getByTestId('source-edit-dialog')).toHaveCount(0);
    expect(bodies).toEqual([{ name: 'Renamed Blog' }]);
    await expect(
      page.getByRole('switch', { name: 'Renamed Blog の有効状態を切り替え' })
    ).not.toBeChecked();
    expect(api.sources[0]).toMatchObject({
      name: 'Renamed Blog',
      active: false,
      category: 'elsewhere',
    });
  });

  for (const { path, refetch } of [
    { path: '/subscribers', refetch: true },
    { path: '/subscribers', refetch: false },
    { path: '/subscribers/1', refetch: true },
    { path: '/subscribers/1', refetch: false },
  ]) {
    test(`友人の名前を変えても、メールアドレスとメモの変更は残る(${path}、途中の取り直し${refetch ? 'あり' : 'なし'})`, async ({
      page,
      api,
    }) => {
      await page.goto(path);
      await page.getByRole('button', { name: /^(友人を編集: Alice|編集)$/ }).click();

      Object.assign(api.subscribers[0], { email: 'new@example.test', note: 'new note' });
      if (refetch) {
        // 取り直しで画面の控えが新しくなっても、編集した項目の判定は変わらない。
        await page.evaluate(() => window.dispatchEvent(new Event('online')));
        await page.waitForTimeout(300);
      }
      await page.getByTestId('subscriber-name-input').fill('Alicia');
      await page.getByTestId('subscriber-save-button').click();

      await expect(page.getByRole('dialog')).toHaveCount(0);
      expect(api.subscribers[0]).toMatchObject({
        name: 'Alicia',
        email: 'new@example.test',
        note: 'new note',
      });
    });
  }

  test('応答だけが失われた保存の後に元の値へ戻すと、元の値が保存される', async ({
    page,
    context,
    api,
  }) => {
    await loseFirstWriteResponse(context, () => {
      api.sources[0].name = 'Mistake';
    });
    await page.goto('/sources');
    await page.getByRole('button', { name: 'ソースを編集: Go Blog' }).click();
    await page.getByTestId('source-name-input').fill('Mistake');
    await page.getByTestId('source-save-button').click();
    await expect(page.getByTestId('source-edit-dialog').getByRole('alert')).toBeVisible();

    await page.getByTestId('source-name-input').fill('Go Blog');
    await page.getByTestId('source-save-button').click();

    await expect(page.getByTestId('source-edit-dialog')).toHaveCount(0);
    expect(api.sources[0].name).toBe('Go Blog');
  });

  test('友人のメモを空にして保存すると消える', async ({ page, api }) => {
    api.subscribers[0].note = 'old note';
    await page.goto('/subscribers');
    await page.getByRole('button', { name: '友人を編集: Alice' }).click();
    await page.getByTestId('subscriber-note-input').fill('');
    await page.getByTestId('subscriber-save-button').click();

    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(api.subscribers[0]).toMatchObject({ name: 'Alice', note: null });
  });

  test('視聴者の名前を変えても、メールアドレスの変更は残る', async ({ page, context }) => {
    const viewer = {
      id: 500,
      name: 'Hanako',
      email: 'old@example.test',
      active: true,
      created_at: new Date().toISOString(),
      deactivated_at: null,
    };
    const bodies: unknown[] = [];
    await context.route(`${MOCK_API_URL}/viewers**`, (route) => {
      if (route.request().method() === 'OPTIONS') return route.fallback();
      return route.fulfill({ json: [viewer], headers: corsHeaders(route) });
    });
    await context.route(`${MOCK_API_URL}/viewers/500`, (route) => {
      if (route.request().method() !== 'PUT') return route.fallback();
      bodies.push(route.request().postDataJSON());
      Object.assign(viewer, route.request().postDataJSON());
      return route.fulfill({ json: viewer, headers: corsHeaders(route) });
    });
    await page.goto('/viewers');
    await page.getByRole('button', { name: '視聴者を編集: Hanako' }).click();

    viewer.email = 'new@example.test';
    await page.getByTestId('viewer-name-input').fill('Hana');
    await page.getByTestId('viewer-save-button').click();

    await expect(page.getByRole('dialog')).toHaveCount(0);
    expect(bodies).toEqual([{ name: 'Hana', email: 'new@example.test' }]);
  });
});

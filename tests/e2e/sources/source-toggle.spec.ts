/**
 * 有効/無効スイッチは、いつもサーバーの値を表示する。送信中だけは押した側を保つ。
 */
import type { Page, Route } from '@playwright/test';
import { MOCK_API_URL } from '../support/api-mock';
import { expect, test } from '../support/test';

const toggleOf = (page: Page, name: string) =>
  page.getByRole('switch', { name: `${name} の有効状態を切り替え` });

/** スイッチの表示の移り変わりを、途中で一瞬戻った場合も含めて記録する。 */
async function recordStates(page: Page, name: string): Promise<() => Promise<(string | null)[]>> {
  await toggleOf(page, name).evaluate((element) => {
    const states: (string | null)[] = [];
    (window as unknown as { __states: typeof states }).__states = states;
    new MutationObserver(() => {
      const state = element.getAttribute('aria-checked');
      if (states.at(-1) !== state) states.push(state);
    }).observe(element, { attributeFilter: ['aria-checked'] });
  });
  return () => page.evaluate(() => (window as unknown as { __states: string[] }).__states);
}

/** PUT の応答を release() まで止める。サーバー側への反映も release() のとき。 */
async function holdWrites(page: Page) {
  const held: Route[] = [];
  const bodies: unknown[] = [];
  await page.route(`${MOCK_API_URL}/sources/*`, (route) => {
    if (route.request().method() !== 'PUT') return route.fallback();
    bodies.push(route.request().postDataJSON());
    held.push(route);
  });
  return { bodies, release: () => Promise.all(held.splice(0).map((route) => route.fallback())) };
}

for (const path of ['/sources', '/sources?keyword=go']) {
  test(`送信中に古い一覧が届いても、押した側の表示を保つ(${path})`, async ({
    page,
    authenticated: _authenticated,
  }) => {
    await page.goto(path);
    const toggle = toggleOf(page, 'Go Blog');
    await expect(toggle).toBeChecked();
    const states = await recordStates(page, 'Go Blog');
    const writes = await holdWrites(page);

    await toggle.click();
    await expect(toggle).toBeDisabled();
    const refetched = page.waitForResponse((response) => response.url().includes('/sources'));
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await refetched;
    await page.waitForTimeout(300);
    await toggle.click({ force: true }); // 送信中の連打は無視される

    await writes.release();
    await expect(toggle).toBeEnabled();
    await expect(toggle).not.toBeChecked();
    await page.waitForTimeout(500);

    expect(await states()).toEqual(['false']);
    expect(writes.bodies).toEqual([{ active: false }]);

    // 続けて押すと、表示と逆の値を送る。
    await toggle.click();
    await expect.poll(() => writes.bodies).toEqual([{ active: false }, { active: true }]);
    await writes.release();
    await expect(toggle).toBeEnabled();
    await expect(toggle).toBeChecked();
  });
}

test('続けて切り替えた先の1つが失敗しても、もう1つの表示は戻らない', async ({
  page,
  authenticated: _authenticated,
}) => {
  await page.goto('/sources');
  const first = toggleOf(page, 'Go Blog');
  const second = toggleOf(page, 'Hacker News');
  await expect(second).toBeChecked();
  const states = await recordStates(page, 'Hacker News');

  let failFirst = () => {};
  await page.route(`${MOCK_API_URL}/sources/*`, async (route) => {
    if (route.request().method() !== 'PUT' || !route.request().url().endsWith('/1')) {
      return route.fallback();
    }
    await new Promise<void>((resolve) => (failFirst = resolve));
    return route.abort('connectionreset');
  });

  await first.click();
  await expect(first).toBeDisabled();
  await second.click();
  await expect(second).toBeEnabled();
  await page.waitForTimeout(300);

  failFirst();
  await expect(first).toBeEnabled();
  await expect(first).toBeChecked();
  await page.waitForTimeout(500);
  expect(await states()).toEqual(['false']);
});

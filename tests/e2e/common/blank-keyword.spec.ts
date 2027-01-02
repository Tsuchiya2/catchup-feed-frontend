/**
 * 空白だけのキーワードは未入力として扱う。backend は 400(keywords cannot be empty)
 * を返すため、検索には送らず、通常の一覧を出し続ける。
 */
import { MOCK_API_URL } from '../support/api-mock';
import { expect, test } from '../support/test';

for (const { path, placeholder, row } of [
  { path: '/articles', placeholder: 'タイトル・要約で検索…', row: 'Go 1.25 Released' },
  { path: '/sources', placeholder: '名前・URL で検索…', row: 'Go Blog' },
]) {
  test.describe(path, () => {
    let searches: string[];

    test.beforeEach(async ({ page, authenticated: _authenticated }) => {
      searches = [];
      page.on('request', (request) => {
        if (request.url().startsWith(`${MOCK_API_URL}${path}/search`)) searches.push(request.url());
      });
    });

    for (const [name, blank] of [
      ['半角', '  '],
      ['全角', '\u3000'],
      ['タブ', '\t'],
    ]) {
      test(`${name}の空白だけを入力しても検索しない`, async ({ page }) => {
        await page.goto(path);
        await expect(page.getByText(row).first()).toBeVisible();
        const input = page.getByPlaceholder(placeholder);
        await input.fill(blank);
        // 送信は入力の 300ms 後
        await page.waitForTimeout(800);
        expect(searches).toEqual([]);
        await expect(input).toHaveValue(blank);
        await expect(page.getByText(row).first()).toBeVisible();
        await expect(page).not.toHaveURL(/keyword/);

        // 続けて語を打てば、ふつうに検索する(入力欄の空白は消さない)
        await input.fill(`${blank}Go`);
        await expect.poll(() => searches.length).toBe(1);
        expect(new URL(searches[0]).searchParams.get('keyword')).toBe('Go');
        await expect(page).toHaveURL(/keyword=Go(&|$)/);
        await expect(input).toHaveValue(`${blank}Go`);
      });
    }

    test('URL の keyword が空白だけでも検索しない', async ({ page }) => {
      await page.goto(`${path}?keyword=%20%E3%80%80`);
      await expect(page.getByText(row).first()).toBeVisible();
      await expect(page).not.toHaveURL(/keyword/);
      expect(searches).toEqual([]);
    });
  });
}

import { test, expect } from '../support/test';
import { MOCK_API_URL } from '../support/constants';

/**
 * 書籍 / 復習 were removed with D-50, and the backend drops their APIs right
 * after. The shell renders on every protected page, so one leftover call would
 * hit a dead endpoint everywhere — walk every screen and assert there is none.
 */
const REMOVED_ROUTES = ['/books', '/learning', '/learning/items', '/learning/books'];

test.describe('Removed routes (D-50)', () => {
  for (const path of REMOVED_ROUTES) {
    test(`${path} is a 404 when signed out`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.getByRole('heading', { name: 'ページが見つかりません' })).toBeVisible();
      await expect(page.getByRole('navigation')).toHaveCount(0);
    });

    test(`${path} is a 404 when signed in`, async ({ page, authenticated: _auth }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      await expect(page.getByRole('heading', { name: 'ページが見つかりません' })).toBeVisible();
      await expect(page.getByRole('navigation')).toHaveCount(0);
    });
  }

  test('no screen calls the book or learning APIs', async ({ page, authenticated: _auth }) => {
    const apiPaths: string[] = [];
    page.on('request', (request) => {
      if (request.url().startsWith(MOCK_API_URL)) {
        apiPaths.push(new URL(request.url()).pathname);
      }
    });

    for (const path of [
      '/dashboard',
      '/articles',
      '/articles/1',
      '/sources',
      '/subscribers',
      '/subscribers/1',
      '/viewers',
      '/access-logs',
    ]) {
      await page.goto(path);
      // The rail only renders once /auth/me has resolved the admin role.
      await expect(
        page.locator('aside').getByRole('link', { name: '概況', exact: true })
      ).toBeVisible();
      await page.waitForLoadState('networkidle');
    }

    expect(apiPaths).toContain('/auth/me');
    expect(apiPaths.filter((path) => /^\/(books|learning)(\/|$)/.test(path))).toEqual([]);
  });
});

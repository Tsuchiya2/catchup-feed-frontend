import type { Page } from '@playwright/test';
import { test, expect } from '../support/test';
import { TEST_CREDENTIALS } from '../support/auth';

/** Neither field name nor value may appear in the URL (path, query or hash). */
function expectNoCredentialsInUrl(url: string, password: string = TEST_CREDENTIALS.password) {
  const decoded = decodeURIComponent(url);
  expect(decoded).not.toMatch(/[?&#](email|password)=/);
  expect(decoded).not.toContain(TEST_CREDENTIALS.email);
  expect(decoded).not.toContain(password);
}

async function fillCredentials(page: Page) {
  await page.getByLabel('メールアドレス').fill(TEST_CREDENTIALS.email);
  await page.getByLabel('パスワード').fill(TEST_CREDENTIALS.password);
}

test.describe('Login Flow', () => {
  test('should display login form', async ({ page }) => {
    await page.goto('/login');

    await expect(page.getByRole('heading', { name: 'ログイン' })).toBeVisible();
    await expect(page.getByText('このサービスは個人利用の範囲で運用しております。')).toBeVisible();
    await expect(page.getByLabel('メールアドレス')).toBeVisible();
    await expect(page.getByLabel('パスワード')).toBeVisible();
    await expect(page.getByRole('button', { name: 'ログイン' })).toBeVisible();
  });

  test('should show validation errors for empty fields', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('button', { name: 'ログイン' }).click();

    await expect(page.getByText('メールアドレスを入力してください')).toBeVisible();
    await expect(page.getByText('パスワードを入力してください')).toBeVisible();
  });

  test('should block submission of an invalid email', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('メールアドレス').fill('invalid-email');
    await page.getByLabel('パスワード').fill('whatever');
    await page.getByRole('button', { name: 'ログイン' }).click();

    // input[type=email] native constraint validation blocks the submit
    const isValid = await page
      .getByLabel('メールアドレス')
      .evaluate((el) => (el as HTMLInputElement).checkValidity());
    expect(isValid).toBe(false);
    await expect(page).toHaveURL(/\/login/);
  });

  test('should login with valid credentials and land on the dashboard', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('メールアドレス').fill(TEST_CREDENTIALS.email);
    await page.getByLabel('パスワード').fill(TEST_CREDENTIALS.password);
    await page.getByRole('button', { name: 'ログイン' }).click();

    await expect(page).toHaveURL(/\/dashboard/);
    await expect(page.getByRole('heading', { name: '明朝の候補' })).toBeVisible();
  });

  test('should stay unauthenticated on invalid credentials', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('メールアドレス').fill(TEST_CREDENTIALS.email);
    await page.getByLabel('パスワード').fill('wrong-password');

    // The API client reacts to the 401 by clearing tokens and reloading
    // /login, so the user remains on the login page, unauthenticated.
    // Wait for that reload: the page already looks like /login before it, and
    // a goto() issued while it is in flight is aborted (net::ERR_ABORTED).
    // The 401 proves the app sent the request; a native form submit would also
    // end on /login.
    const rejected = page.waitForResponse(
      (res) => new URL(res.url()).pathname === '/auth/token' && res.request().method() === 'POST'
    );
    const reloaded = page.waitForEvent('load');
    await page.getByRole('button', { name: 'ログイン' }).click();
    expect((await rejected).status()).toBe(401);
    await reloaded;

    await expect(page).toHaveURL(/\/login/);
    expectNoCredentialsInUrl(page.url(), 'wrong-password');
    await expect(page.getByRole('button', { name: 'ログイン' })).toBeVisible();

    // Protected routes are still inaccessible
    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/);
  });

  test('should redirect unauthenticated access to a protected route to login', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login\?redirect=%2Fdashboard/);
    await expect(page.getByText('このサービスは個人利用の範囲で運用しております。')).toBeVisible();
  });

  test('should redirect an authenticated user away from the login page', async ({
    page,
    authenticated: _authenticated,
  }) => {
    await page.goto('/login');

    await expect(page).toHaveURL(/\/dashboard/);
  });
});

test.describe('Login before hydration', () => {
  test('should not submit with Enter or a click while scripts are missing', async ({ page }) => {
    await page.route('**/*', (route) =>
      route.request().resourceType() === 'script' ? route.abort() : route.fallback()
    );
    await page.goto('/login');
    await fillCredentials(page);

    const submitted = page
      .waitForRequest((req) => req.isNavigationRequest(), { timeout: 1000 })
      .catch(() => null);
    await page.getByLabel('パスワード').press('Enter');
    await page.getByRole('button', { name: 'ログイン' }).click({ force: true });

    expect((await submitted)?.url()).toBeUndefined();
    expectNoCredentialsInUrl(page.url());
    await expect(page.getByRole('button', { name: 'ログイン' })).toBeDisabled();
  });

  test('should keep credentials out of the URL if the form is submitted natively', async ({
    page,
  }) => {
    await page.route('**/*', (route) =>
      route.request().resourceType() === 'script' ? route.abort() : route.fallback()
    );
    await page.goto('/login');
    await fillCredentials(page);

    const navigation = page.waitForResponse((res) => res.request().isNavigationRequest());
    await page.locator('form').evaluate((form: HTMLFormElement) => form.requestSubmit());
    const response = await navigation;

    expectNoCredentialsInUrl(response.url());
    expect(response.request().method()).toBe('POST');
    expect(response.status()).toBe(403);
    const body = await response.text();
    expect(body).not.toContain(TEST_CREDENTIALS.email);
    expect(body).not.toContain(TEST_CREDENTIALS.password);
  });

  test('should keep values typed before hydration and log in with them', async ({ page }) => {
    let releaseScripts = () => {};
    const scriptsReleased = new Promise<void>((resolve) => {
      releaseScripts = resolve;
    });
    await page.route('**/*', async (route) => {
      if (route.request().resourceType() === 'script') await scriptsReleased;
      await route.fallback();
    });
    await page.goto('/login', { waitUntil: 'commit' });
    await fillCredentials(page);
    await expect(page.getByRole('button', { name: 'ログイン' })).toBeDisabled();

    releaseScripts();
    await page.getByRole('button', { name: 'ログイン' }).click();

    await expect(page).toHaveURL(/\/dashboard/);
  });
});

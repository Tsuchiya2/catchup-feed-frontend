import type { Page } from '@playwright/test';
import { test, expect } from '../support/test';
import { AUTH_TOKEN_KEY, TEST_CREDENTIALS } from '../support/auth';
import { MOCK_API_URL, corsHeaders, fulfillJsonError } from '../support/api-mock';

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

/** The form's own error; Next.js also renders a role="alert" route announcer. */
function loginError(page: Page) {
  return page.locator('form').getByRole('alert');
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

  test('should explain rejected credentials and allow another attempt', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('メールアドレス').fill(TEST_CREDENTIALS.email);
    await page.getByLabel('パスワード').fill('wrong-password');

    // A reload would drop the message, so count document loads from here on.
    const navigations: string[] = [];
    page.on('request', (req) => {
      if (req.isNavigationRequest()) navigations.push(req.url());
    });
    // The 401 proves the app sent the request; a native form submit would also
    // end on /login.
    const rejected = page.waitForResponse(
      (res) => new URL(res.url()).pathname === '/auth/token' && res.request().method() === 'POST'
    );
    await page.getByRole('button', { name: 'ログイン' }).click();
    expect((await rejected).status()).toBe(401);

    await expect(loginError(page)).toHaveText('メールアドレスまたはパスワードが正しくありません。');
    await expect(page.getByLabel('メールアドレス')).toHaveValue(TEST_CREDENTIALS.email);
    await expect(page.getByRole('button', { name: 'ログイン' })).toBeEnabled();
    await expect(page).toHaveURL(/\/login/);
    expectNoCredentialsInUrl(page.url(), 'wrong-password');
    expect(navigations).toEqual([]);

    await page.getByLabel('パスワード').fill(TEST_CREDENTIALS.password);
    await page.getByRole('button', { name: 'ログイン' }).click();
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test('should stay unauthenticated after rejected credentials', async ({ page }) => {
    await page.goto('/login');

    await page.getByLabel('メールアドレス').fill(TEST_CREDENTIALS.email);
    await page.getByLabel('パスワード').fill('wrong-password');
    await page.getByRole('button', { name: 'ログイン' }).click();
    await expect(loginError(page)).toBeVisible();

    await page.goto('/dashboard');
    await expect(page).toHaveURL(/\/login/);
  });

  for (const { status, body, message } of [
    { status: 429, body: 'Too Many Requests\n', message: /試行回数が上限に達しました/ },
    { status: 500, body: 'token generation failed\n', message: /サーバーで問題が発生しました/ },
  ]) {
    test(`should explain a ${status} without retrying`, async ({ page }) => {
      let attempts = 0;
      await page.route(`${MOCK_API_URL}/auth/token`, async (route) => {
        if (route.request().method() !== 'POST') return route.fallback();
        attempts += 1;
        await route.fulfill({
          status,
          contentType: 'text/plain; charset=utf-8',
          headers: corsHeaders(route),
          body,
        });
      });
      await page.goto('/login');
      await fillCredentials(page);
      await page.getByRole('button', { name: 'ログイン' }).click();

      await expect(loginError(page)).toHaveText(message);
      expect(attempts).toBe(1);
    });
  }

  test('should explain that the server is unreachable', async ({ page }) => {
    await page.route(`${MOCK_API_URL}/auth/token`, (route) => route.abort());
    await page.goto('/login');
    await fillCredentials(page);
    await page.getByRole('button', { name: 'ログイン' }).click();

    await expect(loginError(page)).toHaveText(/サーバーに接続できませんでした/);
  });

  test('should send an expired session back to login', async ({
    page,
    authenticated: _authenticated,
  }) => {
    // The page itself is served, then the session ends: the API answers 401 and
    // the cookie is gone.
    await page.route(`${MOCK_API_URL}/**`, async (route) => {
      await page.context().clearCookies({ name: AUTH_TOKEN_KEY });
      await fulfillJsonError(route, 401, { error: 'unauthorized' });
    });
    await page.goto('/dashboard');

    // No `?redirect=`: the API client navigated, not the proxy.
    await expect(page).toHaveURL(/\/login$/);
    await expect(page.getByRole('button', { name: 'ログイン' })).toBeVisible();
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

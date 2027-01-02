import type { Page } from '@playwright/test';

/** install(precache の全件取得)と有効化が終わり、このページを制御するまで待つ。 */
export async function waitForServiceWorker(page: Page) {
  await page.waitForFunction(
    () => navigator.serviceWorker.controller?.state === 'activated',
    null,
    {
      timeout: 30_000,
    }
  );
}

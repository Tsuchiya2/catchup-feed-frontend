import type { Page } from '@playwright/test';
import { test, expect } from '../support/test';

/**
 * Viewport-dependent layout regressions on 概況.
 *
 * `flex-1` on a container that stretches to the viewport has produced the same
 * regression twice: D-38 (記事詳細 footer) and D-39 (this grid — dropping to
 * two panels made the grid two auto rows, which `align-content: stretch` then
 * inflated, stranding ~123px between 明朝の候補 and 受信状況 at 390px). Both
 * fixes were "make `flex-1` desk-only", and neither regression was caught by a
 * test: no other e2e in this repo sets a viewport, so nothing exercised the
 * < 640px single-column path that the user actually reads on their phone.
 *
 * This spec closes that gap. It asserts the panels are separated by the grid's
 * own `gap-[26px]` and nothing more — a stretched row shows up here as a gap
 * several times too large.
 */

/** The 本文 grid's `gap-[26px]`; the only space that belongs between panels. */
const PANEL_GAP_PX = 26;

/** iPhone 14/15 logical viewport — the primary reading device (CLAUDE.md). */
const PHONE = { width: 390, height: 844 };

/**
 * Measure both panels in one evaluate, after their data has arrived.
 *
 * The placeholder rows are 49px and the article rows 49.25px. Two separate
 * `boundingBox()` calls could see the three rows change in between, which read
 * as a 26.75px gap although the rendered gap is 26px before and after.
 */
async function measurePanels(page: Page) {
  const panel = (name: string) =>
    page.locator('section').filter({ has: page.getByRole('heading', { name }) });
  const upcoming = panel('明朝の候補');
  const reception = panel('受信状況');

  await expect(upcoming.locator('a[href^="/articles/"]')).toHaveCount(3);
  await expect(reception.getByText('Alice')).toBeVisible();

  // `or()` matches in document order: 明朝の候補 first.
  const boxes = await upcoming.or(reception).evaluateAll((panels) =>
    panels.map((el) => {
      const { x, y, width, height } = el.getBoundingClientRect();
      return { x, y, width, height };
    })
  );
  expect(boxes).toHaveLength(2);
  return { upcoming: boxes[0], reception: boxes[1] };
}

test.describe('Dashboard layout', () => {
  test('separates the stacked panels by exactly the grid gap at 390px', async ({
    page,
    authenticated: _auth,
  }) => {
    await page.setViewportSize(PHONE);
    await page.goto('/dashboard');

    const { upcoming, reception } = await measurePanels(page);

    // Single column at this width, so 受信状況 sits below 明朝の候補.
    expect(reception.y).toBeGreaterThan(upcoming.y);

    const gap = reception.y - (upcoming.y + upcoming.height);
    // Precision 0 = within half a pixel, so sub-pixel layout rounding cannot
    // flake the test while a stretched row (was 122.88px) still fails loudly.
    expect(gap).toBeCloseTo(PANEL_GAP_PX, 0);
  });

  test('keeps the panels side by side at 1440px', async ({ page, authenticated: _auth }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/dashboard');

    const { upcoming, reception } = await measurePanels(page);

    // Two columns: the panels share a top edge instead of stacking. This is
    // the half `desk:flex-1` must not change.
    expect(reception.y).toBeCloseTo(upcoming.y, 0);
    expect(reception.x).toBeGreaterThan(upcoming.x + upcoming.width);
  });

  test('splits the bottom bar into three equal tabs at 390px', async ({
    page,
    authenticated: _auth,
  }) => {
    await page.setViewportSize(PHONE);
    await page.goto('/dashboard');

    const tabs = page.locator('nav.fixed').getByRole('link');
    await expect(tabs).toHaveText(['卓概況', '入力ソース', '送出友人']);
    for (const tab of await tabs.all()) {
      const box = await tab.boundingBox();
      // flex-1 splits the content box, so the 1px dividers shift widths slightly.
      expect(Math.abs(box!.width - PHONE.width / 3)).toBeLessThan(2);
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

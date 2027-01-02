/**
 * 失敗したときに英語を画面に出さない(D-55)。backend の文言は英語のまま変わらない
 * ので、主要画面の読み込みと、すべてのフォーム・操作の失敗を画面で確かめる。
 */
import type { Locator, Page } from '@playwright/test';
import { corsHeaders, fulfillJsonError, MOCK_API_URL } from '../support/api-mock';
import { expect, test } from '../support/test';

const hanako = {
  id: 500,
  name: 'Hanako',
  email: 'hanako@example.com',
  active: true,
  created_at: new Date().toISOString(),
};

/** 書き込みをすべて、指定した応答で失敗させる。 */
async function failWrites(page: Page, status: number, error: string) {
  await page.route(`${MOCK_API_URL}/**`, (route) =>
    ['GET', 'OPTIONS'].includes(route.request().method())
      ? route.fallback()
      : fulfillJsonError(route, status, { error })
  );
}

/** 「エラー」欄がすべて日本語であること。画面の用語だけは英字を許す。 */
async function expectJapanese(alerts: Locator) {
  await expect(alerts.first()).toBeVisible();
  for (const text of await alerts.allInnerTexts()) {
    expect(text).toMatch(/[ぁ-ん]/);
    expect(text.replace(/URL|http\(s\):\/\//g, '')).not.toMatch(/[a-z]/i);
  }
}

test.beforeEach(async ({ authenticated: _authenticated, context }) => {
  await context.route(`${MOCK_API_URL}/viewers`, (route) =>
    route.request().method() === 'GET'
      ? route.fulfill({ json: [hanako], headers: corsHeaders(route) })
      : route.fallback()
  );
});

const click = (page: Page, name: string) => page.getByRole('button', { name }).first().click();

const addSource = async (page: Page) => {
  await click(page, 'ソースを追加');
  await page.getByTestId('source-name-input').fill('New');
  await page.getByTestId('source-url-input').fill('https://new.example.test/rss');
  await page.getByTestId('source-category-input').fill('tech');
  await page.getByTestId('source-save-button').click();
};
const editSource = async (page: Page) => {
  await click(page, 'ソースを編集: Go Blog');
  await page.getByTestId('source-url-input').fill('https://new.example.test/rss');
  await page.getByTestId('source-save-button').click();
};
const addViewer = async (page: Page) => {
  await click(page, '視聴者を追加');
  await page.getByTestId('viewer-name-input').fill('Jiro');
  await page.getByTestId('viewer-email-input').fill('jiro@example.com');
  await page.getByTestId('viewer-password-input').fill('long-enough-password');
  await page.getByTestId('viewer-save-button').click();
};

/** 操作ごとの、backend が実際に返す文言と、画面に出る文の要点。 */
const writes: {
  name: string;
  path: string;
  act: (page: Page) => Promise<void>;
  status: number;
  error: string;
  shown: string;
}[] = [
  {
    name: 'ソースの追加',
    path: '/sources',
    act: addSource,
    status: 400,
    error: 'source with this feed URL already exists',
    shown: 'このフィード URL はすでに登録されています',
  },
  {
    name: 'ソースの編集',
    path: '/sources',
    act: editSource,
    status: 409,
    error: 'source with this feed URL already exists',
    shown: '以前に削除したソースの URL です',
  },
  {
    name: 'ソースの編集(理由が伏せられた 400)',
    path: '/sources',
    act: editSource,
    status: 400,
    error: 'internal server error',
    shown: 'ソースを保存できませんでした',
  },
  {
    name: 'ソースの削除',
    path: '/sources',
    act: async (page) => {
      await click(page, 'ソースを削除: Go Blog');
      await page.getByTestId('source-delete-confirm-button').click();
    },
    status: 404,
    error: 'source not found',
    shown: 'このソースは見つかりませんでした',
  },
  {
    name: 'ソースの切り替え',
    path: '/sources',
    act: (page) => page.getByRole('switch', { name: 'Go Blog の有効状態を切り替え' }).click(),
    status: 400,
    error: 'internal server error',
    shown: 'ソースの状態を更新できませんでした',
  },
  {
    name: '友人の追加',
    path: '/subscribers',
    act: async (page) => {
      await click(page, '友人を追加');
      await page.getByTestId('subscriber-name-input').fill('Erin');
      await page.getByTestId('subscriber-email-input').fill('erin..x@example.com');
      await page.getByTestId('subscriber-save-button').click();
    },
    status: 400,
    error: 'email is invalid',
    shown: 'メールアドレスの形式が正しくありません',
  },
  {
    name: '友人の編集',
    path: '/subscribers',
    act: async (page) => {
      await click(page, '友人を編集: Alice');
      await page.getByTestId('subscriber-name-input').fill('Alicia');
      await page.getByTestId('subscriber-save-button').click();
    },
    status: 404,
    error: 'subscriber not found',
    shown: 'この友人は見つかりませんでした',
  },
  {
    name: '友人の無効化',
    path: '/subscribers',
    act: async (page) => {
      await click(page, '友人を無効化: Bob');
      await page.getByTestId('subscriber-deactivate-confirm-button').click();
    },
    status: 404,
    error: 'subscriber not found',
    shown: 'この友人は見つかりませんでした',
  },
  {
    name: 'トークンの発行',
    path: '/subscribers/1',
    act: (page) => page.getByTestId('token-issue-button').click(),
    status: 409,
    error: 'token cannot be issued: subscriber is deactivated',
    shown: 'この友人は無効化されているため、新しいトークンは発行できません',
  },
  {
    name: 'トークンの失効',
    path: '/subscribers/1',
    act: async (page) => {
      await click(page, 'トークン #101 を失効');
      await click(page, '完全に失効させる');
    },
    status: 404,
    error: 'token not found',
    shown: 'このトークンは見つかりませんでした',
  },
  {
    name: '視聴者の追加',
    path: '/viewers',
    act: addViewer,
    status: 409,
    error: 'internal server error',
    shown: 'このメールアドレスは、すでに別の視聴者に登録されています',
  },
  {
    name: '視聴者の編集',
    path: '/viewers',
    act: async (page) => {
      await click(page, '視聴者を編集: Hanako');
      await page.getByTestId('viewer-password-input').fill('long-enough-password');
      await page.getByTestId('viewer-save-button').click();
    },
    status: 400,
    error: 'password is invalid: must be at most 72 bytes',
    shown: 'パスワードは 72 バイト(半角 72 文字)以内にしてください',
  },
  {
    name: '視聴者の切り替え',
    path: '/viewers',
    act: (page) => click(page, '視聴者を無効化: Hanako'),
    status: 404,
    error: 'viewer not found',
    shown: 'この視聴者は見つかりませんでした',
  },
  {
    name: '視聴者の削除',
    path: '/viewers',
    act: async (page) => {
      await click(page, '視聴者を削除: Hanako');
      await page.getByTestId('viewer-delete-confirm-button').click();
    },
    status: 403,
    error: 'internal server error',
    shown: 'この操作を行う権限がありません',
  },
];

// Next.js の画面遷移用の要素(role="alert")と開発用オーバーレイ(console.error の
// 中身を出す)を除くため、アプリの領域に絞る
const app = (page: Page) => page.locator('main, [role="dialog"]:not(nextjs-portal *)');
const alertsIn = (page: Page) => app(page).getByRole('alert', { includeHidden: true });

for (const { name, path, act, status, error, shown } of writes) {
  test(`${name}: ${status} の文言を日本語で出す`, async ({ page }) => {
    await failWrites(page, status, error);
    await page.goto(path);
    await act(page);
    await expect(alertsIn(page).filter({ hasText: shown })).toBeAttached();
    await expectJapanese(alertsIn(page).filter({ hasText: shown }));
    await expect(app(page).getByText(error)).toHaveCount(0);
  });

  test(`${name}: 知らない文言は出さずにログへ残す`, async ({ page }) => {
    const logged = page.waitForEvent(
      'console',
      (message) => message.type() === 'warning' && message.text().includes('brand new reason')
    );
    await failWrites(page, 422, 'brand new reason');
    await page.goto(path);
    await act(page);
    await expectJapanese(alertsIn(page));
    await expect(app(page).getByText('brand new reason')).toHaveCount(0);
    await logged;
  });
}

for (const path of [
  '/articles',
  '/articles?keyword=go',
  '/sources',
  '/sources?keyword=go',
  '/subscribers',
  '/subscribers/1',
  '/viewers',
  '/access-logs',
]) {
  test(`${path}: 読み込みの 4xx と壊れた応答を日本語で出す`, async ({ page }) => {
    const fail = (status: number, body: unknown) =>
      page.route(`${MOCK_API_URL}/**`, (route) =>
        route.request().url().endsWith('/auth/me')
          ? route.fallback()
          : fulfillJsonError(route, status, body)
      );
    await fail(400, { error: 'brand new reason' });
    await page.goto(path);
    await expectJapanese(alertsIn(page));
    if (path === '/sources?keyword=go') {
      await expect(alertsIn(page)).toContainText('検索キーワードが長すぎるか');
    }
    await expect(app(page).getByText('brand new reason')).toHaveCount(0);

    if (path.startsWith('/articles')) {
      await fail(200, { unexpected: true });
      await page.reload();
      await expectJapanese(alertsIn(page));
      await expect(app(page).getByText(/Invalid/)).toHaveCount(0);
    }
  });
}

for (const { path, open, fields, save } of [
  { path: '/sources', open: 'ソースを追加', fields: 3, save: 'source-save-button' },
  { path: '/subscribers', open: '友人を追加', fields: 1, save: 'subscriber-save-button' },
  { path: '/viewers', open: '視聴者を追加', fields: 3, save: 'viewer-save-button' },
]) {
  test(`${open}: 空のまま送ると、各欄の下に日本語で出す`, async ({ page }) => {
    await page.goto(path);
    await click(page, open);
    await page.getByTestId(save).click();
    await expect(page.getByRole('dialog').getByRole('alert')).toHaveCount(fields);
    await expectJapanese(page.getByRole('dialog').getByRole('alert'));
  });
}

test('ソースの言語: 空にすると en を送り、触らなければ送らない', async ({ page, api }) => {
  api.sources[0].lang = 'ja';
  const bodies: unknown[] = [];
  await page.route(`${MOCK_API_URL}/sources/*`, (route) => {
    if (route.request().method() === 'PUT') bodies.push(route.request().postDataJSON());
    return route.fallback();
  });
  await page.goto('/sources');
  await click(page, 'ソースを編集: Go Blog');
  await page.getByTestId('source-category-input').fill('dev');
  await page.getByTestId('source-save-button').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);

  await click(page, 'ソースを編集: Go Blog');
  await expect(page.getByTestId('source-lang-input')).toHaveValue('ja');
  await page.getByTestId('source-lang-input').fill('');
  await page.getByTestId('source-save-button').click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  expect(bodies).toEqual([{ category: 'dev' }, { lang: 'en' }]);
  await expect(
    page.getByRole('listitem', { name: 'ソース: Go Blog' }).getByLabel('言語: en')
  ).toBeVisible();
});

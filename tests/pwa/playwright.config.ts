import { defineConfig, devices } from '@playwright/test';
import { MOCK_API_URL } from '../e2e/support/constants';

/** `next dev` の E2E(3100)とも手元の開発サーバー(3000)とも重ならないポート。 */
const PWA_PORT = 3101;

/**
 * Service Worker のテスト。Service Worker は本番ビルドにしか無いので、
 * `next dev` を使う tests/e2e とは分けて、ビルドした成果物を `next start` で検査する。
 */
export default defineConfig({
  testDir: '.',
  outputDir: '../../test-results',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: process.env.CI
    ? [['github'], ['html', { outputFolder: '../../playwright-report', open: 'never' }], ['list']]
    : [['list']],
  use: {
    baseURL: `http://localhost:${PWA_PORT}`,
    trace: 'on-first-retry',
  },
  projects: [{ name: 'mobile', use: { ...devices['Pixel 7'] } }],
  webServer: {
    command: `npm run build && npm run start -- --port ${PWA_PORT}`,
    cwd: '../..',
    url: `http://localhost:${PWA_PORT}`,
    // 使い回すと古いビルドを検査してしまう。
    reuseExistingServer: false,
    timeout: 300 * 1000,
    // ログの設定は空にして、手元の .env に左右されない既定値で検査する。
    env: {
      NEXT_PUBLIC_API_URL: MOCK_API_URL,
      NEXT_PUBLIC_LOG_LEVEL: '',
      NEXT_PUBLIC_LOG_FORMAT: '',
      NEXT_PUBLIC_LOG_SAMPLE_RATE: '',
    },
  },
});

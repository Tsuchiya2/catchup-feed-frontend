import type { BrowserContext } from '@playwright/test';
import { MOCK_API_URL } from './constants';

/**
 * 最初の書き込みを「サーバーでは成立したが、応答だけが届かない」状態にする。
 * 2回目以降は通常どおり処理するので、再送すると二重に登録される。
 *
 * @param commit サーバー側で成立した結果を ApiMock に反映する
 * @returns 受け取った書き込みの一覧("POST /subscribers" など)
 */
export async function loseFirstWriteResponse(
  context: BrowserContext,
  commit: () => void
): Promise<string[]> {
  const writes: string[] = [];
  await context.route(`${MOCK_API_URL}/**`, async (route) => {
    const request = route.request();
    if (request.method() === 'GET' || request.method() === 'OPTIONS') return route.fallback();
    writes.push(`${request.method()} ${new URL(request.url()).pathname}`);
    if (writes.length > 1) return route.fallback();
    commit();
    return route.abort('connectionreset');
  });
  return writes;
}

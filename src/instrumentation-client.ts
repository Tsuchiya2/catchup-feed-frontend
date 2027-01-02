/**
 * Service Worker の登録。
 *
 * ルートレイアウトではなくここに置くのは、ログイン画面やエラー画面も含む全ページで、
 * 機能フラグ(NEXT_PUBLIC_FEATURE_PWA)に関係なく登録するため。
 * 開発時は登録しない。
 */
import { Serwist } from '@serwist/window';

if (
  process.env.NODE_ENV === 'production' &&
  'serviceWorker' in navigator &&
  typeof caches !== 'undefined'
) {
  new Serwist('/sw.js', { scope: '/' }).register().catch((error: unknown) => {
    console.error('Service worker registration failed:', error);
  });

  // オフライン中に表示した古い内容を、回線が戻ったら取り直す。
  window.addEventListener('online', () => window.location.reload());
}

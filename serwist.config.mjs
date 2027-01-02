// Service Worker の生成設定(D-54)。`next build` の後に `serwist build` が読み、
// src/sw.ts を esbuild でバンドルして public/sw.js を書き出す。
import { generateGlobPatterns, serwist } from '@serwist/next/config';

export default await serwist.withNextConfig(({ distDir }) => ({
  swSrc: 'src/sw.ts',
  swDest: 'public/sw.js',
  // 認証で守られた画面の HTML を precache しない。precache はネットワークより先に
  // 返るため、入れるとログアウト後も proxy のリダイレクトを飛び越えて表示される。
  precachePrerendered: false,
  // 既定のパターンはフォントを含まないので足す。
  globPatterns: [...generateGlobPatterns(`${distDir}/`), `${distDir}/static/**/*.woff2`],
}));

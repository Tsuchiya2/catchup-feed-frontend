# catchup-feed-frontend(pulse ダッシュボード)

Next.js 16(App Router)+ React 19 + TypeScript 6.0 + Tailwind 4 の PWA 運用ダッシュボード。Vercel(`pulse.catchup-feed.com`)から Pi の backend(`radio.catchup-feed.com`)を叩いて運用中。全体像と規約は親ディレクトリの `CLAUDE.md`、Phase 別設計は `docs/pulse-phase1〜3-design.md` と `docs/decisions.md`、**画面デザインは `design_handoff_catchup_feed_console/README.md`(放送卓)** が正。ここにはリポジトリ固有の事項のみ書く。

## このリポジトリの約束

- API 型は手書きせず `npm run generate:api` で backend の Swagger から生成する(C-19。生成済み `src/types/generated/api.d.ts` を正として扱い、読みやすいエイリアスだけを `src/types/api.d.ts` に置く)
- `npm run lint`(max-warnings 0)と `npm run test`(Vitest)が完了条件。画面を触ったら `npm run test:e2e`(Playwright)と `npm run build` も通す。画面追加時は Storybook のストーリーも追う
- **本番ビルドは `npm run build`**(Turbopack の `next build` → `serwist build` が `public/sw.js` を生成。D-54)。`next build` だけでは Service Worker が作られず、PWA のオフラインキャッシュが消える。画面は普通に動くので気づきにくい
  - 生成の設定は `serwist.config.mjs`、登録は `src/instrumentation-client.ts`(全ページ。開発時は登録しない)。認証で守られた画面の HTML は precache しない(`precachePrerendered: false`)
  - `src/sw.ts`・`serwist.config.mjs`・登録・ビルド手順を触ったら `npm run test:pwa` を通す
- Next.js の API や規約は、書く前に同梱ドキュメント `node_modules/next/dist/docs/` の該当ガイドで確認する(学習データの知識と食い違うことがある)
- PWA(Serwist)を壊さない。**機微 API を足したら `src/sw.ts` の `SENSITIVE_API_SEGMENTS` にも追加する**(NetworkOnly にしないと私的データがディスクキャッシュに残る)。ビルド後にスマホ幅での表示確認を必ず行う(ユーザーの主要動線はスマホ)
- **画面に英語のエラーを出さない**(D-55)。backend の文言(英語)は API の契約として変えず、`src/utils/errorMessages.ts` の対応表で日本語にする。backend に 4xx の文言が増えたら表にも足す(無くてもステータスごとの汎用文になり、元の文言は `Untranslated API error` の warn に残る)。利用者向けに書いた文を投げるときは `DisplayError` を使う
- 認証は backend 発行の HttpOnly cookie(D-22)。localStorage / JS からの cookie 書き込みで JWT を保持しない。**ルート保護は `src/proxy.ts`(サーバー側)が担い、UI で隠すだけの担保は不可**。`viewer` ロール(D-27)は `/sources` の閲覧のみで、それ以外は proxy で遮断する
- UI 部品は Radix + Tailwind 4 の既存パターン(`src/components/ui/`)と放送卓トークン(`--color-console-*`、角丸 0・影なし・1px ヘアライン)に合わせる。新規コンポーネントライブラリの導入は親の承認制
- **backend API が無い領域をプレースホルダ(`—`)で描かない**。D-35(記事の音声プレイヤー)・D-38(記事詳細の右サイドバー / 左レールのホスト状態)・D-39(概況の5領域)で恒久 `—` を撤去した。復活させるなら backend の API 追加が先。design_handoff README の該当節も同時に改訂する
  - **唯一の既知の例外**: 概況の指標タイル(`< 900px`)のうち `EPISODE` `尺` `要約待ち` の3枚は恒久 `—` のまま残っている。D-39(4) がユーザーの撤去列挙に含まれなかったことを理由に判断を保留し、**次サイクルの再検討対象**として design_handoff README §3 に明記した状態。新しく `—` を足す根拠には使わないこと
- レイアウトは 3 段レスポンシブ(`>= 900px` レール / 640–899px 上部タブ / `< 640px` 下部タブ)。`flex-1` を本文 grid に直接使うと狭幅で空白が伸びる回帰を 2 度出しているため、`desk:flex-1` の形に揃える。ビューポート依存の回帰は `tests/e2e/dashboard/layout.spec.ts` が見張る
- Sentry は D-8 決定により削除済み。再導入しない(可観測性は `logger.ts` のコンソールログと backend のアクセスログで足りる)
- 初代 catchup-feed(EDAF 体制)期の文書は `docs/legacy/` にアーカイブ済み。参照しない
- コミットメッセージ・PR に Co-Authored-By 行を付けない

## 画面

`/dashboard`(概況)/ `/articles`(一覧・詳細)/ `/sources` / `/subscribers`(+ `/[id]` でトークン発行・失効)/ `/viewers`(D-27)/ `/access-logs`。ナビ外に `/`・`/login`・`/terms`・`/privacy`。

**トークン発行ダイアログのガードは仕様(D-5)**: 購読 URL は発行時に一度だけ表示、Escape・背景クリックで閉じられない、閉じたら再取得不可(失効+再発行のみ)、失効は不可逆であることを UI で明示。閉じるときに React Query の mutation キャッシュを `reset()` して平文トークンを残さない。

書籍(`/books`)と復習(`/learning`)の画面は D-50 で廃止した。復活させない。

# Changelog

## [1.13.10](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.9...catchup-feed-frontend-v1.13.10) (2027-01-02)


### Bug Fixes

* **deps:** upgrade Next.js to 16.4.2 and apply npm audit fixes ([46477fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/46477fa498fbec79bb6ea327aaa9b0b39330f74a))
* **deps:** upgrade Next.js to 16.4.2 and apply npm audit fixes ([1afeb55](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1afeb5515ca9ad5a36c23eb58bcf77fd75f39086))
* ソースの有効/無効スイッチを、いつもサーバーの値に合わせる ([9e32256](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9e3225619eed5a9fb0eea63066aff48a49154eca))
* ログインフォームを JS の読み込み完了まで送信できないようにする ([880f4f3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/880f4f3c70ee237606e17e8fdb34558823e9d400))
* ログインフォームを JS の読み込み完了まで送信できないようにする ([b6c82a4](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b6c82a474c4fbb598a8d57402f64c41411fde714))
* ログイン失敗時に理由を表示し、余白の E2E を安定させる ([890ed64](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/890ed64e65eb231d8920ed86f45bae405b89f8b7))
* ログイン失敗時に理由を表示する ([ae60c42](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ae60c42fc025a6a1322f8ce16f1ba61ce22698e2))
* ログイン後の遷移先を自サイト内のパスに限定する ([b775f79](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b775f79bb83dce6f9014ba2a6a52758e0ce88d19))
* ログイン済みで /login を開いたときの遷移先を自サイト内のパスに限定する ([82a92fd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/82a92fdf7ff0c62dfc809b2d5e3bb9d772806d3f))
* 回線が戻ったときに入力中の内容と購読 URL を消さない ([6ef043e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6ef043e0932e72e20dfb6344f4e76eac88efd4ac))
* 回線が戻ったときに入力中の内容と購読 URL を消さない ([1cbd9af](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1cbd9afc7607dd6a90b4948b35867dd92467de91))
* 応答が失われた保存の後に元の値へ戻したときも、その値を送る ([1dceec7](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1dceec79424c8e8f6f06bc30373248af5b4eb11e))
* 書き込みの自動再送をやめ、失敗後も一覧を取り直す ([02b520e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/02b520e8a193570745c9ac036325be5d21f11e0a))
* 直前の取得が空や壊れた応答のときは保存しない ([302448c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/302448cb4c3cf6d8593705c924e0d12ba818734d))
* 移行中は /learning と /books を Service Worker のキャッシュ対象外に保つ (D-50) ([5006080](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5006080a73b2aa8f405e478e73721e29be5f4ca8))
* 編集で他の端末の変更を戻さず、通信エラーを日本語で案内する ([a2a437f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a2a437f363f29ea32c91dfa23ae3cff61703e007))
* 編集で他の端末の変更を戻さず、通信エラーを日本語で案内する ([d0e73b0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d0e73b0305cbeb16f801062b9f654d32862ad395))


### Code Refactoring

* API 型を再生成し、書籍・復習の残骸を撤去 (D-50) ([999d4f7](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/999d4f772ad186fc03b57bfc29b47b0ed156e486))
* API 型を再生成し、書籍・復習の残骸を撤去 (D-50) ([1ccb1f7](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1ccb1f7f8413ecf95977f7cd5205937f18520fb6))
* 書籍と復習(学習ループ)の画面・API 呼び出しを撤去 (D-50) ([42bc043](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/42bc043de98653f7462d3a449da2267c01afac18))
* 書籍と復習の画面を撤去する (D-50) ([1a19c82](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1a19c8211b0c7eb30ad73d6e2b92d6c38044cec5))


### Documentation

* CLAUDE.md から Next.js の自動生成ブロックを削除する ([46807e4](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/46807e4b9a8f61dd93e2aa361b0fbefddd2e73cc))


### Miscellaneous

* **deps:** bump Next.js to 16.4.5 ([e3e852a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e3e852a0a73357c1581c2da4c9a6edd190146180))
* **deps:** bump Next.js to 16.4.5 ([b2227ae](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b2227aeb01c6bdca412c38b8b446440cae4d9e58))
* **deps:** bump Next.js to 16.5.3 ([d2ad2d3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d2ad2d34200ea8f02ff5479f6486dabb47bb0686))
* **deps:** bump Next.js to 16.5.3 ([53c455d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/53c455d7da540aadaf8cb24871cf47783f5586cf))
* **deps:** bump Node.js runtime to 26 LTS ([1f3d1fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1f3d1fab19765f15a3810b8792a87d589acf8d26))
* **deps:** bump Node.js runtime to 26 LTS ([e5cff18](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e5cff1813c55ec0fae896561345cccb73861fc02))
* **deps:** pin Node 26 via engines and bump @types/node to 26 ([02d0be1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/02d0be12f11b8d8775e13b2ebf0ff43d5a93e16f))
* **deps:** 依存をまとめて更新し、脆弱性の指摘を解消する ([5920f9d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5920f9d5ddaedf9f983cac1b3effe7b63e5f690d))
* **deps:** 依存をまとめて更新し、脆弱性の指摘を解消する ([9d8ac1f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9d8ac1ff5c8c6b32560b32446c49153e31c89d24))
* next dev が生成する AGENTS.md の誤コミットを防ぐ ([c383c27](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c383c27f5b9f9c3297c8fc335a5038415b3d04a1))
* next dev による AGENTS.md の生成と更新案内を止める ([f1b7c8b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f1b7c8b51035696704fcf692fee5174593da299b))
* Next.js の脆弱性案内を残し、AGENTS.md を gitignore に追加 ([4c24af5](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4c24af53aa35ebcd7c41658d4f0d3b31ff8fb190))
* 本番で表示されない PWA の更新通知とインストール案内を削除 ([f245e18](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f245e18fa89c4587e47e460d51f1105a28a7aca4))
* 本番で表示されない PWA の更新通知とインストール案内を削除 ([98991d6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/98991d6d56edba12059c23b21a396524be1c08cd))
* 本番のコンソールに開発用ログを出さず、使われていないコードと設定を消す ([327101d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/327101daac5483180c68c72929bcd9bc22c03a50))
* 本番のコンソールに開発用ログを出さず、使われていないコードと設定を消す ([682a42f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/682a42f64025667d7cda2e70b605d1b1df1b63dd))

## [1.13.9](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.8...catchup-feed-frontend-v1.13.9) (2026-08-26)


### Bug Fixes

* enforce webpack production builds ([ecdc9ea](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ecdc9ea802cc60973f133474a095a33c035e1611))


### Miscellaneous

* upgrade Next.js and TypeScript ([1237993](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1237993b57f18d161fc8460e19085ed7115ba559))
* upgrade Next.js and TypeScript ([d0aea56](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d0aea5659188f796233f5f80f62eb1c604e43be8))

## [1.13.8](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.7...catchup-feed-frontend-v1.13.8) (2026-08-17)


### Documentation

* **readme:** 47 条の 5 の射程を誤らせない書き方に直す ([cefc21b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cefc21bec841e8ca39f7dc62f3ed66684ac22f9c))
* **readme:** 友人・視聴者の位置づけとコンテンツの取り扱いを明記する ([1f1983a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1f1983a70c4d1e76ef94b91dcf40179d8151d93d))
* **readme:** 画面一覧に運用上の補足を追記する ([5ef1afd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5ef1afdfb74f3ffa8388c7c25f7632bdb0f57292))

## [1.13.7](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.6...catchup-feed-frontend-v1.13.7) (2026-08-16)


### Documentation

* **readme:** システム全体像の図を概要に追加する ([7830ef3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7830ef3c27ab9f91387da24cecbadfc1ef36fd73))
* **readme:** 全体像の図と現行 UI のキャプチャを載せ、旧デザインの残骸を差し替える ([925984c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/925984cd1d85d1936a119fab3fe752a57c58738d))
* **readme:** 現行 UI のキャプチャを README に載せ、旧デザインの残骸を差し替える ([c3b8cdf](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c3b8cdfee06af255f4cc2ccd3db9dd5aa5789906))

## [1.13.6](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.5...catchup-feed-frontend-v1.13.6) (2026-08-15)


### Documentation

* **legacy:** mask local absolute paths in archived docs ([deae1cc](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/deae1cc87e6e77de59b62c57fd6d7d88f538c09e))
* **legacy:** アーカイブ文書のローカル絶対パスをマスクする ([c477f98](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c477f987b3097d6409e287f5938c296b1fd1a289))

## [1.13.5](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.4...catchup-feed-frontend-v1.13.5) (2026-08-13)


### Bug Fixes

* 概況の docblock が挙げる通知チャネルを実態に合わせる ([2b42e12](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2b42e12ecea0092422e0ef63c6627fdf8d546a2b))


### Documentation

* ドキュメントを現行実装に追随させる ([57672e0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/57672e013b51bacc5eeb9d54766fc00dc524753e))
* ドキュメントを現行実装に追随させる ([4039363](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4039363f1058b7a25a92f063817afa4f85088921))
* レビュー指摘の反映(隔離時に壊れた相対リンクと、プレースホルダ規則の例外明記) ([482ead4](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/482ead4a631f06c45eb6bcc7cef649873f70dcd1))

## [1.13.4](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.3...catchup-feed-frontend-v1.13.4) (2026-08-13)


### Bug Fixes

* 概況から API 未提供のプレースホルダ領域を削除 ([53c187a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/53c187a3066c072ca42381ae46ffc0ad5089d1af))
* 概況から API 未提供のプレースホルダ領域を削除(D-39) ([e0d1940](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e0d1940bc747aea968b74d57c586f2544dc6140a))
* 概況のステータスバンドを desk 幅のみの表示にする ([69bf20a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/69bf20a9f82d5ccfebdbe5b03508032949e9107a))
* 概況のスマホ幅でパネル間に空白が空く回帰を修正 ([5be837d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5be837d8b4bd7ed4aae2ceba3144852a59d7aa55))


### Code Refactoring

* 概況のステータスバンド内側の冗長な表示制御を削除 ([4d38744](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4d3874484b4ed65305cf325317ff57f6156cebc7))

## [1.13.3](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.2...catchup-feed-frontend-v1.13.3) (2026-08-12)


### Bug Fixes

* パンくずリンクのタップ領域を幅方向にも確保 ([9379924](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9379924cf18da3fc9dc9495bbddb8eb01fdd3289))
* 左レールからホスト状態表示を削除 ([f045d1b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f045d1b092344cbd7cb49701ceabcd8be410c74d))
* 記事詳細から API 未提供のプレースホルダ領域を削除 ([cf5e219](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cf5e21920503804a6d9e128b3ca88fc64ebceffa))
* 記事詳細と左レールから API 未提供のプレースホルダ領域を削除 ([644cc9f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/644cc9f2ef90d6a95f1bdeb4a440c9d3dbe3fb5f))

## [1.13.2](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.1...catchup-feed-frontend-v1.13.2) (2026-08-12)


### Bug Fixes

* 記事詳細の再生できない音声プレイヤーを削除 ([fd136f9](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fd136f9d8930958bf094e18bbb4ba813e2d3c159))
* 記事詳細の再生できない音声プレイヤーを削除 ([1fccc1b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1fccc1b02631deb09b2300ea0c6357263d7a4b5f))

## [1.13.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.13.0...catchup-feed-frontend-v1.13.1) (2026-08-12)


### Bug Fixes

* スマホ幅ボトムタブの「入力」をソース一覧に変更 ([e911226](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e9112264f12cd7dc3db35ff15f7f5537b484a6f8))
* 利用規約・プライバシーポリシーの記述を修正 ([dece8df](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/dece8dff1891f09b40b6d46e1bb37b480f4b6f72))
* 利用規約・プライバシーポリシーの記述修正とスマホ幅ナビの導線変更 ([a266ff6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a266ff6e50df2eb51635dc04e06ed6497261458c))


### Miscellaneous

* 参照されていないスクリーンショットを削除 ([3707cb8](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3707cb8dc17cca2f611a06e5c4c55b63e0c2a474))

## [1.13.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.12.0...catchup-feed-frontend-v1.13.0) (2026-08-11)


### Features

* 放送卓(改訂版)デザインの基盤と主要4画面を実装 ([06387d1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/06387d11bc08ff1f8b020222e88aaaabeb222f22))
* 放送卓デザインへの全面リデザイン ([8a80771](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/8a80771a9afe9efa7fb7326a3d110f512794fbd8))
* 残り全画面を放送卓デザインに統一 ([246f07d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/246f07d9252d62864d5aaf28be9563d4f6d26bf4))


### Bug Fixes

* 規約・プライバシーから招待の表現を削除 ([b303682](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b3036823b49e8cdbcb84c1006635e850bda65ef1))


### Miscellaneous

* ロゴ刷新に伴い PWA アイコン・OG 画像・favicon を差し替え ([773f2e7](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/773f2e70723ded8a7688f414964280fb41eca035))

## [1.12.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.11.1...catchup-feed-frontend-v1.12.0) (2026-08-08)


### Features

* ソース種別に newsletter を追加 ([0e7aab6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/0e7aab6dcb5662bbdd381d8357cb53fcb9c2f946))
* ソース種別に newsletter を追加 ([2e809c3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2e809c3dabf153cc540f25fe51279a314da05686))

## [1.11.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.11.0...catchup-feed-frontend-v1.11.1) (2026-08-04)


### Bug Fixes

* keep header navigation on legal pages and link them from public screens ([9794fce](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9794fcebff9e0fa9e473316cc9773a03842d5335))
* keep header navigation on legal pages and link them from public screens ([ea938cf](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ea938cf74f9f9c0de6a26d798512d645bf6adfa6))


### Documentation

* align README overview with backend wording ([ec1bba2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ec1bba2940b0a85b025eba95f71050da9952783f))

## [1.11.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.10.0...catchup-feed-frontend-v1.11.0) (2026-07-19)


### Features

* add read-only viewer accounts (D-27) ([bac85fb](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/bac85fb72b590dcb5a35bec19c2f517ca3da45de))
* add read-only viewer accounts (D-27) ([23f5584](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/23f55844bbcc5ddafa1bcbd014d6c459bb5bfddc))

## [1.10.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.9.3...catchup-feed-frontend-v1.10.0) (2026-07-11)


### Features

* 書籍 PDF 管理ページ(一覧・アップロード・削除、D-25) ([8b9d20e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/8b9d20e56b5cdff73891cd66e3fe28cd949b689d))
* 書籍 PDF 管理ページ(一覧・アップロード・削除、D-25) ([97e72eb](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/97e72eb0a57007963981a7ace21b209bc54e2036))


### Bug Fixes

* CI の型チェックと format チェックを修正 ([73c068a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/73c068ab90d41617456e91a6f9469b8717f5101f))
* レビュー指摘対応(SW キャッシュ除外・削除の冪等化ほか) ([49db7a8](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/49db7a8d8ab2fd648c64934350d7d54045fb55fe))
* 削除実行中は DeleteBookDialog を閉じられないようにガード ([bb6d37c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/bb6d37ce425bf24691feca36840552ae4f0dbfd6))

## [1.9.3](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.9.2...catchup-feed-frontend-v1.9.3) (2026-07-11)


### Documentation

* README の製品名表記を pulse から catchup-feed へ統一 ([f9dd8ca](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f9dd8ca7f45c14b7d8b67545cc2c5bfe618c4984))
* README を pulse の実態に刷新 ([4a43d66](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4a43d6654ec230186b40e3c3cbc3ff681f00a05c))
* README を pulse の実態に刷新 ([3312923](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/331292365b2f2364883f7496374c432f6ed81c9a))

## [1.9.2](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.9.1...catchup-feed-frontend-v1.9.2) (2026-07-11)


### Miscellaneous

* **deps:** bump Node 24, Next 16.2, ESLint 9 (flat config) and all deps to latest ([2f9cef5](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2f9cef5db54ea4dc75a29602fefd71116e23b8cf))
* **deps:** Node 24 + Next 16.2 + ESLint 9(flat config)+ 依存一括最新化 ([8e7cb14](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/8e7cb14cd871ac0bc2fd52ad16b28a927e608b6c))

## [1.9.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.9.0...catchup-feed-frontend-v1.9.1) (2026-07-11)


### Bug Fixes

* **security:** validate external hrefs, harden CSP, exclude sensitive APIs from SW cache ([2333b4d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2333b4d446a2b81d766a945d6f2c7197fc7751d2))


### Miscellaneous

* **auth:** remove dead JWT-storage config and refresh types (H-1 P2 cleanup) ([965720e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/965720e17f16175a47990d51e3204c633626c4eb))

## [1.9.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.8.2...catchup-feed-frontend-v1.9.0) (2026-07-10)


### Features

* **learning:** add Phase 3 grading, tracker, and book management screens ([4bc184b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4bc184b1c6f70025a13e1a62bb74b94a4f0a6913))


### Miscellaneous

* **learning:** regenerate API types from finalized Phase 3 swagger ([507d9e3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/507d9e3ba4c5f54c859171cbef04124b001c6389))

## [1.8.2](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.8.1...catchup-feed-frontend-v1.8.2) (2026-07-06)


### Miscellaneous

* 429 注釈修正(backend [#77](https://github.com/Tsuchiya2/catchup-feed-frontend/issues/77))への生成型追随 ([c245040](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c24504063d62907582c5a050e4cb9c0030a74324))
* regenerate API types after 429 annotation fix (backend PR [#77](https://github.com/Tsuchiya2/catchup-feed-frontend/issues/77)) ([ed5190b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ed5190bc8c17f4b3ddb634c6b06cadc2a661aafe))

## [1.8.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.8.0...catchup-feed-frontend-v1.8.1) (2026-07-06)


### Miscellaneous

* Storybook 10 更新 + Playwright e2e 整備 ([c91b80c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c91b80c8c8153e9402070aea75b22dd39a759455))
* upgrade Storybook 8.5 to 10.4 for Next.js 16 support ([d0fafe4](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d0fafe453049584f5c40dcb36229ff40a26967a9))

## [1.8.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.7.3...catchup-feed-frontend-v1.8.0) (2026-07-05)


### Features

* add subscriber, token and access-log admin screens with generated API types ([fee78fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fee78fa415e76f046abe1b0b65a19c68d297bacc))


### Code Refactoring

* derive source input types from generated request schemas ([cc5461d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cc5461d198c3d8a66229b4477700fe673e69da8c))
* remove role-based UI gating for single-admin model (C-20) ([a761800](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a76180059ed303ec57a1318d0fa6912052689637))
* remove Sentry integration (D-8) ([c54aed6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c54aed6b12aa83e710317385e1d389c2c0f4ad83))


### Documentation

* add pulse-era repository instructions (CLAUDE.md) ([eb0504d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/eb0504dbe020e10fb5ebd646384bbfcbd5572a5d))


### Miscellaneous

* fix favicon build failure and archive EDAF-era docs ([eaa8aa1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/eaa8aa15e0f5b78fde7f3e426b7db1806abf06ce))
* remove EDAF-era .claude assets ([f561c53](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f561c5344fccad9d39f5beab27c27bb06114ed63))

## [1.7.3](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.7.2...catchup-feed-frontend-v1.7.3) (2026-01-22)


### Miscellaneous

* **claude:** chore(claude):  ([fde970e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fde970e9e3b672d9648857f2be66cc07032aca69))
* **claude:** chore(claude):  ([0282849](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/0282849439b091621d3a88dd9974dfbdf2345aae))
* **claude:** update docker command permissions ([117cf5e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/117cf5efd7fdcb8cf1d3507552946b1cb79b2f1c))

## [1.7.2](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.7.1...catchup-feed-frontend-v1.7.2) (2026-01-18)


### Documentation

* **readme:** remove planned features section ([77f63f2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/77f63f2bedd25bb0ffd801b58c0468e7ebd59648))

## [1.7.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.7.0...catchup-feed-frontend-v1.7.1) (2026-01-18)


### Documentation

* **readme:** add screenshots section for portfolio presentation ([99c61f1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/99c61f1bc24c7adcbf24ff7326afa6648063a69d))
* **readme:** add screenshots section for portfolio presentation ([3a7d086](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3a7d08664bd876734827ce9912a2e132dcfc834a))

## [1.7.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.6.1...catchup-feed-frontend-v1.7.0) (2026-01-18)


### Features

* add active/inactive toggle for sources (admin only) ([08ec16b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/08ec16ba4b4c02ca9c660ca16ce7733add461961))
* add active/inactive toggle for sources (admin only) ([e41d98a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e41d98a28efd955ce30c9cd3ac2cc43ec120a6bd))
* add GitHub Actions CI and fix various issues ([80db2f0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/80db2f0ffb7efbdb5a231633696ab3902960c808))
* add GitHub Actions CI and fix various issues ([25404e0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/25404e04959974568db491aadf5249ca6cbe7683))
* add mock API endpoint for article search ([71b55cf](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/71b55cffcc08e1213e7ac2d80d63e841bc4ba098))
* add PWA support, token refresh, and observability infrastructure ([6323098](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6323098695213af54295400f88966728143c889c))
* add source creation dialog for admin users ([e39c22b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e39c22b85581f49d2c5e118106d7d9de509d2ef2))
* add source creation dialog for admin users ([9fe1737](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9fe173759ec9c414b13df88ec2521715dfee6afb))
* add source_name field support for article API response ([#1](https://github.com/Tsuchiya2/catchup-feed-frontend/issues/1)) ([62766d3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/62766d3811abcafa6421beae673fd175224dc5cb))
* add source_name field support for article API response ([#1](https://github.com/Tsuchiya2/catchup-feed-frontend/issues/1)) ([382a3ac](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/382a3ac3fbd6e1a30cf40d18a6315ae7bbfc6503))
* ADMIN_USERによるSource編集機能を追加 ([9b83226](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9b83226da7298d54dd5c22449f8caef6ce141382))
* ADMIN_USERによるSource編集機能を追加 ([e7a9a5d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e7a9a5df1f20b3449c3f262c9af8f0e9f8f4d508))
* apply cyber/tech theme UI based on brand logo ([ff5c203](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ff5c20343bd4a55aa3315dd2af6e7f7dfe93e394))
* apply cyber/tech theme UI based on brand logo ([69bca6e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/69bca6e67c1336672387f372a603f98eb06571ff))
* **deps:** upgrade Next.js 16.1.1, React 19.2.3, migrate to [@serwist](https://github.com/serwist)… ([4ef5f70](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4ef5f704a2b9b66dbe43401e37a67066cab05ed9))
* **deps:** upgrade Next.js 16.1.1, React 19.2.3, migrate to @serwist/next ([9318a78](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9318a7816b5eeff4657d2d846141dc370354b1fe))
* implement project improvements phase 1-3 ([f5f905f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f5f905fa4a8fa7012fb500023bcf7f85e8440f6c))
* migrate Tailwind config from JS to CSS-first approach ([19c6cde](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/19c6cde3c8b684b10ac5ab03f1a846fc5cea7a5b))
* remove Today quick filter button from DateRangePicker ([530410a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/530410a91d7f70754f261aa87ea99e5b6d6d8863))
* remove Today quick filter button from DateRangePicker ([b46e755](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b46e75572a4effa21872aa2d699e871e26563003))
* replace header logo text with custom icon ([078cc97](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/078cc971cf8c72d43bb19c6c54ea78e2263b49a9))
* replace header logo text with custom icon ([5273ba5](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5273ba539851711c0492554880d4c0199e5573f9))
* replace landing page logo text with custom icon ([c5dd50a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c5dd50a6fa3bd0b47c3b051f716a1269eb0999e1))
* replace landing page logo text with custom icon ([bbd21ac](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/bbd21acc2a2b073c3c49ffe5b8e9578bc45eb7cd))
* **search:** filter Articles page source dropdown to show active sou… ([a3a64fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a3a64fa4fdcd0faca43e79fc7fd5c66d6672b30f))
* **search:** filter Articles page source dropdown to show active sources only ([d74111c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d74111c3af44851b3972a57a152804024f36a4f5))
* **security:** implement CSRF protection with Double Submit Cookie p… ([cc15fba](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cc15fba1f870b4c513660e87c20c91de339791fe))
* **security:** implement CSRF protection with Double Submit Cookie pattern ([ef062ea](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ef062ea3f664793c14e8909fa317a1657d1399ff))
* **sources:** ADMIN_USERによるSource削除機能を追加 ([fd7142a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fd7142a108542bc0114de383cddbc5b4a59973ba))
* **sources:** ADMIN_USERによるSource削除機能を追加 ([640cc14](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/640cc14c5d0933d613b111184f21da2afcdb7d55))


### Bug Fixes

* add .npmrc for legacy-peer-deps and format API endpoints ([a990275](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a9902750742881e5e16e63cb3933d654780daedf))
* address CodeRabbit review feedback ([c234895](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c23489540c0e8b7f6d78a8af3e4cc04de7f1ce15))
* address CodeRabbit review feedback ([4ab7f58](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4ab7f5896e98c84ed8accf77fb2ced621bf8cd5a))
* address CodeRabbit review feedback ([5f981b5](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5f981b560c31d89cfad1c48c5ff3f094b2779db4))
* **api:** use /articles/search endpoint for date filtering ([2a14307](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2a1430755fdc9b5b3e15e7a0fa4d9ea5b19f75c7))
* **api:** use /articles/search endpoint for date filtering ([6ef307f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6ef307f8dc8eb385484f42d24d11fb8075a759ed))
* **api:** use real backend API for article search instead of mock ([84f77e8](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/84f77e8e94a28554773da0458b51b11e244ba35e))
* **api:** use real backend API for article search instead of mock ([fc9eacd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fc9eacd8ff8a49c5cd2c9a246cf4065f3e25377a))
* **bench:** resolve CI benchmark job hanging issue ([34cc8fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/34cc8fa43c879414030ae1bb92ecb24df85f5005))
* **bench:** resolve CI benchmark job hanging issue ([984aa2b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/984aa2bc566295803f9f58800722838e98d7120b))
* **ci:** add --legacy-peer-deps for Next.js 16 peer dependency conflicts ([8839082](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/88390827f54f14ad78e986daaffa9706e539b3fd))
* handle 204 No Content responses in API client ([c9182d2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c9182d22f232ba09a5ce7091592bbe5263fd9ec3))
* handle 204 No Content responses in API client ([69ebfba](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/69ebfbad82279613ca15d5b6abf9b5811cc26609))
* improve Add Source form and fix API client tests ([78ff8f2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/78ff8f20a58edc861796f2715acf510702a58927))
* **lint:** add storybook-static to eslintignore ([91da754](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/91da754cad0e49c78c827b8372237f40833204bc))
* **lint:** resolve Prettier and ESLint formatting issues ([43aa94b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/43aa94bf173bc91fde50d8d626b26f84dd5c4c13))
* **pwa:** update icons to use catch-feed-icon.webp design ([f119cce](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f119ccea2a3932077272e5c8e4518bdbe3d5f60d))
* **pwa:** update icons to use catch-feed-icon.webp design ([9d15ec6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9d15ec689b9a6fef72d3523819fa81733c75a379))
* remove extra blank line in terms page to fix prettier error ([dec3686](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/dec3686fa5b4e0225f3599598644958bb0ccff9d))
* remove obsolete tailwind.config.ts mount from compose.yml ([6a33f55](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6a33f55e5d6dc4f2ae85ddbcd010f0cfe05af34e))
* remove obsolete tailwind.config.ts mount from compose.yml ([77c486a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/77c486ae568e93c8b5dc254312bfb9e4757c3a16))
* remove out-of-scope settings changes ([00766e3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/00766e3d51d8f48f06a1309fd3173cd6e22f0655))
* replace radix-ui Select with native select in Pagination ([75c7496](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/75c74965e0066f3b650999b4cff38f4498fab68a))
* replace radix-ui Select with native select in Pagination ([d0b6212](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d0b62120b219e82942e1fdf1c62794cff9a17cf3))
* **sources:** address CodeRabbitAI review comments for delete performance tests ([3e82ee8](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3e82ee8fd36ff8a9b1bdd7f83be715b940008b1c))
* **sources:** fix performance measurement timing in delete E2E test ([ff0ff50](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ff0ff5008b0e5f515a1f62b4d52669ca971bf23d))
* **sources:** resolve TypeScript compilation errors ([d16afdc](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d16afdc8df2d9667a034d52e3a8d58fa1b84caf9))
* **test:** add explicit toBeDefined() checks per CodeRabbit review ([c110a99](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c110a99dd3189208b35ef85a04f09645b56ba062))
* **test:** add non-null assertions for array access in article tests ([2441580](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2441580f8656fc68deac90d4ca962f05539244b8))
* **test:** resolve CI test and type check failures ([11a0d5e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/11a0d5eae1cb0c8ed23144160df30497a853cb2e))
* **tests:** resolve lint and TypeScript errors in CSRF test files ([f5c3d0a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f5c3d0ada46344e0129413a85c77e320c9c5585c))
* **tests:** resolve TypeScript errors in useUpdateSource tests ([84652ef](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/84652ef330315a7dc54ac727ec4f7ff9ba1afd62))
* **test:** wrap window.dispatchEvent in act() for PWAInstallPrompt tests ([98f83a0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/98f83a09c2fe656d35b245706a662d7896a24cbf))
* **test:** wrap window.dispatchEvent in act() for PWAInstallPrompt tests ([d84f327](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d84f327188d68848dcb99d60daad558398a869ea))
* update og:url to pulse.catchup-feed.com ([b0319d0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b0319d0464135af6af6499ae5d5a3fed01cb2b4c))
* update og:url to pulse.catchup-feed.com ([ecfe31c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ecfe31c3b95b3f054c1adbf951cc60d7d4d3dcf1))
* **vercel:** use webpack build for Serwist compatibility ([c2827ec](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c2827ec2b9f73cb39b10e7ea71e63c8f5666df18))


### Code Refactoring

* remove duplicate feed URL link test ([f2f301f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f2f301f06e03c82d6d813adcdd1bce1a6afc1d50))


### Documentation

* add requirements document and README ([0f5a094](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/0f5a0943806c41b82ccdaf927fcf8fef0132ccdb))
* **changelog:** fix merge conflict resolution errors ([0c3789b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/0c3789b43bf0d0c1b0659a6d7aa135eeadd0e5ca))
* improve project presentation for portfolio ([850f672](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/850f6727ac58444ed2c1b3cc50b781615a3eb68a))
* improve project presentation for portfolio ([c3988e1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c3988e18a193a6564c1c140e9310e7fb90a51260))
* README.mdを日本語化し、プロジェクト名をcatchup-feed-frontendに統一 ([79eb94c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/79eb94cbaef1b2c974c8d2c48150f05f441ef729))
* README.mdを日本語化し、プロジェクト名をcatchup-feed-frontendに統一 ([298ead1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/298ead1191c5c97a072cc1e1376661398bab54c0))


### Miscellaneous

* improve project security, testing, and configuration ([e160c16](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e160c161243d969bb5b7e3011fa6aa170e19a36f))
* improve project security, testing, and configuration ([7b3361e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7b3361e2a7456b3a2e67f8d5567c07bfd2aa44fd))
* **main:** release 0.2.0 ([1ae4267](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1ae4267db5366b7249635afd298e0f9b5d5a9f2f))
* **main:** release 0.2.0 ([cc73243](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cc73243156d2cc2832b6cf690758e9bcf12554d7))
* **main:** release 0.3.0 ([c4659b1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c4659b10400ac7021d256f960197743ca750b558))
* **main:** release 0.3.0 ([7409f45](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7409f455d3c027cfc8c83b0d2472de0bff3ce7c4))
* **main:** release 0.4.0 ([46256ef](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/46256efadcb23cf93ed941f2e7661813abf1ab56))
* **main:** release 0.4.0 ([fdf5a81](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fdf5a8196aa598ca0c18ea6e898693eff4fb945d))
* **main:** release 0.5.0 ([eb4de95](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/eb4de9597da072f83a1c3f0dbf561f99a98734ed))
* **main:** release 0.5.0 ([1741082](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1741082ee279f8fffbf8d2620d74edffc6d5a9ae))
* **main:** release 0.6.0 ([1ef4701](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1ef4701265d163410ce9dbea6a23f4197bee5990))
* **main:** release 0.6.0 ([8df1bb0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/8df1bb0fe07422340a5d69ceec0dbbc37cf9abc8))
* **main:** release 0.6.1 ([f05886b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f05886bd631daaa68c0a06ebec24e0b1693bb910))
* **main:** release 0.6.1 ([6cf1ebd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6cf1ebdbd8b84348a301e9602862653fc3e7f107))
* **main:** release 0.7.0 ([1b80b0f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1b80b0f76b052468fe9609b299cb0fc045a5d35c))
* **main:** release 0.7.0 ([00e3cfe](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/00e3cfe4fe7264b60773486acb630aca24605f09))
* **main:** release 0.8.0 ([308e5ef](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/308e5ef558ed9127e19c8c9da0aa65ee1cb81243))
* **main:** release 0.8.0 ([b7d869a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b7d869adc3ce221b002d6460a2b0b60b8df23bc5))
* **main:** release 0.9.0 ([7fe6a0e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7fe6a0ed756d83c3937bf0b83ccd38be3d699d05))
* **main:** release 0.9.0 ([755d123](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/755d12356e46ff6ec0ea819ecb2e69fc53dc9279))
* **main:** release 1.0.1 ([00e3f1d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/00e3f1d66dbe51516342fcc3f36e4a152fd9614a))
* **main:** release 1.0.1 ([290f171](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/290f171f69ded98ccbba41b276aa0aab802dc8ba))
* **main:** release 1.0.2 ([debe4bd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/debe4bd1aebb9bf0eb68be58664a29843646c143))
* **main:** release 1.0.2 ([a238ee0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a238ee095d7905302a6d32ecad91c62f00687bc7))
* **main:** release 1.0.3 ([a672448](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a67244880f70d2ca5f12a401080323fd3adaf7d3))
* **main:** release 1.0.3 ([10c9912](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/10c991221c9a7f33ff2514d5dd6dc05f6db0fa24))
* **main:** release 1.1.0 ([585b683](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/585b6834729b9c6321154f768ad1b5cde642e80c))
* **main:** release 1.1.0 ([fbbae4d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fbbae4d6d394c18757b8f2ef91d845b9b4c2cd67))
* **main:** release 1.2.0 ([36f2485](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/36f2485e85285dc405ea9d3546ee55ebbc44a451))
* **main:** release 1.2.0 ([3868d8d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3868d8d579465b4b65ce0dd36d38f8b58509992b))
* **main:** release catchup-feed-web 1.3.0 ([6dbe1d1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6dbe1d15ae7ad31ebeec31ac793239bcd3df1f33))
* **main:** release catchup-feed-web 1.3.0 ([b03543d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b03543d51d7428ce1272cb195051b965dac8c929))
* **main:** release catchup-feed-web 1.4.0 ([eef0cb7](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/eef0cb7a1e33649f22e6288725ac036ee33ed5c5))
* **main:** release catchup-feed-web 1.4.0 ([4451372](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/44513729041ef69bbefa9c060be5c36181131761))
* **main:** release catchup-feed-web 1.5.0 ([f1825c1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f1825c13beea85517a6922740959b9050edfe609))
* **main:** release catchup-feed-web 1.5.0 ([f194904](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f1949047fa26706968151af6b4c356eadce4322e))
* **main:** release catchup-feed-web 1.5.1 ([815ce65](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/815ce6506b9c5efc260fc780007c0bd4cc554c61))
* **main:** release catchup-feed-web 1.5.1 ([da1b5fb](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/da1b5fb1d62399506cb1e4d0e70d0b51d4818d50))
* **main:** release catchup-feed-web 1.6.0 ([1b4f874](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1b4f874125cc3ce31b96fbacbe6b1fa20a1d1501))
* **main:** release catchup-feed-web 1.6.0 ([3eeabd6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3eeabd669d35b97c20cce621f3efde56adfcf0bb))
* **main:** release catchup-feed-web 1.6.1 ([f6d2b95](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f6d2b95dd82828e8389b6750d38cb82b23fc97be))
* **main:** release catchup-feed-web 1.6.1 ([aa924f2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/aa924f23f18cd1fc8789b78842547216f0298ea3))

## [1.6.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.6.0...catchup-feed-frontend-v1.6.1) (2026-01-15)

### Bug Fixes

* **bench:** resolve CI benchmark job hanging issue ([34cc8fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/34cc8fa43c879414030ae1bb92ecb24df85f5005))
* **bench:** resolve CI benchmark job hanging issue ([984aa2b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/984aa2bc566295803f9f58800722838e98d7120b))
* **pwa:** update icons to use catch-feed-icon.webp design ([f119cce](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f119ccea2a3932077272e5c8e4518bdbe3d5f60d))
* **pwa:** update icons to use catch-feed-icon.webp design ([9d15ec6](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9d15ec689b9a6fef72d3523819fa81733c75a379))

## [1.6.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.5.1...catchup-feed-frontend-v1.6.0) (2026-01-10)

### Features

* **deps:** upgrade Next.js 16.1.1, React 19.2.3, migrate to [@serwist](https://github.com/serwist)… ([4ef5f70](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4ef5f704a2b9b66dbe43401e37a67066cab05ed9))
* **deps:** upgrade Next.js 16.1.1, React 19.2.3, migrate to @serwist/next ([9318a78](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9318a7816b5eeff4657d2d846141dc370354b1fe))


### Bug Fixes

* add .npmrc for legacy-peer-deps and format API endpoints ([a990275](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a9902750742881e5e16e63cb3933d654780daedf))
* address CodeRabbit review feedback ([c234895](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c23489540c0e8b7f6d78a8af3e4cc04de7f1ce15))
* **ci:** add --legacy-peer-deps for Next.js 16 peer dependency conflicts ([8839082](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/88390827f54f14ad78e986daaffa9706e539b3fd))
* **vercel:** use webpack build for Serwist compatibility ([c2827ec](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c2827ec2b9f73cb39b10e7ea71e63c8f5666df18))

## [1.5.1](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.5.0...catchup-feed-frontend-v1.5.1) (2026-01-10)


### Bug Fixes

* **test:** wrap window.dispatchEvent in act() for PWAInstallPrompt tests ([98f83a0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/98f83a09c2fe656d35b245706a662d7896a24cbf))
* **test:** wrap window.dispatchEvent in act() for PWAInstallPrompt tests ([d84f327](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d84f327188d68848dcb99d60daad558398a869ea))

## [1.5.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.4.0...catchup-feed-frontend-v1.5.0) (2026-01-10)


### Features

* **sources:** ADMIN_USERによるSource削除機能を追加 ([fd7142a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fd7142a108542bc0114de383cddbc5b4a59973ba))


### Bug Fixes

* **sources:** address CodeRabbitAI review comments for delete performance tests ([3e82ee8](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3e82ee8fd36ff8a9b1bdd7f83be715b940008b1c))
* **sources:** fix performance measurement timing in delete E2E test ([ff0ff50](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ff0ff5008b0e5f515a1f62b4d52669ca971bf23d))
* **sources:** resolve TypeScript compilation errors ([d16afdc](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d16afdc8df2d9667a034d52e3a8d58fa1b84caf9))

## [1.4.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.3.0...catchup-feed-frontend-v1.4.0) (2026-01-09)


### Features

* **search:** filter Articles page source dropdown to show active sou… ([a3a64fa](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a3a64fa4fdcd0faca43e79fc7fd5c66d6672b30f))
* **search:** filter Articles page source dropdown to show active sources only ([d74111c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d74111c3af44851b3972a57a152804024f36a4f5))

## [1.3.0](https://github.com/Tsuchiya2/catchup-feed-frontend/compare/catchup-feed-frontend-v1.2.0...catchup-feed-frontend-v1.3.0) (2026-01-05)


### Features

* add active/inactive toggle for sources (admin only) ([08ec16b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/08ec16ba4b4c02ca9c660ca16ce7733add461961))
* add active/inactive toggle for sources (admin only) ([e41d98a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e41d98a28efd955ce30c9cd3ac2cc43ec120a6bd))
* add GitHub Actions CI and fix various issues ([80db2f0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/80db2f0ffb7efbdb5a231633696ab3902960c808))
* add GitHub Actions CI and fix various issues ([25404e0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/25404e04959974568db491aadf5249ca6cbe7683))
* add mock API endpoint for article search ([71b55cf](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/71b55cffcc08e1213e7ac2d80d63e841bc4ba098))
* add PWA support, token refresh, and observability infrastructure ([6323098](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6323098695213af54295400f88966728143c889c))
* add source creation dialog for admin users ([e39c22b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e39c22b85581f49d2c5e118106d7d9de509d2ef2))
* add source creation dialog for admin users ([9fe1737](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9fe173759ec9c414b13df88ec2521715dfee6afb))
* add source_name field support for article API response ([#1](https://github.com/Tsuchiya2/catchup-feed-frontend/issues/1)) ([62766d3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/62766d3811abcafa6421beae673fd175224dc5cb))
* add source_name field support for article API response ([#1](https://github.com/Tsuchiya2/catchup-feed-frontend/issues/1)) ([382a3ac](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/382a3ac3fbd6e1a30cf40d18a6315ae7bbfc6503))
* ADMIN_USERによるSource編集機能を追加 ([9b83226](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/9b83226da7298d54dd5c22449f8caef6ce141382))
* ADMIN_USERによるSource編集機能を追加 ([e7a9a5d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e7a9a5df1f20b3449c3f262c9af8f0e9f8f4d508))
* apply cyber/tech theme UI based on brand logo ([ff5c203](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ff5c20343bd4a55aa3315dd2af6e7f7dfe93e394))
* apply cyber/tech theme UI based on brand logo ([69bca6e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/69bca6e67c1336672387f372a603f98eb06571ff))
* implement project improvements phase 1-3 ([f5f905f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f5f905fa4a8fa7012fb500023bcf7f85e8440f6c))
* migrate Tailwind config from JS to CSS-first approach ([19c6cde](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/19c6cde3c8b684b10ac5ab03f1a846fc5cea7a5b))
* remove Today quick filter button from DateRangePicker ([530410a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/530410a91d7f70754f261aa87ea99e5b6d6d8863))
* remove Today quick filter button from DateRangePicker ([b46e755](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b46e75572a4effa21872aa2d699e871e26563003))
* replace header logo text with custom icon ([078cc97](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/078cc971cf8c72d43bb19c6c54ea78e2263b49a9))
* replace header logo text with custom icon ([5273ba5](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5273ba539851711c0492554880d4c0199e5573f9))
* replace landing page logo text with custom icon ([c5dd50a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c5dd50a6fa3bd0b47c3b051f716a1269eb0999e1))
* replace landing page logo text with custom icon ([bbd21ac](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/bbd21acc2a2b073c3c49ffe5b8e9578bc45eb7cd))
* **security:** implement CSRF protection with Double Submit Cookie p… ([cc15fba](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cc15fba1f870b4c513660e87c20c91de339791fe))
* **security:** implement CSRF protection with Double Submit Cookie pattern ([ef062ea](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ef062ea3f664793c14e8909fa317a1657d1399ff))


### Bug Fixes

* address CodeRabbit review feedback ([4ab7f58](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/4ab7f5896e98c84ed8accf77fb2ced621bf8cd5a))
* address CodeRabbit review feedback ([5f981b5](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/5f981b560c31d89cfad1c48c5ff3f094b2779db4))
* **api:** use /articles/search endpoint for date filtering ([2a14307](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2a1430755fdc9b5b3e15e7a0fa4d9ea5b19f75c7))
* **api:** use /articles/search endpoint for date filtering ([6ef307f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6ef307f8dc8eb385484f42d24d11fb8075a759ed))
* **api:** use real backend API for article search instead of mock ([84f77e8](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/84f77e8e94a28554773da0458b51b11e244ba35e))
* **api:** use real backend API for article search instead of mock ([fc9eacd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fc9eacd8ff8a49c5cd2c9a246cf4065f3e25377a))
* handle 204 No Content responses in API client ([c9182d2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c9182d22f232ba09a5ce7091592bbe5263fd9ec3))
* handle 204 No Content responses in API client ([69ebfba](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/69ebfbad82279613ca15d5b6abf9b5811cc26609))
* improve Add Source form and fix API client tests ([78ff8f2](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/78ff8f20a58edc861796f2715acf510702a58927))
* **lint:** add storybook-static to eslintignore ([91da754](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/91da754cad0e49c78c827b8372237f40833204bc))
* **lint:** resolve Prettier and ESLint formatting issues ([43aa94b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/43aa94bf173bc91fde50d8d626b26f84dd5c4c13))
* remove extra blank line in terms page to fix prettier error ([dec3686](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/dec3686fa5b4e0225f3599598644958bb0ccff9d))
* remove obsolete tailwind.config.ts mount from compose.yml ([6a33f55](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6a33f55e5d6dc4f2ae85ddbcd010f0cfe05af34e))
* remove obsolete tailwind.config.ts mount from compose.yml ([77c486a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/77c486ae568e93c8b5dc254312bfb9e4757c3a16))
* remove out-of-scope settings changes ([00766e3](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/00766e3d51d8f48f06a1309fd3173cd6e22f0655))
* replace radix-ui Select with native select in Pagination ([75c7496](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/75c74965e0066f3b650999b4cff38f4498fab68a))
* replace radix-ui Select with native select in Pagination ([d0b6212](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/d0b62120b219e82942e1fdf1c62794cff9a17cf3))
* **test:** add explicit toBeDefined() checks per CodeRabbit review ([c110a99](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c110a99dd3189208b35ef85a04f09645b56ba062))
* **test:** add non-null assertions for array access in article tests ([2441580](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/2441580f8656fc68deac90d4ca962f05539244b8))
* **test:** resolve CI test and type check failures ([11a0d5e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/11a0d5eae1cb0c8ed23144160df30497a853cb2e))
* **tests:** resolve lint and TypeScript errors in CSRF test files ([f5c3d0a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f5c3d0ada46344e0129413a85c77e320c9c5585c))
* **tests:** resolve TypeScript errors in useUpdateSource tests ([84652ef](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/84652ef330315a7dc54ac727ec4f7ff9ba1afd62))
* update og:url to pulse.catchup-feed.com ([b0319d0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b0319d0464135af6af6499ae5d5a3fed01cb2b4c))
* update og:url to pulse.catchup-feed.com ([ecfe31c](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/ecfe31c3b95b3f054c1adbf951cc60d7d4d3dcf1))


### Code Refactoring

* remove duplicate feed URL link test ([f2f301f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f2f301f06e03c82d6d813adcdd1bce1a6afc1d50))


### Documentation

* add requirements document and README ([0f5a094](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/0f5a0943806c41b82ccdaf927fcf8fef0132ccdb))
* improve project presentation for portfolio ([850f672](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/850f6727ac58444ed2c1b3cc50b781615a3eb68a))
* improve project presentation for portfolio ([c3988e1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c3988e18a193a6564c1c140e9310e7fb90a51260))


### Miscellaneous

* improve project security, testing, and configuration ([e160c16](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/e160c161243d969bb5b7e3011fa6aa170e19a36f))
* improve project security, testing, and configuration ([7b3361e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7b3361e2a7456b3a2e67f8d5567c07bfd2aa44fd))
* **main:** release 0.2.0 ([1ae4267](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1ae4267db5366b7249635afd298e0f9b5d5a9f2f))
* **main:** release 0.2.0 ([cc73243](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/cc73243156d2cc2832b6cf690758e9bcf12554d7))
* **main:** release 0.3.0 ([c4659b1](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/c4659b10400ac7021d256f960197743ca750b558))
* **main:** release 0.3.0 ([7409f45](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7409f455d3c027cfc8c83b0d2472de0bff3ce7c4))
* **main:** release 0.4.0 ([46256ef](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/46256efadcb23cf93ed941f2e7661813abf1ab56))
* **main:** release 0.4.0 ([fdf5a81](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fdf5a8196aa598ca0c18ea6e898693eff4fb945d))
* **main:** release 0.5.0 ([eb4de95](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/eb4de9597da072f83a1c3f0dbf561f99a98734ed))
* **main:** release 0.5.0 ([1741082](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1741082ee279f8fffbf8d2620d74edffc6d5a9ae))
* **main:** release 0.6.0 ([1ef4701](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1ef4701265d163410ce9dbea6a23f4197bee5990))
* **main:** release 0.6.0 ([8df1bb0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/8df1bb0fe07422340a5d69ceec0dbbc37cf9abc8))
* **main:** release 0.6.1 ([f05886b](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/f05886bd631daaa68c0a06ebec24e0b1693bb910))
* **main:** release 0.6.1 ([6cf1ebd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/6cf1ebdbd8b84348a301e9602862653fc3e7f107))
* **main:** release 0.7.0 ([1b80b0f](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/1b80b0f76b052468fe9609b299cb0fc045a5d35c))
* **main:** release 0.7.0 ([00e3cfe](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/00e3cfe4fe7264b60773486acb630aca24605f09))
* **main:** release 0.8.0 ([308e5ef](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/308e5ef558ed9127e19c8c9da0aa65ee1cb81243))
* **main:** release 0.8.0 ([b7d869a](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/b7d869adc3ce221b002d6460a2b0b60b8df23bc5))
* **main:** release 0.9.0 ([7fe6a0e](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/7fe6a0ed756d83c3937bf0b83ccd38be3d699d05))
* **main:** release 0.9.0 ([755d123](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/755d12356e46ff6ec0ea819ecb2e69fc53dc9279))
* **main:** release 1.0.1 ([00e3f1d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/00e3f1d66dbe51516342fcc3f36e4a152fd9614a))
* **main:** release 1.0.1 ([290f171](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/290f171f69ded98ccbba41b276aa0aab802dc8ba))
* **main:** release 1.0.2 ([debe4bd](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/debe4bd1aebb9bf0eb68be58664a29843646c143))
* **main:** release 1.0.2 ([a238ee0](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a238ee095d7905302a6d32ecad91c62f00687bc7))
* **main:** release 1.0.3 ([a672448](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/a67244880f70d2ca5f12a401080323fd3adaf7d3))
* **main:** release 1.0.3 ([10c9912](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/10c991221c9a7f33ff2514d5dd6dc05f6db0fa24))
* **main:** release 1.1.0 ([585b683](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/585b6834729b9c6321154f768ad1b5cde642e80c))
* **main:** release 1.1.0 ([fbbae4d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/fbbae4d6d394c18757b8f2ef91d845b9b4c2cd67))
* **main:** release 1.2.0 ([36f2485](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/36f2485e85285dc405ea9d3546ee55ebbc44a451))
* **main:** release 1.2.0 ([3868d8d](https://github.com/Tsuchiya2/catchup-feed-frontend/commit/3868d8d579465b4b65ce0dd36d38f8b58509992b))

## [1.2.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v1.1.0...v1.2.0) (2025-12-23)


### Features

* **security:** implement CSRF protection with Double Submit Cookie p… ([cc15fba](https://github.com/Tsuchiya2/catchup-feed-front/commit/cc15fba1f870b4c513660e87c20c91de339791fe))
* **security:** implement CSRF protection with Double Submit Cookie pattern ([ef062ea](https://github.com/Tsuchiya2/catchup-feed-front/commit/ef062ea3f664793c14e8909fa317a1657d1399ff))


### Bug Fixes

* address CodeRabbit review feedback ([4ab7f58](https://github.com/Tsuchiya2/catchup-feed-front/commit/4ab7f5896e98c84ed8accf77fb2ced621bf8cd5a))
* **tests:** resolve lint and TypeScript errors in CSRF test files ([f5c3d0a](https://github.com/Tsuchiya2/catchup-feed-front/commit/f5c3d0ada46344e0129413a85c77e320c9c5585c))

## [1.1.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v1.0.3...v1.1.0) (2025-12-22)


### Features

* add PWA support, token refresh, and observability infrastructure ([6323098](https://github.com/Tsuchiya2/catchup-feed-front/commit/6323098695213af54295400f88966728143c889c))


### Bug Fixes

* address CodeRabbit review feedback ([5f981b5](https://github.com/Tsuchiya2/catchup-feed-front/commit/5f981b560c31d89cfad1c48c5ff3f094b2779db4))
* **lint:** add storybook-static to eslintignore ([91da754](https://github.com/Tsuchiya2/catchup-feed-front/commit/91da754cad0e49c78c827b8372237f40833204bc))
* **lint:** resolve Prettier and ESLint formatting issues ([43aa94b](https://github.com/Tsuchiya2/catchup-feed-front/commit/43aa94bf173bc91fde50d8d626b26f84dd5c4c13))
* **test:** resolve CI test and type check failures ([11a0d5e](https://github.com/Tsuchiya2/catchup-feed-front/commit/11a0d5eae1cb0c8ed23144160df30497a853cb2e))

## [1.0.3](https://github.com/Tsuchiya2/catchup-feed-front/compare/v1.0.2...v1.0.3) (2025-12-16)


### Bug Fixes

* **api:** use /articles/search endpoint for date filtering ([2a14307](https://github.com/Tsuchiya2/catchup-feed-front/commit/2a1430755fdc9b5b3e15e7a0fa4d9ea5b19f75c7))
* **api:** use /articles/search endpoint for date filtering ([6ef307f](https://github.com/Tsuchiya2/catchup-feed-front/commit/6ef307f8dc8eb385484f42d24d11fb8075a759ed))
* remove out-of-scope settings changes ([00766e3](https://github.com/Tsuchiya2/catchup-feed-front/commit/00766e3d51d8f48f06a1309fd3173cd6e22f0655))

## [1.0.2](https://github.com/Tsuchiya2/catchup-feed-front/compare/v1.0.1...v1.0.2) (2025-12-16)


### Bug Fixes

* **api:** use real backend API for article search instead of mock ([84f77e8](https://github.com/Tsuchiya2/catchup-feed-front/commit/84f77e8e94a28554773da0458b51b11e244ba35e))
* **api:** use real backend API for article search instead of mock ([fc9eacd](https://github.com/Tsuchiya2/catchup-feed-front/commit/fc9eacd8ff8a49c5cd2c9a246cf4065f3e25377a))
* **test:** add explicit toBeDefined() checks per CodeRabbit review ([c110a99](https://github.com/Tsuchiya2/catchup-feed-front/commit/c110a99dd3189208b35ef85a04f09645b56ba062))
* **test:** add non-null assertions for array access in article tests ([2441580](https://github.com/Tsuchiya2/catchup-feed-front/commit/2441580f8656fc68deac90d4ca962f05539244b8))

## [1.0.1](https://github.com/Tsuchiya2/catchup-feed-front/compare/v1.0.0...v1.0.1) (2025-12-16)


### Bug Fixes

* update og:url to pulse.catchup-feed.com ([b0319d0](https://github.com/Tsuchiya2/catchup-feed-front/commit/b0319d0464135af6af6499ae5d5a3fed01cb2b4c))
* update og:url to pulse.catchup-feed.com ([ecfe31c](https://github.com/Tsuchiya2/catchup-feed-front/commit/ecfe31c3b95b3f054c1adbf951cc60d7d4d3dcf1))

## [0.9.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.8.0...v0.9.0) (2025-12-14)


### Features

* add source creation dialog for admin users ([e39c22b](https://github.com/Tsuchiya2/catchup-feed-front/commit/e39c22b85581f49d2c5e118106d7d9de509d2ef2))
* add source creation dialog for admin users ([9fe1737](https://github.com/Tsuchiya2/catchup-feed-front/commit/9fe173759ec9c414b13df88ec2521715dfee6afb))


### Bug Fixes

* improve Add Source form and fix API client tests ([78ff8f2](https://github.com/Tsuchiya2/catchup-feed-front/commit/78ff8f20a58edc861796f2715acf510702a58927))

## [0.8.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.7.0...v0.8.0) (2025-12-12)


### Features

* remove Today quick filter button from DateRangePicker ([530410a](https://github.com/Tsuchiya2/catchup-feed-front/commit/530410a91d7f70754f261aa87ea99e5b6d6d8863))
* remove Today quick filter button from DateRangePicker ([b46e755](https://github.com/Tsuchiya2/catchup-feed-front/commit/b46e75572a4effa21872aa2d699e871e26563003))

## [0.7.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.6.1...v0.7.0) (2025-12-12)


### Features

* add mock API endpoint for article search ([71b55cf](https://github.com/Tsuchiya2/catchup-feed-front/commit/71b55cffcc08e1213e7ac2d80d63e841bc4ba098))

## [0.6.1](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.6.0...v0.6.1) (2025-12-11)


### Bug Fixes

* remove extra blank line in terms page to fix prettier error ([dec3686](https://github.com/Tsuchiya2/catchup-feed-front/commit/dec3686fa5b4e0225f3599598644958bb0ccff9d))
* remove obsolete tailwind.config.ts mount from compose.yml ([6a33f55](https://github.com/Tsuchiya2/catchup-feed-front/commit/6a33f55e5d6dc4f2ae85ddbcd010f0cfe05af34e))
* remove obsolete tailwind.config.ts mount from compose.yml ([77c486a](https://github.com/Tsuchiya2/catchup-feed-front/commit/77c486ae568e93c8b5dc254312bfb9e4757c3a16))

## [0.6.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.5.0...v0.6.0) (2025-12-08)


### Features

* add GitHub Actions CI and fix various issues ([80db2f0](https://github.com/Tsuchiya2/catchup-feed-front/commit/80db2f0ffb7efbdb5a231633696ab3902960c808))
* add GitHub Actions CI and fix various issues ([25404e0](https://github.com/Tsuchiya2/catchup-feed-front/commit/25404e04959974568db491aadf5249ca6cbe7683))

## [0.5.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.4.0...v0.5.0) (2025-12-08)


### Features

* apply cyber/tech theme UI based on brand logo ([ff5c203](https://github.com/Tsuchiya2/catchup-feed-front/commit/ff5c20343bd4a55aa3315dd2af6e7f7dfe93e394))

## [0.4.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.3.0...v0.4.0) (2025-12-07)


### Features

* replace landing page logo text with custom icon ([c5dd50a](https://github.com/Tsuchiya2/catchup-feed-front/commit/c5dd50a6fa3bd0b47c3b051f716a1269eb0999e1))

## [0.3.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.2.0...v0.3.0) (2025-12-07)


### Features

* replace header logo text with custom icon ([078cc97](https://github.com/Tsuchiya2/catchup-feed-front/commit/078cc971cf8c72d43bb19c6c54ea78e2263b49a9))
* replace header logo text with custom icon ([5273ba5](https://github.com/Tsuchiya2/catchup-feed-front/commit/5273ba539851711c0492554880d4c0199e5573f9))

## [0.2.0](https://github.com/Tsuchiya2/catchup-feed-front/compare/v0.1.0...v0.2.0) (2025-12-07)


### Features

* add active/inactive toggle for sources (admin only) ([08ec16b](https://github.com/Tsuchiya2/catchup-feed-front/commit/08ec16ba4b4c02ca9c660ca16ce7733add461961))
* add active/inactive toggle for sources (admin only) ([e41d98a](https://github.com/Tsuchiya2/catchup-feed-front/commit/e41d98a28efd955ce30c9cd3ac2cc43ec120a6bd))
* add source_name field support for article API response ([#1](https://github.com/Tsuchiya2/catchup-feed-front/issues/1)) ([62766d3](https://github.com/Tsuchiya2/catchup-feed-front/commit/62766d3811abcafa6421beae673fd175224dc5cb))


### Bug Fixes

* handle 204 No Content responses in API client ([c9182d2](https://github.com/Tsuchiya2/catchup-feed-front/commit/c9182d22f232ba09a5ce7091592bbe5263fd9ec3))
* handle 204 No Content responses in API client ([69ebfba](https://github.com/Tsuchiya2/catchup-feed-front/commit/69ebfbad82279613ca15d5b6abf9b5811cc26609))
* replace radix-ui Select with native select in Pagination ([75c7496](https://github.com/Tsuchiya2/catchup-feed-front/commit/75c74965e0066f3b650999b4cff38f4498fab68a))
* replace radix-ui Select with native select in Pagination ([d0b6212](https://github.com/Tsuchiya2/catchup-feed-front/commit/d0b62120b219e82942e1fdf1c62794cff9a17cf3))

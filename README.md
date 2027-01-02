# Hidapia アプリ図鑑（こだわりアプリ図鑑）

日本語UI対応のアプリ・Webサービスをジャンル別に比較できるシリーズ型ポータルサイト（`https://zukan.hidapia.com`）。  
第1弾として「**日記アプリコンシェルジュ（`/diary`）**」をv1.0公開し、将来の「学習・暗記アプリ図鑑（`/study`）」「紙日記（`形式=paper`）」「Cloudflare D1投票・ランキング」「Google AdSense」へ拡張しやすい構造にしています。

## ルーティング構成

- `/` — 図鑑ポータル総合トップ（`/diary` メインカード・人気フィルターショートカット・今後の追加予定）
- `/diary` — 日記アプリコンシェルジュ（注目ピックアップ・30秒タイプ診断・開発元地域を含む10軸フィルター・おみくじ並び替え・最大3件比較）
- `/diary/methods` — 汎用ツールで続ける日記実例（Notion・Obsidian・Appleメモ・Googleスプレッドシート等の運用実例リンク・ガイドカード・スタイル絞り込み）
- `/diary/:id` — 個別アプリ詳細ページ（全スペック・外部リンク・App Store QR・公式埋め込み・運営者実機レビュー・みんなのレビュー記事リンク）
- `/articles` / `/articles/:slug` — 比較・選び方コラム
- `/about` — サイトの目的・掲載基準（日本語UI対応のみ、`/diary` では汎用ノート・手書きPDF手帳を除外し、別コーナー `/diary/methods` で汎用ツール実例を紹介）・運営者情報・中立性方針
- `/privacy` — GA4・将来のAdSense広告Cookie対応プライバシーポリシー

## コマンド

```bash
npm install
npm run build:data                    # publishedのみ -> src/data/diary/*.json + public/sitemap.xml
INCLUDE_DRAFT=true npm run build:data # draftも含めてプレビュー変換
npm run build:sitemap                 # public/sitemap.xml のみ再生成したい場合
npm run fetch:icons                   # App Store URLからアイコンURLを media.json へ一括取得
npm run build                         # build:data + tsc --noEmit + vite build
INCLUDE_DRAFT=true npm run build      # draft含むプレビュービルド
npm run dev                           # 開発サーバー起動
npm run preview                       # ビルド成果物のプレビュー
```

## Googleスプレッドシートからのデータ更新手順（ジャンル別）

1. スプレッドシートのCSVを `data/diary/master.csv`（24列・日本語ヘッダー厳守、`開発元地域`・`料金詳細` 含む）へ上書きします。
2. 任意のレビュー記事リンクを `data/diary/reviews.csv`（6列：`アプリID,記事タイトル,媒体名,URL,ひとこと,有料記事`）へ上書きします（空ファイルまたはヘッダーのみでもエラーになりません）。
3. 汎用ツール実例リンクを `data/diary/tool_examples.csv`（10列：`ID,ステータス,ツール名,運用スタイル,記事タイトル,媒体名,URL,ひとこと紹介,有料記事,更新日`）へ上書きします。`src/data/diary/tool-examples.json` へ変換され、空ファイルやファイル未配置でもエラーになりません（`master.csv` と同様に通常ビルドは `published` のみ、`INCLUDE_DRAFT=true` 時は `draft` も出力）。
4. **実機レビュー（1アプリ＝1フォルダ運用・推奨）**：`data/diary/reviews/{アプリID}/`（プロジェクト直下の `reviews/{アプリID}/` も自動走査）に `review.json` と画像ファイル（`1.png`, `2.webp`, `2.jpg` 等）を置きます。ビルド時に画像が `public/reviews/{アプリID}/` へ自動コピーされ、パス `/reviews/{アプリID}/{file}` に解決してマージされます（`media.json` より優先。フォルダ未作成・空でもエラーになりません）。
5. 運営者の実機レビュー本文・良かった点/注意点・将来の許可付きスクショ（`src`, `caption`, `credit`）は従来の `data/diary/editorial-reviews.json` からも読み込み可能です（同一IDはフォルダ側の `review.json` が優先）。
6. 公式アイコン・Apple公式埋め込みURL・公式バッジ画像・QR画像・実機スクショは `data/diary/media.json` に追記します（CSV列ズレ防止のため別ファイル管理。空 `{}` や未定義IDがあってもエラーになりません）。
7. `npm run build` を実行するとバリデーション・重複ID統合・タグ混在補正・日付正規化（`MM/DD/YYYY` -> `YYYY-MM-DD`）・`appStoreId` 抽出・`media.json` マージ・実機レビューフォルダ走査／画像コピー・`tool-examples.json` 変換・`public/sitemap.xml` 更新まで一括実行されます。`draft` 行も確認したい場合は `INCLUDE_DRAFT=true` を付けてください。

## 公式メディア・App Store マーケティングツールの貼り付け手順

1. App Store マーケティングツール（Apple Services Marketing Tools）で対象アプリを検索します。
2. 埋め込みプレビューを使う場合は、生成された `<iframe>` コードの **`src="https://..."` のURL部分のみ** をコピーし、`data/diary/media.json` の `appleEmbedUrl` へ貼り付けます（生のHTMLは貼りません）。
3. 新しい公式ホスト名が出た場合は、`src/config/embed.ts` の `ALLOWED_EMBED_HOSTS` 配列へホスト名（例：`embed.apps.apple.com`）を追加します。
4. 公式バッジ画像・QR画像を使う場合は、ダウンロードした画像を `public/badges/` 等へ配置し、`appleBadgeImgUrl` / `qrImageUrl`（例：`"/badges/app-store-ja.svg"`）へ指定します（未指定時はテキストボタン＆URL自動生成QR SVGを表示）。
5. 公式アイコンURLがある場合は `iconUrl` に設定すると、一覧カードがスッキリした「角丸アイコン＋アプリ名」ヘッダーに切り替わります（未設定時はミニUIモックまたは `hideFallbackMock: true` でモノグラム表示）。
6. 変更後は `INCLUDE_DRAFT=true npm run build`（または `npm run build`）で反映されます。

## 公開前の差し替え箇所

- **GoogleフォームURL**：`src/config/site.ts` の `SITE_CONFIG.forms`（ヘッダー「掲載・修正依頼」メニュー・フッター・`/about`・`/privacy` に一括反映）
- **GA4測定ID / 将来のAdSense ID**：`.env` に `VITE_GA_ID` / `VITE_ADSENSE_CLIENT` を設定（`.env.example` 参照）
- **Cloudflare Workers Static Assets**：`wrangler.jsonc` の `not_found_handling: "single-page-application"` でSPAフォールバックに対応済み（将来D1接続用のコメントひな形付き）
- **Cloudflare Pages**：`404.html` を置かない構成のため、`_redirects` 不要で自動的にSPAフォールバックが機能します（`/* /index.html 200` は Cloudflare の検証で無限ループエラー `[code: 100324]` になるため配置しません）

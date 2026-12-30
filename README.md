# Hidapia アプリ図鑑（こだわりアプリ図鑑）

日本語UI対応のアプリ・Webサービスをジャンル別に比較できるシリーズ型ポータルサイト（`https://zukan.hidapia.com`）。  
第1弾として「**デジタル日記アプリ図鑑（`/diary`）**」をv1.0公開し、将来の「学習・暗記アプリ図鑑（`/study`）」「紙日記（`形式=paper`）」「Cloudflare D1投票・ランキング」「Google AdSense」へ拡張しやすい構造にしています。

## ルーティング構成

- `/` — 図鑑ポータル総合トップ（`/diary` メインカード・人気フィルターショートカット・今後の追加予定）
- `/diary` — デジタル日記アプリ図鑑（注目ピックアップ・30秒タイプ診断・開発元地域を含む10軸フィルター・おみくじ並び替え・最大3件比較）
- `/diary/:id` — 個別アプリ詳細ページ（全スペック・外部リンク・運営者実機レビュー・みんなのレビュー記事リンク）
- `/articles` / `/articles/:slug` — 比較・選び方コラム
- `/about` — サイトの目的・掲載基準（日本語UI対応のみ、`/diary` では汎用ノート・手書きPDF手帳を除外）・運営者情報・中立性方針
- `/privacy` — GA4・将来のAdSense広告Cookie対応プライバシーポリシー

## コマンド

```bash
npm install
npm run build:data                    # publishedのみ -> src/data/diary/*.json + public/sitemap.xml
INCLUDE_DRAFT=true npm run build:data # draftも含めてプレビュー変換
npm run build:sitemap                 # public/sitemap.xml のみ再生成したい場合
npm run build                         # build:data + tsc --noEmit + vite build
INCLUDE_DRAFT=true npm run build      # draft含むプレビュービルド
npm run dev                           # 開発サーバー起動
npm run preview                       # ビルド成果物のプレビュー
```

## Googleスプレッドシートからのデータ更新手順（ジャンル別）

1. スプレッドシートのCSVを `data/diary/master.csv`（24列・日本語ヘッダー厳守、`開発元地域`・`料金詳細` 含む）へ上書きします。
2. 任意のレビュー記事リンクを `data/diary/reviews.csv`（6列：`アプリID,記事タイトル,媒体名,URL,ひとこと,有料記事`）へ上書きします（空ファイルまたはヘッダーのみでもエラーになりません）。
3. 運営者の実機レビュー本文・良かった点/注意点・将来の許可付きスクショ（`src`, `caption`, `credit`）は `data/diary/editorial-reviews.json` にアプリIDをキーとして追加します。
4. `npm run build` を実行するとバリデーション・重複ID統合・タグ混在補正・日付正規化（`MM/DD/YYYY` -> `YYYY-MM-DD`）・JSON変換・`public/sitemap.xml` 更新まで一括実行されます。`draft` 行もローカル確認したい場合は `INCLUDE_DRAFT=true npm run build:data`（または `INCLUDE_DRAFT=true npm run build`）を使用します。

## 公開前の差し替え箇所

- **GoogleフォームURL**：`src/config/site.ts` の `SITE_CONFIG.forms`（ヘッダー「掲載・修正依頼」メニュー・フッター・`/about`・`/privacy` に一括反映）
- **GA4測定ID / 将来のAdSense ID**：`.env` に `VITE_GA_ID` / `VITE_ADSENSE_CLIENT` を設定（`.env.example` 参照）
- **Cloudflare Workers Static Assets**：`wrangler.jsonc` の `not_found_handling: "single-page-application"` でSPAフォールバックに対応済み（将来D1接続用のコメントひな形付き）
- **Cloudflare Pages**：`404.html` を置かない構成のため、`_redirects` 不要で自動的にSPAフォールバックが機能します（`/* /index.html 200` は Cloudflare の検証で無限ループエラー `[code: 100324]` になるため配置しません）

# 【日記アプリ図鑑~Diary Search~】

デジタル日記アプリ・Web日記サービスに特化した検索・比較ポータル（v1.0）。  
React + TypeScript + Vite + Tailwind CSS + lucide-react による静的サイト構成で、Cloudflare Workers（Static Assets）または Cloudflare Pages の無料枠で維持費ゼロ運用できます。

## 主な機能（MVP）

- **タイプ別「ミニUIモック」ヘッダー**：他社アイコン・スクショの無断転載を行わず、`入力スタイル` / `特徴・タグ` に応じた自作CSS/SVGミニ画面（メール返信風 / AI対話・音声風 / 日記＋ToDo風 / 気分＆カレンダー風 / タイムライン風 / じっくり便箋風）を自動描画
- **実際に使ってみた特集・注目ピックアップ**（最大4件）
- **3問・30秒タイプ診断**（回答すると該当条件が自動適用され一覧へスクロール）
- **多軸フィルター・キーワード検索・並び替え（更新日 / 名前 / おみくじランダム3件）・URLクエリ同期**
- **最大3件の横並び比較トレイ＆モーダル**
- **個別詳細ページ（`/app/:id`）**：全スペック、外部リンク、条件付き運営者実機レビュー、みんなのレビュー記事リンク
- **固定ページ・コラム**：`/about`、`/privacy`、`/articles`、`/articles/:slug`
- **SEO / 計測準備**：ビルド時 `sitemap.xml` 生成、`robots.txt`、OGP、JSON-LD、`VITE_GA_ID` による GA4 対応

## コマンド

```bash
npm install
npm run build:data     # data/master.csv & data/reviews.csv -> src/data/*.json
npm run build:sitemap  # public/sitemap.xml を生成
npm run build          # build:data + build:sitemap + tsc --noEmit + vite build
npm run dev            # 開発サーバー起動
npm run preview        # ビルド成果物のプレビュー
```

## Googleスプレッドシートからのデータ更新手順

1. スプレッドシートから CSV をダウンロードし、`data/master.csv`（22列・日本語ヘッダー厳守）へ上書きします。
2. 任意のレビュー記事リンクは `data/reviews.csv`（6列：`アプリID,記事タイトル,媒体名,URL,ひとこと,有料記事`）へ上書きします（空ファイルまたはヘッダーのみでもエラーになりません）。
3. 運営者の実機レビュー本文・良かった点・注意点・将来の許可付きスクショ（`src`, `caption`, `credit`）は `data/editorial-reviews.json` にアプリIDをキーとして追加します。
4. `npm run build` を実行するとバリデーション・日付正規化（`MM/DD/YYYY` -> `YYYY-MM-DD`）・JSON変換・`sitemap.xml` 更新まで一括実行されます。

## 公開前の差し替え箇所

- **GoogleフォームURL**：`src/config/site.ts` の `SITE_CONFIG.forms`
- **GA4測定ID / 将来のAdSense ID**：`.env` に `VITE_GA_ID` / `VITE_ADSENSE_CLIENT` を設定（`.env.example` 参照）
- **Cloudflare Workers Static Assets**：`wrangler.jsonc` を用意済み（将来 Cloudflare D1 を使う際のバインディングひな形もコメント記載）
- **Cloudflare Pages**：`public/_redirects` に SPA フォールバック（`/* /index.html 200`）を用意済み

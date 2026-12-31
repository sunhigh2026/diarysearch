/**
 * 公式プレビュー埋め込み（iframe）で許可するホスト名一覧（単一管理箇所）。
 *
 * 【追記手順】
 * 1. App Store マーケティングツール等から取得した埋め込みコードの `src="https://..."` を確認
 * 2. その URL のホスト名（例: "embed.apps.apple.com"）のみを以下の配列に追加
 * 3. `https://` かつこの配列に含まれるホストのみ `<iframe sandbox="allow-scripts allow-same-origin allow-popups">` で表示されます
 * 4. 生の HTML 文字列（dangerouslySetInnerHTML）は一切描画しない安全設計です
 */
export const ALLOWED_EMBED_HOSTS: readonly string[] = [
  'embed.apps.apple.com',
  'apps.apple.com',
  'tools.applemediaservices.com',
];

/**
 * 埋め込み URL が https:// かつ ALLOWED_EMBED_HOSTS に含まれるかを厳格に判定する。
 */
export function isAllowedEmbedUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_EMBED_HOSTS.includes(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/**
 * 画像アセット URL（アイコン・バッジ・QR・スクショ）が安全か判定する。
 * ルート相対パス（`/badges/...`）または `https://` のみ許可し、`javascript:` / `data:` / `//` を拒否する。
 */
export function isSafeMediaUrl(url?: string): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (/^\/(?!\/)/.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * App Store URL（例: https://apps.apple.com/jp/app/.../id1044867788）から App ID を抽出する。
 */
export function extractAppStoreId(urlIos?: string): string | undefined {
  if (!urlIos) return undefined;
  const match = urlIos.match(/\/id(\d+)/);
  return match ? match[1] : undefined;
}

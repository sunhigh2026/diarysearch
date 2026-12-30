import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateSitemap } from './generate-sitemap.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const MASTER_CSV_PATH =
  process.env.MASTER_CSV || path.join(ROOT_DIR, 'data', 'diary', 'master.csv');
const REVIEWS_CSV_PATH =
  process.env.REVIEWS_CSV || path.join(ROOT_DIR, 'data', 'diary', 'reviews.csv');
const EDITORIAL_JSON_PATH =
  process.env.EDITORIAL_JSON || path.join(ROOT_DIR, 'data', 'diary', 'editorial-reviews.json');
const OUT_DIR = process.env.OUT_DIR || path.join(ROOT_DIR, 'src', 'data', 'diary');

const REQUIRED_MASTER_HEADERS = [
  'ID',
  'ステータス',
  '形式',
  'アプリ名',
  '開発者',
  '開発元地域',
  '個人開発',
  '運営者開発',
  '注目',
  '概要',
  '特徴・タグ',
  '入力スタイル',
  '対応OS',
  'データ保存先',
  'データ出力・DL',
  'こだわり機能',
  '料金体系',
  'アカウント要否',
  '公式サイトURL',
  'App Store URL',
  'Google Play URL',
  'WebアプリURL',
  '更新日',
];

const REQUIRED_REVIEW_HEADERS = [
  'アプリID',
  '記事タイトル',
  '媒体名',
  'URL',
  'ひとこと',
  '有料記事',
];

const VALID_STATUSES = new Set(['published', 'draft', 'archived']);
const VALID_MEDIUMS = new Set(['digital', 'paper']);
const VALID_ORIGINS = new Set(['日本発', '海外製', '不明']);
const VALID_ACCOUNT = new Set(['不要', '任意', '必須', '不明']);

const CANONICAL_TAXONOMY = {
  mainTypes: new Set([
    '一言・つぶやき',
    'じっくり長文',
    'ライフログ',
    '継続・習慣',
    '感情・メンタル',
    '日記＋ToDo',
    '音声・写真',
    'AI分析・連携',
  ]),
  inputStyles: new Set([
    'テキスト',
    '音声入力・文字起こし',
    'AI対話・チャット',
    '写真・動画',
    '気分・スタンプ',
    'メール返信',
  ]),
  platforms: new Set(['iOS', 'Android', 'Web', 'PWA', 'Mac', 'Windows']),
  storage: new Set([
    '端末ローカル',
    '独自クラウド',
    'iCloud',
    'Googleドライブ・シート',
    'セルフホスト',
  ]),
  exportFormats: new Set([
    'テキスト・Markdown',
    'CSV・JSON',
    'PDF・HTML',
    '紙印刷・製本',
    '有料のみ可',
    '不可',
    '不明',
  ]),
  features: new Set([
    'オフライン対応',
    'パスコード・生体ロック',
    'E2E暗号化',
    '過去振り返り',
    'AI要約・分析',
    '共有・交換日記',
    'ウィジェット',
    '地図・歩数連携',
    '広告なし',
  ]),
  pricing: new Set(['完全無料', '無料＋広告', '買い切り', 'サブスク', 'OSS', '不明']),
};

/**
 * RFC 4180 CSV parser supporting UTF-8 BOM, CRLF/LF, quoted fields, escaped quotes, and multiline values.
 */
function parseCsv(rawText) {
  const text = rawText.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') {
        i++;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (inQuotes) {
    throw new Error('CSV構文エラー: 閉じられていないダブルクォートがあります。');
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function parseBoolean(value, fieldLabel, rowNum, defaultValue) {
  const normalized = (value ?? '').trim().toUpperCase();
  if (normalized === '' && defaultValue !== undefined) {
    return defaultValue;
  }
  if (normalized === 'TRUE') return true;
  if (normalized === 'FALSE') return false;
  throw new Error(
    `[CSV line ${rowNum}] 「${fieldLabel}」は TRUE または FALSE で指定してください（入力値: "${value}"）`
  );
}

function parseMultiValue(value, fieldName, appId, warnings) {
  const trimmed = (value ?? '').trim();
  if (!trimmed) return [];

  const seen = new Set();
  const result = [];
  for (const part of trimmed.split('|')) {
    const item = part.trim();
    if (!item || seen.has(item)) continue;
    seen.add(item);
    result.push(item);

    const allowed = CANONICAL_TAXONOMY[fieldName];
    if (allowed && !allowed.has(item)) {
      warnings.push(
        `[${appId}] 未定義のタグ値 "${item}" が ${fieldName} に含まれています（表記揺れの可能性があります）。`
      );
    }
  }
  return result;
}

function parseUrl(value, fieldLabel, context, required = false) {
  const trimmed = (value ?? '').trim();
  if (!trimmed) {
    if (required) {
      throw new Error(`[${context}] 「${fieldLabel}」は必須です。`);
    }
    return undefined;
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`[${context}] 「${fieldLabel}」のURL形式が不正です: "${trimmed}"`);
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(
      `[${context}] 「${fieldLabel}」は http:// または https:// で始まる必要があります: "${trimmed}"`
    );
  }
  return parsed.toString();
}

function validateCalendarDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function normalizeDate(value, context) {
  const trimmed = (value ?? '').trim();
  if (!trimmed) {
    throw new Error(`[${context}] 「更新日」が空です。`);
  }

  let year;
  let month;
  let day;

  let match = trimmed.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (match) {
    year = Number(match[1]);
    month = Number(match[2]);
    day = Number(match[3]);
  } else {
    match = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (match) {
      month = Number(match[1]);
      day = Number(match[2]);
      year = Number(match[3]);
    } else {
      throw new Error(
        `[${context}] 「更新日」は YYYY-MM-DD または MM/DD/YYYY 形式で指定してください（入力値: "${trimmed}"）`
      );
    }
  }

  if (!validateCalendarDate(year, month, day)) {
    throw new Error(`[${context}] 「更新日」が実在する日付ではありません: "${trimmed}"`);
  }

  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function loadEditorialReviews() {
  if (!fs.existsSync(EDITORIAL_JSON_PATH)) {
    return {};
  }
  const raw = fs.readFileSync(EDITORIAL_JSON_PATH, 'utf8').trim();
  if (!raw) return {};
  const parsed = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('data/diary/editorial-reviews.json はオブジェクト形式である必要があります。');
  }
  return parsed;
}

function buildMasterData(warnings) {
  if (!fs.existsSync(MASTER_CSV_PATH)) {
    throw new Error(`master.csv が見つかりません: ${MASTER_CSV_PATH}`);
  }

  const raw = fs.readFileSync(MASTER_CSV_PATH, 'utf8');
  const rows = parseCsv(raw);
  if (rows.length === 0) {
    throw new Error('master.csv が空です。ヘッダー行とデータを追加してください。');
  }

  const headers = rows[0].map((h) => h.trim());
  const headerIndex = new Map();
  headers.forEach((h, idx) => {
    if (h) headerIndex.set(h, idx);
  });

  const missingHeaders = REQUIRED_MASTER_HEADERS.filter((h) => !headerIndex.has(h));
  if (missingHeaders.length > 0) {
    throw new Error(
      `master.csv に必須ヘッダーが不足しています: ${missingHeaders.join(', ')}`
    );
  }

  const editorialMap = loadEditorialReviews();
  const seenIds = new Set();
  const publishedApps = [];
  const counts = { published: 0, draft: 0, archived: 0 };

  const getCell = (row, headerName) => {
    const idx = headerIndex.get(headerName);
    if (idx === undefined) return '';
    return (row[idx] ?? '').trim();
  };

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowNum = i + 1;
    const id = getCell(row, 'ID');
    const context = `data/diary/master.csv line ${rowNum}${id ? ` (${id})` : ''}`;

    if (!id) {
      throw new Error(`[${context}] 「ID」が空です。`);
    }
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(id)) {
      throw new Error(
        `[${context}] 「ID」は小文字英数字・ハイフン・アンダースコアのみで指定してください: "${id}"`
      );
    }
    if (seenIds.has(id)) {
      throw new Error(`[${context}] 「ID」が重複しています: "${id}"`);
    }
    seenIds.add(id);

    const status = getCell(row, 'ステータス');
    if (!VALID_STATUSES.has(status)) {
      throw new Error(
        `[${context}] 「ステータス」は published / draft / archived のいずれかで指定してください: "${status}"`
      );
    }
    counts[status]++;

    const medium = getCell(row, '形式');
    if (!VALID_MEDIUMS.has(medium)) {
      throw new Error(
        `[${context}] 「形式」は digital または paper で指定してください: "${medium}"`
      );
    }

    const name = getCell(row, 'アプリ名');
    if (!name) throw new Error(`[${context}] 「アプリ名」が空です。`);

    const developer = getCell(row, '開発者');
    if (!developer) throw new Error(`[${context}] 「開発者」が空です。`);

    const origin = getCell(row, '開発元地域');
    if (!VALID_ORIGINS.has(origin)) {
      throw new Error(
        `[${context}] 「開発元地域」は 日本発 / 海外製 / 不明 のいずれかで指定してください: "${origin}"`
      );
    }

    const summary = getCell(row, '概要');
    if (!summary) throw new Error(`[${context}] 「概要」が空です。`);

    const accountRequired = getCell(row, 'アカウント要否');
    if (!VALID_ACCOUNT.has(accountRequired)) {
      throw new Error(
        `[${context}] 「アカウント要否」は 不要 / 任意 / 必須 / 不明 のいずれかで指定してください: "${accountRequired}"`
      );
    }

    const app = {
      id,
      status,
      medium,
      name,
      developer,
      origin,
      isIndie: parseBoolean(getCell(row, '個人開発'), '個人開発', rowNum),
      isSelfDev: parseBoolean(getCell(row, '運営者開発'), '運営者開発', rowNum),
      isFeatured: parseBoolean(getCell(row, '注目'), '注目', rowNum),
      summary,
      mainTypes: parseMultiValue(getCell(row, '特徴・タグ'), 'mainTypes', id, warnings),
      inputStyles: parseMultiValue(getCell(row, '入力スタイル'), 'inputStyles', id, warnings),
      platforms: parseMultiValue(getCell(row, '対応OS'), 'platforms', id, warnings),
      storage: parseMultiValue(getCell(row, 'データ保存先'), 'storage', id, warnings),
      exportFormats: parseMultiValue(
        getCell(row, 'データ出力・DL'),
        'exportFormats',
        id,
        warnings
      ),
      features: parseMultiValue(getCell(row, 'こだわり機能'), 'features', id, warnings),
      pricing: parseMultiValue(getCell(row, '料金体系'), 'pricing', id, warnings),
      accountRequired,
      lastVerified: normalizeDate(getCell(row, '更新日'), context),
    };

    const urlOfficial = parseUrl(getCell(row, '公式サイトURL'), '公式サイトURL', context);
    const urlIos = parseUrl(getCell(row, 'App Store URL'), 'App Store URL', context);
    const urlAndroid = parseUrl(getCell(row, 'Google Play URL'), 'Google Play URL', context);
    const urlWeb = parseUrl(getCell(row, 'WebアプリURL'), 'WebアプリURL', context);
    const iconUrl = headerIndex.has('アイコンURL')
      ? parseUrl(getCell(row, 'アイコンURL'), 'アイコンURL', context)
      : undefined;
    const csvReviewMarkdown = headerIndex.has('レビュー本文')
      ? getCell(row, 'レビュー本文')
      : '';

    if (urlOfficial) app.urlOfficial = urlOfficial;
    if (urlIos) app.urlIos = urlIos;
    if (urlAndroid) app.urlAndroid = urlAndroid;
    if (urlWeb) app.urlWeb = urlWeb;
    if (iconUrl) app.iconUrl = iconUrl;
    if (csvReviewMarkdown) app.reviewMarkdown = csvReviewMarkdown;

    const editorial = editorialMap[id];
    if (editorial && typeof editorial === 'object') {
      if (typeof editorial.reviewMarkdown === 'string' && editorial.reviewMarkdown.trim()) {
        app.reviewMarkdown = editorial.reviewMarkdown.trim();
      }
      if (Array.isArray(editorial.screenshots) && editorial.screenshots.length > 0) {
        app.screenshots = editorial.screenshots;
      }
      const meta = {};
      if (typeof editorial.testedOn === 'string' && editorial.testedOn.trim()) {
        meta.testedOn = normalizeDate(editorial.testedOn, `editorial-reviews.json (${id})`);
      }
      if (typeof editorial.verdict === 'string' && editorial.verdict.trim()) {
        meta.verdict = editorial.verdict.trim();
      }
      if (Array.isArray(editorial.pros)) {
        meta.pros = editorial.pros.filter((p) => typeof p === 'string' && p.trim());
      }
      if (Array.isArray(editorial.cons)) {
        meta.cons = editorial.cons.filter((c) => typeof c === 'string' && c.trim());
      }
      if (Object.keys(meta).length > 0) {
        app.editorialMeta = meta;
      }
    }

    if (status === 'published') {
      publishedApps.push(app);
    }
  }

  publishedApps.sort((a, b) => {
    const dateDiff = b.lastVerified.localeCompare(a.lastVerified);
    if (dateDiff !== 0) return dateDiff;
    return a.name.localeCompare(b.name, 'ja');
  });

  return { publishedApps, counts, publishedIds: new Set(publishedApps.map((a) => a.id)) };
}

function buildReviewsData(publishedIds, warnings) {
  if (!fs.existsSync(REVIEWS_CSV_PATH)) {
    return [];
  }

  const raw = fs.readFileSync(REVIEWS_CSV_PATH, 'utf8');
  if (!raw.replace(/^\uFEFF/, '').trim()) {
    return [];
  }

  const rows = parseCsv(raw);
  if (rows.length === 0) {
    return [];
  }

  const headers = rows[0].map((h) => h.trim());
  const headerIndex = new Map();
  headers.forEach((h, idx) => {
    if (h) headerIndex.set(h, idx);
  });

  const missingHeaders = REQUIRED_REVIEW_HEADERS.filter((h) => !headerIndex.has(h));
  if (missingHeaders.length > 0) {
    throw new Error(
      `reviews.csv に必須ヘッダーが不足しています: ${missingHeaders.join(', ')}`
    );
  }

  if (rows.length === 1) {
    return [];
  }

  const getCell = (row, headerName) => {
    const idx = headerIndex.get(headerName);
    if (idx === undefined) return '';
    return (row[idx] ?? '').trim();
  };

  const reviews = [];
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowNum = i + 1;
    const appId = getCell(row, 'アプリID');
    const context = `data/diary/reviews.csv line ${rowNum}${appId ? ` (${appId})` : ''}`;

    if (!appId) throw new Error(`[${context}] 「アプリID」が空です。`);
    const title = getCell(row, '記事タイトル');
    if (!title) throw new Error(`[${context}] 「記事タイトル」が空です。`);
    const media = getCell(row, '媒体名');
    if (!media) throw new Error(`[${context}] 「媒体名」が空です。`);

    const url = parseUrl(getCell(row, 'URL'), 'URL', context, true);
    const comment = getCell(row, 'ひとこと');
    const isPaid = parseBoolean(getCell(row, '有料記事'), '有料記事', rowNum, false);

    if (!publishedIds.has(appId)) {
      warnings.push(
        `[${context}] アプリID "${appId}" は公開中の master.csv に見つかりません。`
      );
    }

    reviews.push({
      appId,
      title,
      media,
      url,
      comment,
      isPaid,
    });
  }

  return reviews;
}

function main() {
  const warnings = [];
  const { publishedApps, counts, publishedIds } = buildMasterData(warnings);
  const reviews = buildReviewsData(publishedIds, warnings);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(OUT_DIR, 'items.json'),
    `${JSON.stringify(publishedApps, null, 2)}\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.join(OUT_DIR, 'reviews.json'),
    `${JSON.stringify(reviews, null, 2)}\n`,
    'utf8'
  );

  for (const w of warnings) {
    console.warn(`⚠ ${w}`);
  }

  console.log(
    `✓ build:data [diary] 完了 — 公開: ${counts.published}件 (下書き: ${counts.draft}件 / アーカイブ: ${counts.archived}件), レビュー記事リンク: ${reviews.length}件`
  );
  console.log(`  出力先: ${OUT_DIR}`);

  const isCustomOutDir = Boolean(process.env.OUT_DIR);
  if (process.env.SKIP_SITEMAP !== '1' && !isCustomOutDir) {
    generateSitemap();
  }
}

main();

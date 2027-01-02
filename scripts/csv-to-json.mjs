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
const MEDIA_JSON_PATH =
  process.env.MEDIA_JSON || path.join(ROOT_DIR, 'data', 'diary', 'media.json');
const REVIEWS_DIR_PRIMARY =
  process.env.REVIEWS_DIR || path.join(ROOT_DIR, 'data', 'diary', 'reviews');
const REVIEWS_DIR_FALLBACK = process.env.REVIEWS_DIR ? null : path.join(ROOT_DIR, 'reviews');
const PUBLIC_REVIEWS_DIR =
  process.env.PUBLIC_REVIEWS_DIR || path.join(ROOT_DIR, 'public', 'reviews');
const REVIEW_IMAGE_EXT_RE = /\.(png|jpe?g|webp|gif|avif)$/i;
const TOOL_EXAMPLES_CSV_PATH =
  process.env.TOOL_EXAMPLES_CSV || path.join(ROOT_DIR, 'data', 'diary', 'tool_examples.csv');
const TIPS_CSV_PATH =
  process.env.TIPS_CSV || path.join(ROOT_DIR, 'data', 'diary', 'tips.csv');
const PUBLIC_ICONS_DIR =
  process.env.PUBLIC_ICONS_DIR || path.join(ROOT_DIR, 'public', 'icons');
const ICON_CACHE_PATH =
  process.env.ICON_CACHE_PATH || path.join(ROOT_DIR, 'data', 'diary', 'icon-cache.json');
const ICON_EXT_CANDIDATES = ['.png', '.webp', '.svg', '.jpg', '.jpeg'];
const REFRESH_ICONS = /^(1|true)$/i.test((process.env.REFRESH_ICONS || '').trim());
const OUT_DIR = process.env.OUT_DIR || path.join(ROOT_DIR, 'src', 'data', 'diary');
const INCLUDE_DRAFT = /^(1|true)$/i.test((process.env.INCLUDE_DRAFT || '').trim());

const DEFAULT_EMBED_HOSTS = new Set([
  'embed.apps.apple.com',
  'apps.apple.com',
  'tools.applemediaservices.com',
]);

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
  '料金詳細',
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

const REQUIRED_TOOL_EXAMPLE_HEADERS = [
  'ID',
  'ステータス',
  'ツール名',
  '運用スタイル',
  '記事タイトル',
  '媒体名',
  'URL',
  'ひとこと紹介',
  '有料記事',
  '更新日',
];

const REQUIRED_TIPS_HEADERS = [
  'ID',
  'ステータス',
  'カテゴリ',
  'タグ',
  '記事タイトル',
  '媒体名',
  'URL',
  'ひとこと紹介',
  '有料記事',
  '更新日',
];

const VALID_TIP_CATEGORIES = new Set([
  '続かない対策',
  '何を書くか・型',
  '振り返り・AI活用',
  '心の整理・ジャーナリング',
  '選び方',
]);

const VALID_GENERAL_TOOLS = new Set([
  'Notion',
  'Obsidian',
  'Appleメモ',
  'Googleスプレッドシート',
  'その他',
]);

const VALID_STATUSES = new Set(['published', 'draft', 'archived']);
const STATUS_PRIORITY = { published: 3, draft: 2, archived: 1 };
const MEDIUM_ALIAS_MAP = new Map([
  ['digital', 'digital'],
  ['専用アプリ', 'digital'],
  ['general', 'general'],
  ['tool', 'general'],
  ['汎用ツール', 'general'],
  ['paper', 'paper'],
  ['紙', 'paper'],
  ['紙日記', 'paper'],
]);
const VALID_ORIGINS = new Set(['日本発', '海外製', '不明']);
const VALID_ACCOUNT = new Set(['不要', '任意', '必須', '不明']);

const MISPLACED_STORAGE_MARKDOWN = 'Markdown・テキスト出力可';
const CANONICAL_EXPORT_MARKDOWN = 'テキスト・Markdown';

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
    '不明',
  ]),
  platforms: new Set(['iOS', 'Android', 'Web', 'PWA', 'Mac', 'Windows']),
  storage: new Set([
    '端末ローカル',
    '独自クラウド',
    'iCloud',
    'Googleドライブ・シート',
    'セルフホスト',
    '不明',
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

function parseMultiValue(value, fieldName, appId, warnings, options = {}) {
  const { skipTaxonomyWarn = new Set() } = options;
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
    if (allowed && !allowed.has(item) && !skipTaxonomyWarn.has(item)) {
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

function mergeTagArrays(existing = [], incoming = []) {
  const union = Array.from(new Set([...existing, ...incoming]));
  const nonUnknown = union.filter((item) => item !== '不明');
  return nonUnknown.length > 0 ? nonUnknown : union;
}

function mergeDuplicateApp(existing, incoming) {
  const merged = { ...existing };

  if (STATUS_PRIORITY[incoming.status] > STATUS_PRIORITY[existing.status]) {
    merged.status = incoming.status;
  }

  for (const key of [
    'name',
    'developer',
    'summary',
    'priceDetail',
    'paidFeatures',
    'urlOfficial',
    'urlIos',
    'urlAndroid',
    'urlWeb',
    'iconUrl',
    'reviewMarkdown',
  ]) {
    if (!merged[key] && incoming[key]) {
      merged[key] = incoming[key];
    }
  }

  if (merged.origin === '不明' && incoming.origin !== '不明') {
    merged.origin = incoming.origin;
  }
  if (merged.accountRequired === '不明' && incoming.accountRequired !== '不明') {
    merged.accountRequired = incoming.accountRequired;
  }

  merged.isIndie = Boolean(existing.isIndie || incoming.isIndie);
  merged.isSelfDev = Boolean(existing.isSelfDev || incoming.isSelfDev);
  merged.isFeatured = Boolean(existing.isFeatured || incoming.isFeatured);

  for (const key of [
    'mainTypes',
    'inputStyles',
    'platforms',
    'storage',
    'exportFormats',
    'features',
    'pricing',
  ]) {
    merged[key] = mergeTagArrays(existing[key], incoming[key]);
  }

  if (incoming.lastVerified > existing.lastVerified) {
    merged.lastVerified = incoming.lastVerified;
  }

  return merged;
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

function loadMediaJson() {
  if (!fs.existsSync(MEDIA_JSON_PATH)) {
    return {};
  }
  const raw = fs.readFileSync(MEDIA_JSON_PATH, 'utf8').trim();
  if (!raw) return {};
  const parsed = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('data/diary/media.json はオブジェクト形式である必要があります。');
  }
  return parsed;
}

function extractAppStoreId(urlIos) {
  if (!urlIos) return undefined;
  const match = urlIos.match(/\/id(\d+)/);
  return match ? match[1] : undefined;
}

function validateMediaAssetUrl(value, fieldName, appId, warnings, { requireHttps = false } = {}) {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;

  if (!requireHttps && /^\/(?!\/)/.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      warnings.push(
        `[media.json:${appId}] ${fieldName} は https:// で始まる必要があります（無視しました）: "${trimmed}"`
      );
      return undefined;
    }
    return parsed.toString();
  } catch {
    warnings.push(
      `[media.json:${appId}] ${fieldName} のURL形式が不正です（無視しました）: "${trimmed}"`
    );
    return undefined;
  }
}

function parseEditorialMetaFromObject(obj, contextLabel) {
  const meta = {};
  const rawDate =
    typeof obj.testedOn === 'string' && obj.testedOn.trim()
      ? obj.testedOn
      : typeof obj.verifiedAt === 'string' && obj.verifiedAt.trim()
        ? obj.verifiedAt
        : '';
  if (rawDate) {
    meta.testedOn = normalizeDate(rawDate, contextLabel);
  }
  if (typeof obj.verdict === 'string' && obj.verdict.trim()) {
    meta.verdict = obj.verdict.trim();
  }
  if (Array.isArray(obj.pros)) {
    meta.pros = obj.pros.filter((p) => typeof p === 'string' && p.trim());
  }
  if (Array.isArray(obj.cons)) {
    meta.cons = obj.cons.filter((c) => typeof c === 'string' && c.trim());
  }
  return meta;
}

function loadFolderReviews(warnings) {
  const folderReviewMap = new Map();
  const scanRoots = [REVIEWS_DIR_FALLBACK, REVIEWS_DIR_PRIMARY].filter(Boolean);

  for (const root of scanRoots) {
    if (!fs.existsSync(root)) continue;
    const stat = fs.statSync(root);
    if (!stat.isDirectory()) continue;

    const entries = fs
      .readdirSync(root, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));

    for (const dirent of entries) {
      if (!dirent.isDirectory()) continue;
      const appId = dirent.name;
      if (appId.startsWith('.') || appId.startsWith('_')) continue;

      if (!/^[a-z0-9][a-z0-9_-]*$/.test(appId)) {
        warnings.push(
          `[reviews folder] 不正なフォルダ名 "${appId}" をスキップしました（${root}）。`
        );
        continue;
      }

      const dirPath = path.join(root, appId);
      const imageFiles = fs
        .readdirSync(dirPath, { withFileTypes: true })
        .filter((f) => f.isFile() && REVIEW_IMAGE_EXT_RE.test(f.name))
        .map((f) => f.name)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
      const imageFileSet = new Set(imageFiles);

      const reviewJsonPath = path.join(dirPath, 'review.json');
      const hasReviewJson = fs.existsSync(reviewJsonPath);

      if (!hasReviewJson && imageFiles.length === 0) {
        continue;
      }

      const entry = {
        dirPath,
        imageFiles,
        reviewMarkdown: undefined,
        editorialMeta: {},
        screenshots: [],
      };

      if (hasReviewJson) {
        const raw = fs.readFileSync(reviewJsonPath, 'utf8').replace(/^\uFEFF/, '').trim();
        let parsed = {};
        if (raw) {
          parsed = JSON.parse(raw);
          if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
            throw new Error(`${reviewJsonPath} はオブジェクト形式である必要があります。`);
          }
        }

        if (typeof parsed.reviewMarkdown === 'string' && parsed.reviewMarkdown.trim()) {
          entry.reviewMarkdown = parsed.reviewMarkdown.trim();
        }

        entry.editorialMeta = parseEditorialMetaFromObject(parsed, `${reviewJsonPath} (${appId})`);

        if (Array.isArray(parsed.screenshots) && parsed.screenshots.length > 0) {
          const resolvedShots = [];
          for (const shot of parsed.screenshots) {
            if (!shot || typeof shot !== 'object') continue;
            const rawRef =
              typeof shot.file === 'string' && shot.file.trim()
                ? shot.file.trim()
                : typeof shot.src === 'string' && shot.src.trim()
                  ? shot.src.trim()
                  : '';
            if (!rawRef) continue;

            let resolvedSrc;
            if (/^https:\/\//i.test(rawRef) || /^\/(?!\/)/.test(rawRef)) {
              resolvedSrc = validateMediaAssetUrl(rawRef, 'review.json screenshots[]', appId, warnings);
            } else {
              const cleaned = rawRef.replace(/^\.\//, '');
              if (!cleaned || cleaned.includes('..') || /[\\/]/.test(cleaned)) {
                warnings.push(
                  `[reviews/${appId}] 不正な画像ファイル指定 "${rawRef}" をスキップしました。`
                );
                continue;
              }
              if (!imageFileSet.has(cleaned)) {
                warnings.push(
                  `[reviews/${appId}] 画像ファイル "${cleaned}" がフォルダ内に見つかりません（スキップしました）。`
                );
                continue;
              }
              resolvedSrc = `/reviews/${appId}/${cleaned}`;
            }

            if (resolvedSrc) {
              resolvedShots.push({
                src: resolvedSrc,
                caption: typeof shot.caption === 'string' ? shot.caption.trim() : '',
                credit: typeof shot.credit === 'string' ? shot.credit.trim() : '',
              });
            }
          }
          entry.screenshots = resolvedShots;
        } else if (imageFiles.length > 0) {
          entry.screenshots = imageFiles.map((file) => ({
            src: `/reviews/${appId}/${file}`,
            caption: '',
            credit: '',
          }));
        }
      } else if (imageFiles.length > 0) {
        entry.screenshots = imageFiles.map((file) => ({
          src: `/reviews/${appId}/${file}`,
          caption: '',
          credit: '',
        }));
      }

      if (folderReviewMap.has(appId)) {
        warnings.push(
          `[reviews folder] アプリID "${appId}" が複数フォルダにあるため、${dirPath} を優先します。`
        );
      }
      folderReviewMap.set(appId, entry);
    }
  }

  return folderReviewMap;
}

function syncPublicReviewImages(folderReviewMap, allUniqueIds) {
  const shouldSync = !Boolean(process.env.OUT_DIR) || Boolean(process.env.PUBLIC_REVIEWS_DIR);
  if (!shouldSync) return 0;

  if (fs.existsSync(PUBLIC_REVIEWS_DIR)) {
    fs.rmSync(PUBLIC_REVIEWS_DIR, { recursive: true, force: true });
  }

  let copiedCount = 0;
  for (const [appId, entry] of folderReviewMap.entries()) {
    if (!allUniqueIds.has(appId)) continue;
    if (entry.imageFiles.length === 0) continue;

    const destDir = path.join(PUBLIC_REVIEWS_DIR, appId);
    fs.mkdirSync(destDir, { recursive: true });
    for (const file of entry.imageFiles) {
      fs.copyFileSync(path.join(entry.dirPath, file), path.join(destDir, file));
      copiedCount++;
    }
  }
  return copiedCount;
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
  const mediaMap = loadMediaJson();
  const folderReviewMap = loadFolderReviews(warnings);
  const appMap = new Map();
  let rawDataRows = 0;
  let duplicateMergedCount = 0;
  let markdownFixCount = 0;
  let mediaMergedCount = 0;
  let folderReviewsMergedCount = 0;
  let appStoreIdCount = 0;
  const defaultCounts = {
    origin: 0,
    isFeatured: 0,
    inputStyles: 0,
    exportFormats: 0,
    accountRequired: 0,
  };

  const getCell = (row, headerName) => {
    const idx = headerIndex.get(headerName);
    if (idx === undefined) return '';
    return (row[idx] ?? '').trim();
  };

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowNum = i + 1;
    rawDataRows++;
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

    const status = getCell(row, 'ステータス');
    if (!VALID_STATUSES.has(status)) {
      throw new Error(
        `[${context}] 「ステータス」は published / draft / archived のいずれかで指定してください: "${status}"`
      );
    }

    const rawMedium = getCell(row, '形式');
    const medium =
      MEDIUM_ALIAS_MAP.get(rawMedium) || MEDIUM_ALIAS_MAP.get(rawMedium.toLowerCase());
    if (!medium) {
      throw new Error(
        `[${context}] 「形式」は digital / 専用アプリ / general / tool / 汎用ツール / paper のいずれかで指定してください: "${rawMedium}"`
      );
    }

    const name = getCell(row, 'アプリ名');
    if (!name) throw new Error(`[${context}] 「アプリ名」が空です。`);

    const developer = getCell(row, '開発者');
    if (!developer) throw new Error(`[${context}] 「開発者」が空です。`);

    const rawOrigin = getCell(row, '開発元地域');
    const origin = rawOrigin === '' ? '不明' : rawOrigin;
    if (rawOrigin === '') defaultCounts.origin++;
    if (!VALID_ORIGINS.has(origin)) {
      throw new Error(
        `[${context}] 「開発元地域」は 日本発 / 海外製 / 不明 のいずれかで指定してください: "${origin}"`
      );
    }

    const rawIsFeatured = getCell(row, '注目');
    if (rawIsFeatured === '') defaultCounts.isFeatured++;

    const summary = getCell(row, '概要');
    if (!summary) throw new Error(`[${context}] 「概要」が空です。`);

    const rawAccount = getCell(row, 'アカウント要否');
    const accountRequired = rawAccount === '' ? '不明' : rawAccount;
    if (rawAccount === '') defaultCounts.accountRequired++;
    if (!VALID_ACCOUNT.has(accountRequired)) {
      throw new Error(
        `[${context}] 「アカウント要否」は 不要 / 任意 / 必須 / 不明 のいずれかで指定してください: "${accountRequired}"`
      );
    }

    const rawStorage = parseMultiValue(getCell(row, 'データ保存先'), 'storage', id, warnings, {
      skipTaxonomyWarn: new Set([MISPLACED_STORAGE_MARKDOWN]),
    });
    let exportFormats = parseMultiValue(
      getCell(row, 'データ出力・DL'),
      'exportFormats',
      id,
      warnings
    );

    // タグ混在の補正: データ保存先に「Markdown・テキスト出力可」があればデータ出力・DLへ移動
    let storage = rawStorage;
    if (rawStorage.includes(MISPLACED_STORAGE_MARKDOWN)) {
      storage = rawStorage.filter((item) => item !== MISPLACED_STORAGE_MARKDOWN);
      exportFormats = mergeTagArrays(exportFormats, [CANONICAL_EXPORT_MARKDOWN]);
      markdownFixCount++;
      warnings.push(
        `[${id}] 「データ保存先」の "${MISPLACED_STORAGE_MARKDOWN}" を除去し、「データ出力・DL」へ "${CANONICAL_EXPORT_MARKDOWN}" を追加しました。`
      );
    }

    if (exportFormats.length === 0) {
      exportFormats = ['不明'];
      defaultCounts.exportFormats++;
    }

    let inputStyles = parseMultiValue(
      getCell(row, '入力スタイル'),
      'inputStyles',
      id,
      warnings
    );
    if (inputStyles.length === 0) {
      inputStyles = ['不明'];
      defaultCounts.inputStyles++;
    }

    const features = parseMultiValue(getCell(row, 'こだわり機能'), 'features', id, warnings);
    const priceDetail = getCell(row, '料金詳細');
    const paidFeatures = headerIndex.has('有料でできること')
      ? getCell(row, '有料でできること')
      : '';

    const app = {
      id,
      status,
      medium,
      name,
      developer,
      origin,
      isIndie: parseBoolean(getCell(row, '個人開発'), '個人開発', rowNum, false),
      isSelfDev: parseBoolean(getCell(row, '運営者開発'), '運営者開発', rowNum, false),
      isFeatured: parseBoolean(rawIsFeatured, '注目', rowNum, false),
      summary,
      mainTypes: parseMultiValue(getCell(row, '特徴・タグ'), 'mainTypes', id, warnings),
      inputStyles,
      platforms: parseMultiValue(getCell(row, '対応OS'), 'platforms', id, warnings),
      storage,
      exportFormats,
      features,
      pricing: parseMultiValue(getCell(row, '料金体系'), 'pricing', id, warnings),
      accountRequired,
      lastVerified: normalizeDate(getCell(row, '更新日'), context),
    };

    if (priceDetail) app.priceDetail = priceDetail;
    if (paidFeatures) app.paidFeatures = paidFeatures;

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

    if (appMap.has(id)) {
      duplicateMergedCount++;
      warnings.push(
        `[duplicate] ID "${id}" が重複しているため、空欄でない列を統合して1件にまとめます（line ${rowNum}）。`
      );
      appMap.set(id, mergeDuplicateApp(appMap.get(id), app));
    } else {
      appMap.set(id, app);
    }
  }

  // 重複統合後のレコードへ editorial-reviews.json のレビュー・スクショを保持してマージ
  const counts = { published: 0, draft: 0, archived: 0 };
  const outputApps = [];
  const allUniqueIds = new Set();

  for (const [id, app] of appMap.entries()) {
    allUniqueIds.add(id);
    counts[app.status]++;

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

    // App Store URL から appStoreId を自動抽出
    const extractedId = extractAppStoreId(app.urlIos);
    if (extractedId) {
      app.appStoreId = extractedId;
      appStoreIdCount++;
    }

    // data/diary/media.json を安全にマージ（空文字は既存値を上書きしない）
    const media = mediaMap[id];
    if (media && typeof media === 'object' && !Array.isArray(media)) {
      let mergedAnyField = false;

      const iconUrl = validateMediaAssetUrl(media.iconUrl, 'iconUrl', id, warnings);
      if (iconUrl) {
        app.iconUrl = iconUrl;
        mergedAnyField = true;
      }

      const appleEmbedUrl = validateMediaAssetUrl(
        media.appleEmbedUrl,
        'appleEmbedUrl',
        id,
        warnings,
        { requireHttps: true }
      );
      if (appleEmbedUrl) {
        const embedHost = new URL(appleEmbedUrl).hostname.toLowerCase();
        if (!DEFAULT_EMBED_HOSTS.has(embedHost)) {
          warnings.push(
            `[media.json:${id}] appleEmbedUrl のホスト "${embedHost}" は既定の ALLOWED_EMBED_HOSTS に未登録です（表示するには src/config/embed.ts へ追記してください）。`
          );
        }
        app.appleEmbedUrl = appleEmbedUrl;
        mergedAnyField = true;
      }

      const appleBadgeImgUrl = validateMediaAssetUrl(
        media.appleBadgeImgUrl,
        'appleBadgeImgUrl',
        id,
        warnings
      );
      if (appleBadgeImgUrl) {
        app.appleBadgeImgUrl = appleBadgeImgUrl;
        mergedAnyField = true;
      }

      const qrImageUrl = validateMediaAssetUrl(media.qrImageUrl, 'qrImageUrl', id, warnings);
      if (qrImageUrl) {
        app.qrImageUrl = qrImageUrl;
        mergedAnyField = true;
      }

      if (Array.isArray(media.screenshots)) {
        const validShots = media.screenshots
          .map((shot) => {
            if (!shot || typeof shot !== 'object') return null;
            const src = validateMediaAssetUrl(shot.src, 'screenshots[].src', id, warnings);
            if (!src) return null;
            return {
              src,
              caption: typeof shot.caption === 'string' ? shot.caption.trim() : '',
              credit: typeof shot.credit === 'string' ? shot.credit.trim() : '',
            };
          })
          .filter(Boolean);
        if (validShots.length > 0) {
          app.screenshots = validShots;
          mergedAnyField = true;
        }
      }

      if (typeof media.reviewMarkdown === 'string' && media.reviewMarkdown.trim()) {
        app.reviewMarkdown = media.reviewMarkdown.trim();
        mergedAnyField = true;
      }

      if (typeof media.hideFallbackMock === 'boolean') {
        app.hideFallbackMock = media.hideFallbackMock;
        if (media.hideFallbackMock) {
          mergedAnyField = true;
        }
      }

      if (mergedAnyField) {
        mediaMergedCount++;
      }
    }

    // 1アプリ=1フォルダ形式の実機レビューをマージ（media.json / editorial-reviews.json より優先）
    const folderReview = folderReviewMap.get(id);
    if (folderReview) {
      let mergedFolderField = false;
      if (folderReview.reviewMarkdown) {
        app.reviewMarkdown = folderReview.reviewMarkdown;
        if (Object.keys(folderReview.editorialMeta).length > 0) {
          app.editorialMeta = folderReview.editorialMeta;
        } else {
          delete app.editorialMeta;
        }
        mergedFolderField = true;
      } else if (Object.keys(folderReview.editorialMeta).length > 0) {
        app.editorialMeta = {
          ...(app.editorialMeta || {}),
          ...folderReview.editorialMeta,
        };
        mergedFolderField = true;
      }
      if (folderReview.screenshots.length > 0) {
        app.screenshots = folderReview.screenshots;
        mergedFolderField = true;
      }
      if (mergedFolderField) {
        folderReviewsMergedCount++;
      }
    }

    const shouldInclude =
      app.status === 'published' || (INCLUDE_DRAFT && app.status === 'draft');
    if (shouldInclude) {
      outputApps.push(app);
    }
  }

  for (const mediaId of Object.keys(mediaMap)) {
    if (mediaId.startsWith('_')) continue;
    if (!allUniqueIds.has(mediaId)) {
      warnings.push(
        `[media.json] アプリID "${mediaId}" は master.csv に見つかりません（無視しました）。`
      );
    }
  }

  for (const reviewId of folderReviewMap.keys()) {
    if (!allUniqueIds.has(reviewId)) {
      warnings.push(
        `[reviews folder] アプリID "${reviewId}" は master.csv に見つかりません（無視しました）。`
      );
    }
  }

  const copiedReviewImagesCount = syncPublicReviewImages(folderReviewMap, allUniqueIds);

  outputApps.sort((a, b) => {
    const dateDiff = b.lastVerified.localeCompare(a.lastVerified);
    if (dateDiff !== 0) return dateDiff;
    return a.name.localeCompare(b.name, 'ja');
  });

  const defaultNotes = Object.entries(defaultCounts)
    .filter(([, count]) => count > 0)
    .map(([field, count]) => `${field}:${count}件`);
  if (defaultNotes.length > 0) {
    warnings.push(`空欄補完を適用しました — ${defaultNotes.join(' / ')}`);
  }

  return {
    outputApps,
    counts,
    allUniqueIds,
    rawDataRows,
    duplicateMergedCount,
    markdownFixCount,
    mediaMergedCount,
    folderReviewsDetected: folderReviewMap.size,
    folderReviewsMergedCount,
    copiedReviewImagesCount,
    appStoreIdCount,
  };
}

function buildReviewsData(allUniqueIds, warnings) {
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

    if (!allUniqueIds.has(appId)) {
      warnings.push(`[${context}] アプリID "${appId}" は master.csv に見つかりません。`);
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

function mergeDuplicateToolExample(existing, incoming) {
  const merged = { ...existing };

  if (STATUS_PRIORITY[incoming.status] > STATUS_PRIORITY[existing.status]) {
    merged.status = incoming.status;
  }

  for (const key of ['title', 'sourceName', 'url', 'comment']) {
    if (!merged[key] && incoming[key]) {
      merged[key] = incoming[key];
    }
  }

  if (merged.tool === 'その他' && incoming.tool !== 'その他') {
    merged.tool = incoming.tool;
  }

  merged.styles = Array.from(new Set([...(existing.styles || []), ...(incoming.styles || [])]));
  merged.isPaid = Boolean(existing.isPaid || incoming.isPaid);

  if (incoming.updatedAt > existing.updatedAt) {
    merged.updatedAt = incoming.updatedAt;
  }

  return merged;
}

function buildToolExamplesData(warnings) {
  const emptyResult = {
    outputToolExamples: [],
    counts: { published: 0, draft: 0, archived: 0 },
    rawRows: 0,
    duplicateMergedCount: 0,
  };

  if (!fs.existsSync(TOOL_EXAMPLES_CSV_PATH)) {
    return emptyResult;
  }

  const raw = fs.readFileSync(TOOL_EXAMPLES_CSV_PATH, 'utf8');
  if (!raw.replace(/^\uFEFF/, '').trim()) {
    return emptyResult;
  }

  const rows = parseCsv(raw);
  if (rows.length === 0) {
    return emptyResult;
  }

  const headers = rows[0].map((h) => h.trim());
  const headerIndex = new Map();
  headers.forEach((h, idx) => {
    if (h) headerIndex.set(h, idx);
  });

  const missingHeaders = REQUIRED_TOOL_EXAMPLE_HEADERS.filter((h) => !headerIndex.has(h));
  if (missingHeaders.length > 0) {
    throw new Error(
      `tool_examples.csv に必須ヘッダーが不足しています: ${missingHeaders.join(', ')}`
    );
  }

  if (rows.length === 1) {
    return emptyResult;
  }

  const getCell = (row, headerName) => {
    const idx = headerIndex.get(headerName);
    if (idx === undefined) return '';
    return (row[idx] ?? '').trim();
  };

  const exampleMap = new Map();
  let rawRows = 0;
  let duplicateMergedCount = 0;

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowNum = i + 1;
    rawRows++;
    const id = getCell(row, 'ID');
    const context = `data/diary/tool_examples.csv line ${rowNum}${id ? ` (${id})` : ''}`;

    if (!id) {
      throw new Error(`[${context}] 「ID」が空です。`);
    }
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(id)) {
      throw new Error(
        `[${context}] 「ID」は小文字英数字・ハイフン・アンダースコアのみで指定してください: "${id}"`
      );
    }

    const status = getCell(row, 'ステータス');
    if (!VALID_STATUSES.has(status)) {
      throw new Error(
        `[${context}] 「ステータス」は published / draft / archived のいずれかで指定してください: "${status}"`
      );
    }

    const rawTool = getCell(row, 'ツール名');
    if (!rawTool) {
      throw new Error(`[${context}] 「ツール名」が空です。`);
    }
    let tool = rawTool;
    if (!VALID_GENERAL_TOOLS.has(rawTool)) {
      warnings.push(
        `[${context}] 未定義のツール名 "${rawTool}" が指定されたため "その他" として扱います。`
      );
      tool = 'その他';
    }

    const rawStyles = getCell(row, '運用スタイル');
    const styles = rawStyles
      ? Array.from(
          new Set(
            rawStyles
              .split('|')
              .map((s) => s.trim())
              .filter(Boolean)
          )
        )
      : [];

    const title = getCell(row, '記事タイトル');
    if (!title) throw new Error(`[${context}] 「記事タイトル」が空です。`);

    const sourceName = getCell(row, '媒体名');
    if (!sourceName) throw new Error(`[${context}] 「媒体名」が空です。`);

    const url = parseUrl(getCell(row, 'URL'), 'URL', context, true);
    const comment = getCell(row, 'ひとこと紹介');
    const isPaid = parseBoolean(getCell(row, '有料記事'), '有料記事', rowNum, false);
    const updatedAt = normalizeDate(getCell(row, '更新日'), context);

    const entry = {
      id,
      status,
      tool,
      styles,
      title,
      sourceName,
      url,
      comment,
      isPaid,
      updatedAt,
    };

    if (exampleMap.has(id)) {
      duplicateMergedCount++;
      warnings.push(
        `[tool_examples duplicate] ID "${id}" が重複しているため、空欄でない列を統合して1件にまとめます（line ${rowNum}）。`
      );
      exampleMap.set(id, mergeDuplicateToolExample(exampleMap.get(id), entry));
    } else {
      exampleMap.set(id, entry);
    }
  }

  const counts = { published: 0, draft: 0, archived: 0 };
  const outputToolExamples = [];

  for (const item of exampleMap.values()) {
    counts[item.status]++;
    if (item.status === 'published' || (INCLUDE_DRAFT && item.status === 'draft')) {
      outputToolExamples.push(item);
    }
  }

  outputToolExamples.sort((a, b) => {
    const dateDiff = b.updatedAt.localeCompare(a.updatedAt);
    if (dateDiff !== 0) return dateDiff;
    return a.title.localeCompare(b.title, 'ja');
  });

  return {
    outputToolExamples,
    counts,
    rawRows,
    duplicateMergedCount,
  };
}

function loadIconCache() {
  if (!fs.existsSync(ICON_CACHE_PATH)) return {};
  const raw = fs.readFileSync(ICON_CACHE_PATH, 'utf8').replace(/^\uFEFF/, '').trim();
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)
      ? parsed
      : {};
  } catch {
    return {};
  }
}

function saveIconCache(cache) {
  if (Boolean(process.env.OUT_DIR) && !process.env.ICON_CACHE_PATH) return;
  fs.mkdirSync(path.dirname(ICON_CACHE_PATH), { recursive: true });
  fs.writeFileSync(ICON_CACHE_PATH, `${JSON.stringify(cache, null, 2)}\n`, 'utf8');
}

function findLocalIconPath(appId) {
  if (!fs.existsSync(PUBLIC_ICONS_DIR)) return undefined;
  for (const ext of ICON_EXT_CANDIDATES) {
    const candidate = path.join(PUBLIC_ICONS_DIR, `${appId}${ext}`);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return `/icons/${appId}${ext}`;
    }
  }
  return undefined;
}

async function fetchItunesIconsBatch(appStoreIds, country) {
  const url = `https://itunes.apple.com/lookup?id=${encodeURIComponent(
    appStoreIds.join(',')
  )}&country=${country}&entity=software`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'diarysearch-build/1.0' },
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const data = await res.json();
  const map = new Map();
  for (const item of data.results || []) {
    const trackId = String(item.trackId || '');
    const artwork =
      typeof item.artworkUrl512 === 'string' && item.artworkUrl512.startsWith('https://')
        ? item.artworkUrl512
        : typeof item.artworkUrl100 === 'string' && item.artworkUrl100.startsWith('https://')
          ? item.artworkUrl100
          : '';
    if (trackId && artwork) {
      map.set(trackId, artwork);
    }
  }
  return map;
}

async function resolveAppIcons(apps, warnings) {
  const cache = loadIconCache();
  let cacheDirty = false;
  const stats = {
    local: 0,
    media: 0,
    cache: 0,
    fetched: 0,
    fallback: 0,
  };

  const toFetch = [];

  for (const app of apps) {
    // 1. ローカル手動配置 public/icons/{id}.{ext} を最優先
    const localIcon = findLocalIconPath(app.id);
    if (localIcon) {
      app.iconUrl = localIcon;
      stats.local++;
      continue;
    }

    // 2. media.json 等で明示された iconUrl を使用
    if (app.iconUrl) {
      stats.media++;
      continue;
    }

    // 3. App Store URL から自動取得（icon-cache.json キャッシュ利用）
    if (app.appStoreId) {
      const cached = cache[app.appStoreId];
      if (!REFRESH_ICONS && typeof cached === 'string' && cached.startsWith('https://')) {
        app.iconUrl = cached;
        stats.cache++;
        continue;
      }
      toFetch.push(app);
      continue;
    }

    stats.fallback++;
  }

  if (toFetch.length > 0) {
    const uniqueIds = Array.from(new Set(toFetch.map((a) => a.appStoreId)));
    const fetchedMap = new Map();
    const batchSize = 50;

    for (let i = 0; i < uniqueIds.length; i += batchSize) {
      const batch = uniqueIds.slice(i, i + batchSize);
      try {
        const jpMap = await fetchItunesIconsBatch(batch, 'jp');
        for (const [k, v] of jpMap.entries()) {
          fetchedMap.set(k, v);
        }
      } catch (err) {
        warnings.push(
          `[icons] iTunes Search API (jp batch ${Math.floor(i / batchSize) + 1}) の取得に失敗したため続行します（${err.message}）。`
        );
      }
    }

    const missingIds = uniqueIds.filter((tid) => !fetchedMap.has(tid));
    for (let i = 0; i < missingIds.length; i += batchSize) {
      const batch = missingIds.slice(i, i + batchSize);
      try {
        const usMap = await fetchItunesIconsBatch(batch, 'us');
        for (const [k, v] of usMap.entries()) {
          fetchedMap.set(k, v);
        }
      } catch (err) {
        warnings.push(
          `[icons] iTunes Search API (us batch ${Math.floor(i / batchSize) + 1}) の取得に失敗したため続行します（${err.message}）。`
        );
      }
    }

    for (const app of toFetch) {
      const fresh = fetchedMap.get(app.appStoreId);
      if (fresh) {
        app.iconUrl = fresh;
        if (cache[app.appStoreId] !== fresh) {
          cache[app.appStoreId] = fresh;
          cacheDirty = true;
        }
        stats.fetched++;
      } else {
        const cached = cache[app.appStoreId];
        if (typeof cached === 'string' && cached.startsWith('https://')) {
          app.iconUrl = cached;
          stats.cache++;
        } else {
          stats.fallback++;
        }
      }
    }
  }

  if (cacheDirty) {
    saveIconCache(cache);
  }

  return stats;
}

function buildTipsData(warnings) {
  const emptyResult = {
    outputTips: [],
    counts: { published: 0, draft: 0, archived: 0 },
    rawRows: 0,
  };

  if (!fs.existsSync(TIPS_CSV_PATH)) {
    return emptyResult;
  }

  const raw = fs.readFileSync(TIPS_CSV_PATH, 'utf8');
  if (!raw.replace(/^\uFEFF/, '').trim()) {
    return emptyResult;
  }

  const rows = parseCsv(raw);
  if (rows.length === 0) return emptyResult;

  const headers = rows[0].map((h) => h.trim());
  const headerIndex = new Map();
  headers.forEach((h, idx) => {
    if (h) headerIndex.set(h, idx);
  });

  const missingHeaders = REQUIRED_TIPS_HEADERS.filter((h) => !headerIndex.has(h));
  if (missingHeaders.length > 0) {
    throw new Error(`tips.csv に必須ヘッダーが不足しています: ${missingHeaders.join(', ')}`);
  }

  if (rows.length === 1) return emptyResult;

  const getCell = (row, headerName) => {
    const idx = headerIndex.get(headerName);
    if (idx === undefined) return '';
    return (row[idx] ?? '').trim();
  };

  const tipsMap = new Map();
  let rawRows = 0;

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const rowNum = i + 1;
    rawRows++;
    const id = getCell(row, 'ID');
    const context = `data/diary/tips.csv line ${rowNum}${id ? ` (${id})` : ''}`;

    if (!id) throw new Error(`[${context}] 「ID」が空です。`);
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(id)) {
      throw new Error(
        `[${context}] 「ID」は小文字英数字・ハイフン・アンダースコアのみで指定してください: "${id}"`
      );
    }

    const status = getCell(row, 'ステータス');
    if (!VALID_STATUSES.has(status)) {
      throw new Error(
        `[${context}] 「ステータス」は published / draft / archived のいずれかで指定してください: "${status}"`
      );
    }

    const rawCategory = getCell(row, 'カテゴリ');
    const category = VALID_TIP_CATEGORIES.has(rawCategory) ? rawCategory : '選び方';
    if (!rawCategory) {
      warnings.push(
        `[${context}] カテゴリが空欄のため "選び方" として扱います。`
      );
    } else if (!VALID_TIP_CATEGORIES.has(rawCategory)) {
      warnings.push(
        `[${context}] 未定義のカテゴリ "${rawCategory}" が指定されたため "選び方" として扱います。`
      );
    }

    const rawTags = getCell(row, 'タグ');
    const tags = rawTags
      ? Array.from(
          new Set(
            rawTags
              .split('|')
              .map((t) => t.trim())
              .filter(Boolean)
          )
        )
      : [];

    const title = getCell(row, '記事タイトル');
    if (!title) throw new Error(`[${context}] 「記事タイトル」が空です。`);

    const sourceName = getCell(row, '媒体名');
    if (!sourceName) throw new Error(`[${context}] 「媒体名」が空です。`);

    const url = parseUrl(getCell(row, 'URL'), 'URL', context, true);
    const comment = getCell(row, 'ひとこと紹介');
    const isPaid = parseBoolean(getCell(row, '有料記事'), '有料記事', rowNum, false);
    const updatedAt = normalizeDate(getCell(row, '更新日'), context);

    tipsMap.set(id, {
      id,
      status,
      category,
      tags,
      title,
      sourceName,
      url,
      comment,
      isPaid,
      updatedAt,
    });
  }

  const counts = { published: 0, draft: 0, archived: 0 };
  const outputTips = [];
  for (const item of tipsMap.values()) {
    counts[item.status]++;
    if (item.status === 'published' || (INCLUDE_DRAFT && item.status === 'draft')) {
      outputTips.push(item);
    }
  }

  outputTips.sort((a, b) => {
    const dateDiff = b.updatedAt.localeCompare(a.updatedAt);
    if (dateDiff !== 0) return dateDiff;
    return a.title.localeCompare(b.title, 'ja');
  });

  return { outputTips, counts, rawRows };
}

async function main() {
  const warnings = [];
  const {
    outputApps,
    counts,
    allUniqueIds,
    rawDataRows,
    duplicateMergedCount,
    markdownFixCount,
    mediaMergedCount,
    folderReviewsDetected,
    folderReviewsMergedCount,
    copiedReviewImagesCount,
    appStoreIdCount,
  } = buildMasterData(warnings);
  const iconStats = await resolveAppIcons(outputApps, warnings);
  const reviews = buildReviewsData(allUniqueIds, warnings);
  const toolExamplesResult = buildToolExamplesData(warnings);
  const tipsResult = buildTipsData(warnings);

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(OUT_DIR, 'items.json'),
    `${JSON.stringify(outputApps, null, 2)}\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.join(OUT_DIR, 'reviews.json'),
    `${JSON.stringify(reviews, null, 2)}\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.join(OUT_DIR, 'tool-examples.json'),
    `${JSON.stringify(toolExamplesResult.outputToolExamples, null, 2)}\n`,
    'utf8'
  );
  fs.writeFileSync(
    path.join(OUT_DIR, 'tips.json'),
    `${JSON.stringify(tipsResult.outputTips, null, 2)}\n`,
    'utf8'
  );

  for (const w of warnings) {
    console.warn(`⚠ ${w}`);
  }

  const totalUnique = counts.published + counts.draft + counts.archived;
  console.log(
    `✓ build:data [diary] 完了 — CSV行数: ${rawDataRows}件 / 重複統合: ${duplicateMergedCount}件 / タグ補正: ${markdownFixCount}件 / ユニーク総件数: ${totalUnique}件 (published: ${counts.published}件 / draft: ${counts.draft}件 / archived: ${counts.archived}件)`
  );
  console.log(
    `  出力件数: ${outputApps.length}件${INCLUDE_DRAFT ? ' (INCLUDE_DRAFT=true)' : ' (publishedのみ)'} / appStoreId抽出: ${appStoreIdCount}件 / media.json反映: ${mediaMergedCount}件 / レビュー記事リンク: ${reviews.length}件`
  );
  console.log(
    `  アイコン解決: local: ${iconStats.local}件 / media.json: ${iconStats.media}件 / cache: ${iconStats.cache}件 / iTunes新規取得: ${iconStats.fetched}件 / フォールバック: ${iconStats.fallback}件`
  );
  console.log(
    `  実機レビューフォルダ: 検出: ${folderReviewsDetected}件 / マージ反映: ${folderReviewsMergedCount}件 / コピー画像: ${copiedReviewImagesCount}枚`
  );
  const teCounts = toolExamplesResult.counts;
  const teTotalUnique = teCounts.published + teCounts.draft + teCounts.archived;
  console.log(
    `  汎用ツール実例: CSV行数: ${toolExamplesResult.rawRows}件 / ユニーク総件数: ${teTotalUnique}件 (published: ${teCounts.published}件 / draft: ${teCounts.draft}件 / archived: ${teCounts.archived}件) -> 出力: ${toolExamplesResult.outputToolExamples.length}件`
  );
  const tipsCounts = tipsResult.counts;
  const tipsTotalUnique = tipsCounts.published + tipsCounts.draft + tipsCounts.archived;
  console.log(
    `  Tips記事: CSV行数: ${tipsResult.rawRows}件 / ユニーク総件数: ${tipsTotalUnique}件 (published: ${tipsCounts.published}件 / draft: ${tipsCounts.draft}件 / archived: ${tipsCounts.archived}件) -> 出力: ${tipsResult.outputTips.length}件`
  );
  console.log(`  出力先: ${OUT_DIR}`);

  const isCustomOutDir = Boolean(process.env.OUT_DIR);
  if (process.env.SKIP_SITEMAP !== '1' && !isCustomOutDir) {
    generateSitemap();
  }
}

main().catch((err) => {
  console.error(`✗ build:data 失敗: ${err.message}`);
  process.exit(1);
});

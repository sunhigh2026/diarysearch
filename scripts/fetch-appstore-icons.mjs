import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const MASTER_CSV_PATH =
  process.env.MASTER_CSV || path.join(ROOT_DIR, 'data', 'diary', 'master.csv');
const MEDIA_JSON_PATH =
  process.env.MEDIA_JSON || path.join(ROOT_DIR, 'data', 'diary', 'media.json');

const ARGS = new Set(process.argv.slice(2));
const DRY_RUN = ARGS.has('--dry-run');
const FORCE = ARGS.has('--force');
const BATCH_SIZE = 20;

/**
 * Minimal RFC 4180 CSV parser (UTF-8 BOM, CRLF/LF, quoted fields).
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
      if (text[i + 1] === '\n') i++;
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

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((r) => r.some((cell) => cell.trim() !== ''));
}

function extractAppStoreId(urlIos) {
  if (!urlIos) return undefined;
  const match = urlIos.match(/\/id(\d+)/);
  return match ? match[1] : undefined;
}

function loadAppStoreEntries() {
  if (!fs.existsSync(MASTER_CSV_PATH)) {
    throw new Error(`master.csv が見つかりません: ${MASTER_CSV_PATH}`);
  }
  const rows = parseCsv(fs.readFileSync(MASTER_CSV_PATH, 'utf8'));
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  const idIdx = headers.indexOf('ID');
  const iosIdx = headers.indexOf('App Store URL');
  const nameIdx = headers.indexOf('アプリ名');

  if (idIdx === -1 || iosIdx === -1) {
    throw new Error('master.csv に "ID" または "App Store URL" 列が見つかりません。');
  }

  const seen = new Map();
  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const id = (row[idIdx] ?? '').trim();
    const urlIos = (row[iosIdx] ?? '').trim();
    const name = nameIdx !== -1 ? (row[nameIdx] ?? '').trim() : id;
    if (!id || !urlIos) continue;

    const appStoreId = extractAppStoreId(urlIos);
    if (!appStoreId) continue;

    if (!seen.has(id)) {
      seen.set(id, { id, name, appStoreId });
    }
  }

  return Array.from(seen.values());
}

function loadMediaJson() {
  if (!fs.existsSync(MEDIA_JSON_PATH)) return {};
  const raw = fs.readFileSync(MEDIA_JSON_PATH, 'utf8').replace(/^\uFEFF/, '').trim();
  if (!raw) return {};
  const parsed = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('data/diary/media.json はオブジェクト形式である必要があります。');
  }
  return parsed;
}

async function lookupBatch(appStoreIds, country) {
  const url = `https://itunes.apple.com/lookup?id=${encodeURIComponent(
    appStoreIds.join(',')
  )}&country=${country}&entity=software`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'diarysearch-icon-fetcher/1.0' },
  });
  if (!res.ok) {
    throw new Error(`iTunes Lookup API エラー (${country}): HTTP ${res.status}`);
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

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function main() {
  const entries = loadAppStoreEntries();
  const media = loadMediaJson();

  const targets = [];
  let skippedCount = 0;

  for (const entry of entries) {
    const existing = media[entry.id];
    const hasIcon =
      existing &&
      typeof existing === 'object' &&
      typeof existing.iconUrl === 'string' &&
      existing.iconUrl.trim() !== '';
    if (hasIcon && !FORCE) {
      skippedCount++;
      continue;
    }
    targets.push(entry);
  }

  console.log(
    `App Store ID 検出: ${entries.length}件 / 既存アイコンあり（スキップ）: ${skippedCount}件 / 取得対象: ${targets.length}件${
      DRY_RUN ? ' (dry-run)' : ''
    }${FORCE ? ' (force)' : ''}`
  );

  if (targets.length === 0) {
    console.log('✓ 取得対象のアプリはありません。');
    return;
  }

  const allTrackIds = Array.from(new Set(targets.map((t) => t.appStoreId)));
  const iconMap = new Map();

  for (const batch of chunk(allTrackIds, BATCH_SIZE)) {
    const jpResults = await lookupBatch(batch, 'jp');
    for (const [k, v] of jpResults.entries()) {
      iconMap.set(k, v);
    }
  }

  const missingForUs = allTrackIds.filter((tid) => !iconMap.has(tid));
  if (missingForUs.length > 0) {
    for (const batch of chunk(missingForUs, BATCH_SIZE)) {
      const usResults = await lookupBatch(batch, 'us');
      for (const [k, v] of usResults.entries()) {
        iconMap.set(k, v);
      }
    }
  }

  let updatedCount = 0;
  const notFound = [];

  for (const entry of targets) {
    const iconUrl = iconMap.get(entry.appStoreId);
    if (!iconUrl) {
      notFound.push(entry);
      continue;
    }

    const prev =
      media[entry.id] && typeof media[entry.id] === 'object' && !Array.isArray(media[entry.id])
        ? media[entry.id]
        : {};
    media[entry.id] = {
      ...prev,
      iconUrl,
    };
    updatedCount++;
  }

  if (!DRY_RUN && updatedCount > 0) {
    fs.mkdirSync(path.dirname(MEDIA_JSON_PATH), { recursive: true });
    fs.writeFileSync(MEDIA_JSON_PATH, `${JSON.stringify(media, null, 2)}\n`, 'utf8');
  }

  console.log(
    `✓ 完了 — 取得・反映: ${updatedCount}件 / 未取得: ${notFound.length}件${
      DRY_RUN ? '（※dry-runのため保存していません）' : ` -> ${MEDIA_JSON_PATH}`
    }`
  );

  if (notFound.length > 0) {
    console.warn('⚠ アイコンが見つからなかったアプリ:');
    for (const entry of notFound) {
      console.warn(`  - ${entry.id} (${entry.name}) [id${entry.appStoreId}]`);
    }
  }
}

main().catch((err) => {
  console.error(`✗ ${err.message}`);
  process.exit(1);
});

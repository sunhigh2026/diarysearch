import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const SITE_URL = 'https://zukan.hidapia.com';
const DIARY_ITEMS_JSON = path.join(ROOT_DIR, 'src', 'data', 'diary', 'items.json');
const TOOL_EXAMPLES_JSON = path.join(ROOT_DIR, 'src', 'data', 'diary', 'tool-examples.json');
const ARTICLES_JSON = path.join(ROOT_DIR, 'src', 'data', 'articles.json');
const OUTPUT_SITEMAP = path.join(ROOT_DIR, 'public', 'sitemap.xml');

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function readJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

export function generateSitemap() {
  const diaries = readJson(DIARY_ITEMS_JSON, []).filter(
    (app) => app.status === 'published' && app.medium === 'digital'
  );
  const toolExamples = readJson(TOOL_EXAMPLES_JSON, []).filter(
    (item) => item.status === 'published'
  );
  const articles = readJson(ARTICLES_JSON, []);

  const latestDiaryDate = diaries.reduce(
    (latest, app) => (app.lastVerified > latest ? app.lastVerified : latest),
    '2026-12-28'
  );
  const latestMethodsDate = toolExamples.reduce(
    (latest, item) => (item.updatedAt > latest ? item.updatedAt : latest),
    latestDiaryDate
  );
  const latestArticleDate = articles.reduce(
    (latest, article) => (article.updatedAt > latest ? article.updatedAt : latest),
    latestDiaryDate
  );

  const entries = [
    { loc: `${SITE_URL}/`, lastmod: latestDiaryDate, priority: '1.0' },
    { loc: `${SITE_URL}/diary`, lastmod: latestDiaryDate, priority: '0.9' },
    { loc: `${SITE_URL}/diary/methods`, lastmod: latestMethodsDate, priority: '0.8' },
    { loc: `${SITE_URL}/articles`, lastmod: latestArticleDate, priority: '0.8' },
    { loc: `${SITE_URL}/about`, lastmod: latestDiaryDate, priority: '0.5' },
    { loc: `${SITE_URL}/privacy`, lastmod: latestDiaryDate, priority: '0.3' },
    ...articles.map((article) => ({
      loc: `${SITE_URL}/articles/${encodeURIComponent(article.slug)}`,
      lastmod: article.updatedAt,
      priority: '0.8',
    })),
    ...diaries.map((app) => ({
      loc: `${SITE_URL}/diary/${encodeURIComponent(app.id)}`,
      lastmod: app.lastVerified,
      priority: '0.7',
    })),
  ];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${escapeXml(
          entry.lastmod
        )}</lastmod>\n    <priority>${escapeXml(entry.priority)}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  fs.mkdirSync(path.dirname(OUTPUT_SITEMAP), { recursive: true });
  fs.writeFileSync(OUTPUT_SITEMAP, xml, 'utf8');
  console.log(`✓ sitemap.xml 生成完了 — ${entries.length}件のURLを public/sitemap.xml へ出力しました`);
  return entries.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  generateSitemap();
}

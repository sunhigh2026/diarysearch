import itemsJson from './diary/items.json';
import reviewsJson from './diary/reviews.json';
import type { DiaryApp, ReviewLink } from '../types/diary';
import type { EngagementClient } from '../types/engagement';

const ALL_DIARIES = itemsJson as DiaryApp[];
const ALL_REVIEWS = reviewsJson as ReviewLink[];

/**
 * 出力対象（publishedのみ / INCLUDE_DRAFT=true時はdraft含む）の制御は build:data 側で行う。
 * ここでは v1.0 対象媒体 digital かつ archived 以外を表示対象とする。
 */
export const PUBLISHED_DIGITAL_DIARIES: DiaryApp[] = ALL_DIARIES.filter(
  (app) => (app.status === 'published' || app.status === 'draft') && app.medium === 'digital'
);

export function getDiaryById(id: string): DiaryApp | undefined {
  return PUBLISHED_DIGITAL_DIARIES.find((app) => app.id === id);
}

export function getReviewsByAppId(appId: string, limit = 5): ReviewLink[] {
  return ALL_REVIEWS.filter((review) => review.appId === appId).slice(0, limit);
}

export function getReviewCountByAppId(appId: string): number {
  return ALL_REVIEWS.filter((review) => review.appId === appId).length;
}

export function hasOperatorReview(app: DiaryApp): boolean {
  return Boolean(app.reviewMarkdown) || Boolean(app.screenshots && app.screenshots.length > 0);
}

export function getFeaturedDiaries(limit = 4): DiaryApp[] {
  if (PUBLISHED_DIGITAL_DIARIES.length === 0) return [];

  const primary = PUBLISHED_DIGITAL_DIARIES.filter(
    (app) => hasOperatorReview(app) || app.isFeatured
  );
  primary.sort((a, b) => {
    const revA = hasOperatorReview(a) ? 1 : 0;
    const revB = hasOperatorReview(b) ? 1 : 0;
    if (revB !== revA) return revB - revA;
    const featA = a.isFeatured ? 1 : 0;
    const featB = b.isFeatured ? 1 : 0;
    if (featB !== featA) return featB - featA;
    const dateDiff = b.lastVerified.localeCompare(a.lastVerified);
    if (dateDiff !== 0) return dateDiff;
    return a.name.localeCompare(b.name, 'ja');
  });

  const selected = primary.slice(0, limit);
  if (selected.length >= limit) return selected;

  // isFeatured が全件 false でもピックアップ枠が空白にならないよう自動フォールバック
  const pickedIds = new Set(selected.map((app) => app.id));
  const fallbackScore = (app: DiaryApp) =>
    (app.isSelfDev ? 2 : 0) +
    (getReviewCountByAppId(app.id) > 0 ? 3 : 0) +
    (app.features.length >= 4 ? 1 : 0) +
    (app.urlOfficial ? 1 : 0);

  const fallback = PUBLISHED_DIGITAL_DIARIES.filter((app) => !pickedIds.has(app.id)).sort(
    (a, b) => {
      const scoreDiff = fallbackScore(b) - fallbackScore(a);
      if (scoreDiff !== 0) return scoreDiff;
      const dateDiff = b.lastVerified.localeCompare(a.lastVerified);
      if (dateDiff !== 0) return dateDiff;
      return a.name.localeCompare(b.name, 'ja');
    }
  );

  return [...selected, ...fallback.slice(0, limit - selected.length)];
}

export function getRelatedDiaries(target: DiaryApp, limit = 3): DiaryApp[] {
  const mainSet = new Set(target.mainTypes);
  const inputSet = new Set(target.inputStyles);

  return PUBLISHED_DIGITAL_DIARIES.filter((app) => app.id !== target.id)
    .map((app) => {
      let score = 0;
      for (const t of app.mainTypes) {
        if (mainSet.has(t)) score += 2;
      }
      for (const s of app.inputStyles) {
        if (inputSet.has(s)) score += 1;
      }
      return { app, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.app.lastVerified.localeCompare(a.app.lastVerified);
    })
    .slice(0, limit)
    .map((entry) => entry.app);
}

/**
 * 将来 Cloudflare D1 API へ差し替えるための接続口（v1.0 は静的 No-op）。
 */
export const staticEngagementClient: EngagementClient = {
  fetchStats: async () => ({}),
  submitVote: async () => ({ ok: false, likes: 0 }),
};

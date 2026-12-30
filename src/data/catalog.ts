import diariesJson from './diaries.json';
import reviewsJson from './reviews.json';
import type { DiaryApp, ReviewLink } from '../types/diary';
import type { EngagementClient } from '../types/engagement';

const ALL_DIARIES = diariesJson as DiaryApp[];
const ALL_REVIEWS = reviewsJson as ReviewLink[];

/**
 * v1.0 はデジタル日記（medium === "digital"）かつ公開済みのみを表示対象とする。
 * 将来「紙日記（paper）」タブを追加する際は ALL_DIARIES.filter(...) を拡張する。
 */
export const PUBLISHED_DIGITAL_DIARIES: DiaryApp[] = ALL_DIARIES.filter(
  (app) => app.status === 'published' && app.medium === 'digital'
);

export function getDiaryById(id: string): DiaryApp | undefined {
  return PUBLISHED_DIGITAL_DIARIES.find((app) => app.id === id);
}

export function getFeaturedDiaries(limit = 4): DiaryApp[] {
  const candidates = PUBLISHED_DIGITAL_DIARIES.filter(
    (app) => app.isFeatured || Boolean(app.reviewMarkdown)
  );
  // 実機レビューありを先頭側に軽く優先しつつ、更新日順を維持
  candidates.sort((a, b) => {
    const revA = a.reviewMarkdown ? 1 : 0;
    const revB = b.reviewMarkdown ? 1 : 0;
    if (revB !== revA) return revB - revA;
    return b.lastVerified.localeCompare(a.lastVerified);
  });
  return candidates.slice(0, limit);
}

export function getReviewsByAppId(appId: string, limit = 5): ReviewLink[] {
  return ALL_REVIEWS.filter((review) => review.appId === appId).slice(0, limit);
}

export function getReviewCountByAppId(appId: string): number {
  return ALL_REVIEWS.filter((review) => review.appId === appId).length;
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

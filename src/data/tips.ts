import tipsJson from './diary/tips.json';
import type { DiaryTipItem, TipCategory } from '../types/diary';

const ALL_TIPS = tipsJson as DiaryTipItem[];

export const TIP_CATEGORY_TABS: ReadonlyArray<'すべて' | TipCategory> = [
  'すべて',
  '続かない対策',
  '何を書くか・型',
  '振り返り・AI活用',
  '心の整理・ジャーナリング',
  '選び方',
];

// ビルド時（scripts/csv-to-json.mjs）で INCLUDE_DRAFT に応じて draft の含有を制御する
export const VISIBLE_TIPS: DiaryTipItem[] = ALL_TIPS.filter(
  (item) => item.status === 'published' || item.status === 'draft'
);

export const ALL_TIP_TAGS: string[] = (() => {
  const counts = new Map<string, number>();
  for (const item of VISIBLE_TIPS) {
    for (const tag of item.tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0].localeCompare(b[0], 'ja');
    })
    .map(([tag]) => tag);
})();

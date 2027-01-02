import { EMPTY_FILTER_STATE, QUIZ_QUESTIONS } from '../config/taxonomy';
import type { CatalogFilterState, DiaryApp, SortOption } from '../types/diary';

function matchesAny(values: string[], selected: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.some((item) => values.includes(item));
}

function matchesAll(values: string[], selected: string[]): boolean {
  if (selected.length === 0) return true;
  return selected.every((item) => values.includes(item));
}

function buildSearchableText(app: DiaryApp): string {
  return [
    app.name,
    app.developer,
    app.origin,
    app.summary,
    ...app.mainTypes,
    ...app.inputStyles,
    ...app.platforms,
    ...app.storage,
    ...app.exportFormats,
    ...app.features,
    ...app.pricing,
    app.priceDetail ?? '',
    app.paidFeatures ?? '',
    app.accountRequired,
  ]
    .join(' ')
    .toLowerCase();
}

export function filterApps(apps: DiaryApp[], state: CatalogFilterState): DiaryApp[] {
  const tokens = state.q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  return apps.filter((app) => {
    if (tokens.length > 0) {
      const haystack = buildSearchableText(app);
      if (!tokens.every((token) => haystack.includes(token))) {
        return false;
      }
    }

    if (state.mediumFilter !== 'all' && app.medium !== state.mediumFilter) return false;
    if (state.origin && app.origin !== state.origin) return false;
    if (!matchesAny(app.mainTypes, state.mainTypes)) return false;
    if (!matchesAny(app.inputStyles, state.inputStyles)) return false;
    if (!matchesAny(app.platforms, state.platforms)) return false;
    if (!matchesAny(app.storage, state.storage)) return false;
    if (!matchesAny(app.exportFormats, state.exportFormats)) return false;
    // こだわり機能は「すべて満たす（AND）」で絞り込む
    if (!matchesAll(app.features, state.features)) return false;
    if (!matchesAny(app.pricing, state.pricing)) return false;

    if (state.noAccountOnly && app.accountRequired !== '不要') return false;
    if (state.indieOnly && !app.isIndie) return false;

    return true;
  });
}

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function sortApps(
  apps: DiaryApp[],
  sort: SortOption,
  omikujiSeed: number
): DiaryApp[] {
  const copy = [...apps];

  if (sort === 'name') {
    return copy.sort((a, b) => a.name.localeCompare(b.name, 'ja'));
  }

  if (sort === 'omikuji') {
    const rand = seededRandom(omikujiSeed);
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, 3);
  }

  return copy.sort((a, b) => {
    const diff = b.lastVerified.localeCompare(a.lastVerified);
    if (diff !== 0) return diff;
    return a.name.localeCompare(b.name, 'ja');
  });
}

export function countActiveFilters(state: CatalogFilterState): number {
  return (
    (state.mediumFilter !== 'all' ? 1 : 0) +
    (state.origin ? 1 : 0) +
    state.mainTypes.length +
    state.inputStyles.length +
    state.platforms.length +
    state.storage.length +
    state.exportFormats.length +
    state.features.length +
    state.pricing.length +
    (state.noAccountOnly ? 1 : 0) +
    (state.indieOnly ? 1 : 0)
  );
}

export function mergeUnique(a: string[] = [], b: string[] = []): string[] {
  return Array.from(new Set([...a, ...b]));
}

export function buildFilterFromQuizAnswers(
  answers: Partial<Record<'q1' | 'q2' | 'q3', string>>
): CatalogFilterState {
  let next: CatalogFilterState = {
    ...EMPTY_FILTER_STATE,
    fromQuiz: true,
  };

  for (const question of QUIZ_QUESTIONS) {
    const selectedId = answers[question.id];
    if (!selectedId) continue;
    const option = question.options.find((opt) => opt.id === selectedId);
    if (!option) continue;

    const patch = option.patch;
    next = {
      ...next,
      mainTypes: mergeUnique(next.mainTypes, patch.mainTypes),
      inputStyles: mergeUnique(next.inputStyles, patch.inputStyles),
      platforms: mergeUnique(next.platforms, patch.platforms),
      storage: mergeUnique(next.storage, patch.storage),
      exportFormats: mergeUnique(next.exportFormats, patch.exportFormats),
      features: mergeUnique(next.features, patch.features),
      pricing: mergeUnique(next.pricing, patch.pricing),
      noAccountOnly: next.noAccountOnly || Boolean(patch.noAccountOnly),
      indieOnly: next.indieOnly || Boolean(patch.indieOnly),
    };
  }

  return next;
}

export interface ActiveChip {
  key: string;
  label: string;
  remove: (prev: CatalogFilterState) => CatalogFilterState;
}

export function getActiveFilterChips(state: CatalogFilterState): ActiveChip[] {
  const chips: ActiveChip[] = [];

  if (state.q.trim()) {
    chips.push({
      key: `q:${state.q}`,
      label: `検索: ${state.q.trim()}`,
      remove: (prev) => ({ ...prev, q: '' }),
    });
  }

  if (state.mediumFilter !== 'all') {
    chips.push({
      key: `medium:${state.mediumFilter}`,
      label: state.mediumFilter === 'general' ? '形式: 汎用ツール' : '形式: 日記専用アプリ',
      remove: (prev) => ({ ...prev, mediumFilter: 'all' }),
    });
  }

  if (state.origin) {
    chips.push({
      key: `origin:${state.origin}`,
      label: `地域: ${state.origin}`,
      remove: (prev) => ({ ...prev, origin: '' }),
    });
  }

  const pushArrayChips = (
    field:
      | 'mainTypes'
      | 'inputStyles'
      | 'platforms'
      | 'storage'
      | 'exportFormats'
      | 'features'
      | 'pricing',
    prefix: string
  ) => {
    for (const value of state[field]) {
      chips.push({
        key: `${field}:${value}`,
        label: `${prefix}: ${value}`,
        remove: (prev) => ({
          ...prev,
          [field]: prev[field].filter((item) => item !== value),
        }),
      });
    }
  };

  pushArrayChips('mainTypes', '特徴');
  pushArrayChips('inputStyles', '入力');
  pushArrayChips('platforms', 'OS');
  pushArrayChips('storage', '保存先');
  pushArrayChips('exportFormats', '出力DL');
  pushArrayChips('features', '機能');
  pushArrayChips('pricing', '料金');

  if (state.noAccountOnly) {
    chips.push({
      key: 'noAccount',
      label: 'アカウント不要のみ',
      remove: (prev) => ({ ...prev, noAccountOnly: false }),
    });
  }

  if (state.indieOnly) {
    chips.push({
      key: 'indie',
      label: '個人開発のみ',
      remove: (prev) => ({ ...prev, indieOnly: false }),
    });
  }

  return chips;
}

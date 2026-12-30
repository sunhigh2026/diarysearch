import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EMPTY_FILTER_STATE } from '../config/taxonomy';
import type { CatalogFilterState, DiaryApp, OriginFilter, SortOption } from '../types/diary';
import { countActiveFilters, filterApps, sortApps } from '../utils/filterApps';

export type ArrayFilterKey =
  | 'mainTypes'
  | 'inputStyles'
  | 'platforms'
  | 'storage'
  | 'exportFormats'
  | 'features'
  | 'pricing';

const VALID_SORTS: SortOption[] = ['updated', 'name', 'omikuji'];
const VALID_ORIGINS: OriginFilter[] = ['日本発', '海外製'];

function readList(params: URLSearchParams, key: string): string[] {
  const values = params
    .getAll(key)
    .flatMap((v) => v.split(','))
    .map((v) => v.trim())
    .filter(Boolean);
  return Array.from(new Set(values));
}

function parseFiltersFromParams(params: URLSearchParams): CatalogFilterState {
  const rawSort = params.get('sort');
  const sort: SortOption = VALID_SORTS.includes(rawSort as SortOption)
    ? (rawSort as SortOption)
    : 'updated';

  const rawOrigin = params.get('origin') ?? '';
  const origin: OriginFilter = VALID_ORIGINS.includes(rawOrigin as OriginFilter)
    ? (rawOrigin as OriginFilter)
    : '';

  return {
    q: params.get('q') ?? '',
    origin,
    mainTypes: readList(params, 'type'),
    inputStyles: readList(params, 'input'),
    platforms: readList(params, 'os'),
    storage: readList(params, 'storage'),
    exportFormats: readList(params, 'export'),
    features: readList(params, 'feature'),
    pricing: readList(params, 'price'),
    noAccountOnly: params.get('noAccount') === '1',
    indieOnly: params.get('indie') === '1',
    sort,
    fromQuiz: params.get('quiz') === '1',
  };
}

function serializeFiltersToParams(state: CatalogFilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.q.trim()) params.set('q', state.q.trim());
  if (state.origin) params.set('origin', state.origin);
  for (const item of state.mainTypes) params.append('type', item);
  for (const item of state.inputStyles) params.append('input', item);
  for (const item of state.platforms) params.append('os', item);
  for (const item of state.storage) params.append('storage', item);
  for (const item of state.exportFormats) params.append('export', item);
  for (const item of state.features) params.append('feature', item);
  for (const item of state.pricing) params.append('price', item);
  if (state.noAccountOnly) params.set('noAccount', '1');
  if (state.indieOnly) params.set('indie', '1');
  if (state.sort !== 'updated') params.set('sort', state.sort);
  if (state.fromQuiz) params.set('quiz', '1');
  return params;
}

export function useCatalogFilters(allApps: DiaryApp[]) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [omikujiSeed, setOmikujiSeed] = useState(() => Date.now());

  const filters = useMemo(() => parseFiltersFromParams(searchParams), [searchParams]);

  const applyFilters = useCallback(
    (next: CatalogFilterState) => {
      setSearchParams(serializeFiltersToParams(next), { replace: true });
    },
    [setSearchParams]
  );

  const updateFilters = useCallback(
    (updater: (prev: CatalogFilterState) => CatalogFilterState) => {
      const next = updater(parseFiltersFromParams(searchParams));
      setSearchParams(serializeFiltersToParams(next), { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const setQuery = useCallback(
    (q: string) => {
      updateFilters((prev) => ({ ...prev, q, fromQuiz: false }));
    },
    [updateFilters]
  );

  const setOrigin = useCallback(
    (origin: OriginFilter) => {
      updateFilters((prev) => ({ ...prev, origin, fromQuiz: false }));
    },
    [updateFilters]
  );

  const toggleArrayFilter = useCallback(
    (key: ArrayFilterKey, value: string) => {
      updateFilters((prev) => {
        const exists = prev[key].includes(value);
        const nextList = exists
          ? prev[key].filter((item) => item !== value)
          : [...prev[key], value];
        return { ...prev, [key]: nextList, fromQuiz: false };
      });
    },
    [updateFilters]
  );

  const toggleBooleanFilter = useCallback(
    (key: 'noAccountOnly' | 'indieOnly') => {
      updateFilters((prev) => ({ ...prev, [key]: !prev[key], fromQuiz: false }));
    },
    [updateFilters]
  );

  const setSort = useCallback(
    (sort: SortOption) => {
      if (sort === 'omikuji') {
        setOmikujiSeed(Date.now() + Math.floor(Math.random() * 10000));
      }
      updateFilters((prev) => ({ ...prev, sort }));
    },
    [updateFilters]
  );

  const rerollOmikuji = useCallback(() => {
    setOmikujiSeed((prev) => prev + 7919 + Math.floor(Math.random() * 1000));
  }, []);

  const resetFilters = useCallback(() => {
    setSearchParams(serializeFiltersToParams(EMPTY_FILTER_STATE), { replace: true });
  }, [setSearchParams]);

  const filteredApps = useMemo(() => filterApps(allApps, filters), [allApps, filters]);
  const visibleApps = useMemo(
    () => sortApps(filteredApps, filters.sort, omikujiSeed),
    [filteredApps, filters.sort, omikujiSeed]
  );
  const activeFilterCount = useMemo(() => countActiveFilters(filters), [filters]);

  return {
    filters,
    filteredApps,
    visibleApps,
    activeFilterCount,
    applyFilters,
    updateFilters,
    setQuery,
    setOrigin,
    toggleArrayFilter,
    toggleBooleanFilter,
    setSort,
    rerollOmikuji,
    resetFilters,
  };
}

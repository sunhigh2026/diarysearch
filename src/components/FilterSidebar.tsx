import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  EXPORT_FORMATS,
  FEATURES,
  INPUT_STYLES,
  MAIN_TYPES,
  ORIGIN_FILTER_OPTIONS,
  PLATFORMS,
  PRICING_OPTIONS,
  STORAGE_OPTIONS,
} from '../config/taxonomy';
import type { ArrayFilterKey } from '../hooks/useCatalogFilters';
import type { CatalogFilterState, OriginFilter } from '../types/diary';

interface FilterGroupConfig {
  key: ArrayFilterKey;
  title: string;
  options: readonly string[];
  modeNote?: string;
  defaultOpen?: boolean;
}

const FILTER_GROUPS: FilterGroupConfig[] = [
  { key: 'mainTypes', title: '特徴・タグ', options: MAIN_TYPES, defaultOpen: true },
  { key: 'inputStyles', title: '入力スタイル', options: INPUT_STYLES, defaultOpen: true },
  { key: 'platforms', title: '対応OS', options: PLATFORMS, defaultOpen: true },
  { key: 'exportFormats', title: 'データ出力・DL', options: EXPORT_FORMATS, defaultOpen: true },
  { key: 'storage', title: 'データ保存先', options: STORAGE_OPTIONS, defaultOpen: false },
  {
    key: 'features',
    title: 'こだわり機能',
    options: FEATURES,
    modeNote: 'すべて満たす',
    defaultOpen: false,
  },
  { key: 'pricing', title: '料金体系', options: PRICING_OPTIONS, defaultOpen: true },
];

interface FilterContentProps {
  filters: CatalogFilterState;
  activeCount: number;
  onSetOrigin: (origin: OriginFilter) => void;
  onToggleArray: (key: ArrayFilterKey, value: string) => void;
  onToggleBool: (key: 'noAccountOnly' | 'indieOnly') => void;
  onReset: () => void;
}

function FilterGroups({
  filters,
  activeCount,
  onSetOrigin,
  onToggleArray,
  onToggleBool,
  onReset,
}: FilterContentProps) {
  const [openMap, setOpenMap] = useState<Record<ArrayFilterKey, boolean>>(() => {
    const initial = {} as Record<ArrayFilterKey, boolean>;
    for (const g of FILTER_GROUPS) {
      initial[g.key] = Boolean(g.defaultOpen) || filters[g.key].length > 0;
    }
    return initial;
  });

  const toggleGroup = (key: ArrayFilterKey) => {
    setOpenMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
          <SlidersHorizontal className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
          <span>詳細絞り込み</span>
          {activeCount > 0 && (
            <span className="font-num rounded-[var(--r-chip)] bg-[var(--accent-soft)] px-2 py-1 text-[13px] font-semibold leading-[1.3] text-[var(--accent)]">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 border-0 bg-transparent text-[13px] font-medium leading-[1.3] text-[var(--ink-3)] transition-colors hover:text-[var(--accent)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            クリア
          </button>
        )}
      </div>

      {/* Origin filter */}
      <div>
        <p className="mb-2 text-[13px] font-semibold leading-[1.3] text-[var(--ink-2)]">
          開発元地域
        </p>
        <div
          className="flex flex-wrap items-center gap-1 rounded-[var(--r-btn)] bg-[var(--paper)] p-1"
          role="group"
          aria-label="開発元地域"
        >
          {ORIGIN_FILTER_OPTIONS.map((opt) => {
            const active = filters.origin === opt.value;
            return (
              <button
                key={opt.value || 'all'}
                type="button"
                id={`filter-origin-${opt.value || 'all'}`}
                aria-pressed={active}
                onClick={() => onSetOrigin(opt.value)}
                className={`whitespace-nowrap rounded-[var(--r-btn)] border-0 px-2 py-2 text-[13px] font-medium leading-[1.3] transition-colors grow ${
                  active
                    ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                    : 'bg-transparent text-[var(--ink-2)] hover:text-[var(--ink)]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick boolean switches */}
      <div className="space-y-2">
        <label className="flex cursor-pointer items-center justify-between gap-2 rounded-[var(--r-btn)] bg-[var(--paper)] px-4 py-3 text-[13px] leading-[1.3] text-[var(--ink)]">
          <span className="font-medium">アカウント不要のみ</span>
          <input
            type="checkbox"
            id="filter-no-account"
            checked={filters.noAccountOnly}
            onChange={() => onToggleBool('noAccountOnly')}
            className="h-4 w-4 accent-[var(--accent)]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-2 rounded-[var(--r-btn)] bg-[var(--paper)] px-4 py-3 text-[13px] leading-[1.3] text-[var(--ink)]">
          <span className="font-medium">個人開発のみ</span>
          <input
            type="checkbox"
            id="filter-indie"
            checked={filters.indieOnly}
            onChange={() => onToggleBool('indieOnly')}
            className="h-4 w-4 accent-[var(--accent)]"
          />
        </label>
      </div>

      {/* Multi-select taxonomy groups */}
      <div className="space-y-5">
        {FILTER_GROUPS.map((group) => {
          const isOpen = openMap[group.key] || filters[group.key].length > 0;
          const selectedCount = filters[group.key].length;

          return (
            <div key={group.key}>
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-2 border-0 bg-transparent text-left"
              >
                <span className="flex flex-wrap items-center gap-2 text-[13px] font-semibold leading-[1.3] text-[var(--ink)]">
                  {group.title}
                  {group.modeNote && (
                    <span className="font-normal text-[var(--ink-3)]">
                      {group.modeNote}
                    </span>
                  )}
                  {selectedCount > 0 && (
                    <span className="font-num font-semibold text-[var(--accent)]">
                      ({selectedCount})
                    </span>
                  )}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.options.map((opt) => {
                    const checked = filters[group.key].includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => onToggleArray(group.key, opt)}
                        className={`rounded-[var(--r-chip)] border-0 px-3 py-1 text-[13px] font-medium leading-[1.3] transition-colors ${
                          checked
                            ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                            : 'bg-[var(--paper)] text-[var(--ink-2)] hover:bg-[var(--accent-soft)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface FilterSidebarProps extends FilterContentProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
  matchedCount: number;
}

export function FilterSidebar({
  mobileOpen,
  onCloseMobile,
  matchedCount,
  ...props
}: FilterSidebarProps) {
  return (
    <>
      <aside
        aria-label="絞り込みフィルター"
        className="hidden lg:block lg:w-72 lg:shrink-0"
      >
        <div className="subtle-scroll sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-[var(--r-card)] bg-[var(--card)] p-6 shadow-[var(--shadow)]">
          <FilterGroups {...props} />
        </div>
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="絞り込み条件"
        >
          <button
            type="button"
            className="flex-1 bg-[var(--ink)]/35 backdrop-blur-[2px]"
            aria-label="絞り込みパネルを閉じる"
            onClick={onCloseMobile}
          />
          <div className="flex h-full w-full max-w-xs flex-col bg-[var(--paper)] shadow-[var(--shadow)]">
            <div className="flex items-center justify-between bg-[var(--card)] px-5 py-4">
              <span className="text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
                条件を絞り込む
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--r-btn)] border-0 bg-transparent text-[var(--ink-2)] hover:bg-[var(--paper)] hover:text-[var(--ink)]"
                aria-label="閉じる"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="subtle-scroll flex-1 overflow-y-auto p-5">
              <FilterGroups {...props} />
            </div>
            <div className="bg-[var(--card)] p-4">
              <button
                type="button"
                onClick={onCloseMobile}
                className="font-num w-full rounded-[var(--r-btn)] bg-[var(--accent)] py-3 text-[16px] font-semibold leading-[1.3] text-white transition-opacity hover:opacity-90"
              >
                {matchedCount}件の結果を見る
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

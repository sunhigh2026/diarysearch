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
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
          <SlidersHorizontal className="h-4 w-4 text-zinc-500" aria-hidden="true" />
          <span>詳細絞り込み</span>
          {activeCount > 0 && (
            <span className="font-num rounded-full bg-zinc-950 px-2 py-0.5 text-[11px] font-semibold text-white">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            クリア
          </button>
        )}
      </div>

      {/* Origin filter */}
      <div>
        <p className="mb-2 text-xs font-medium text-zinc-500">開発元地域</p>
        <div
          className="flex flex-wrap gap-1 rounded-xl border border-zinc-200/80 bg-zinc-100 p-1"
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
                className={`grow whitespace-nowrap rounded-lg px-2 py-1.5 text-[11px] font-medium transition-all ${
                  active
                    ? 'bg-zinc-950 text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-white/70 hover:text-zinc-950'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick boolean switches */}
      <div className="divide-y divide-zinc-100 rounded-xl border border-zinc-200/80 bg-white px-3.5 py-1">
        <label className="flex cursor-pointer items-center justify-between gap-2 py-2.5 text-[13px] text-zinc-900">
          <span className="font-medium">アカウント不要のみ</span>
          <input
            type="checkbox"
            id="filter-no-account"
            checked={filters.noAccountOnly}
            onChange={() => onToggleBool('noAccountOnly')}
            className="h-4 w-4 rounded border-zinc-300 accent-zinc-950"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-2 py-2.5 text-[13px] text-zinc-900">
          <span className="font-medium">個人開発のみ</span>
          <input
            type="checkbox"
            id="filter-indie"
            checked={filters.indieOnly}
            onChange={() => onToggleBool('indieOnly')}
            className="h-4 w-4 rounded border-zinc-300 accent-zinc-950"
          />
        </label>
      </div>

      {/* Multi-select taxonomy groups */}
      <div className="divide-y divide-zinc-200/70">
        {FILTER_GROUPS.map((group) => {
          const isOpen = openMap[group.key] || filters[group.key].length > 0;
          const selectedCount = filters[group.key].length;

          return (
            <div key={group.key} className="py-3.5 first:pt-1">
              <button
                type="button"
                onClick={() => toggleGroup(group.key)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-2 text-left"
              >
                <span className="flex items-center gap-1.5 text-[13px] font-semibold text-zinc-900">
                  {group.title}
                  {group.modeNote && (
                    <span className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                      {group.modeNote}
                    </span>
                  )}
                  {selectedCount > 0 && (
                    <span className="font-num rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                      {selectedCount}
                    </span>
                  )}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.options.map((opt) => {
                    const checked = filters[group.key].includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => onToggleArray(group.key, opt)}
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-zinc-950 bg-zinc-950 text-white'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-400 hover:text-zinc-950'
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
        <div className="subtle-scroll sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] p-5">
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
            className="flex-1 bg-zinc-950/35 backdrop-blur-[2px]"
            aria-label="絞り込みパネルを閉じる"
            onClick={onCloseMobile}
          />
          <div className="flex h-full w-full max-w-xs flex-col border-l border-zinc-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
              <span className="text-sm font-semibold text-zinc-950">条件を絞り込む</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                aria-label="閉じる"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="subtle-scroll flex-1 overflow-y-auto bg-[#FAFAFA] p-5">
              <FilterGroups {...props} />
            </div>
            <div className="border-t border-zinc-200/80 bg-white p-4">
              <button
                type="button"
                onClick={onCloseMobile}
                className="font-num w-full rounded-xl bg-zinc-950 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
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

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
        <div className="flex items-center gap-2 text-sm font-bold text-[#24201B]">
          <SlidersHorizontal className="h-4 w-4 text-[#C85A32]" aria-hidden="true" />
          <span>詳細絞り込み</span>
          {activeCount > 0 && (
            <span className="font-num rounded-full bg-[#C85A32] px-2 py-0.5 text-[11px] font-bold text-white">
              {activeCount}
            </span>
          )}
        </div>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#AE4924] hover:underline"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            クリア
          </button>
        )}
      </div>

      {/* Origin filter (すべて / 日本発のみ / 海外製のみ) */}
      <div>
        <p className="mb-2 text-xs font-bold text-[#5C544B]">開発元地域</p>
        <div
          className="grid grid-cols-3 gap-1 rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] p-1"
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
                className={`rounded-lg px-1.5 py-1.5 text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-[#24201B] text-white shadow-xs'
                    : 'text-[#5C544B] hover:bg-white hover:text-[#24201B]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick boolean switches */}
      <div className="space-y-2 rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2] p-3">
        <label className="flex cursor-pointer items-center justify-between gap-2 text-sm text-[#24201B]">
          <span className="font-medium">アカウント不要のみ</span>
          <input
            type="checkbox"
            id="filter-no-account"
            checked={filters.noAccountOnly}
            onChange={() => onToggleBool('noAccountOnly')}
            className="h-4 w-4 rounded border-[#D4C8B4] accent-[#2F6F5E]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between gap-2 border-t border-[#EAE3D7] pt-2 text-sm text-[#24201B]">
          <span className="font-medium">個人開発のみ</span>
          <input
            type="checkbox"
            id="filter-indie"
            checked={filters.indieOnly}
            onChange={() => onToggleBool('indieOnly')}
            className="h-4 w-4 rounded border-[#D4C8B4] accent-[#2F6F5E]"
          />
        </label>
      </div>

      {/* Multi-select taxonomy groups */}
      <div className="divide-y divide-[#EAE3D7]">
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
                <span className="flex items-center gap-1.5 text-sm font-bold text-[#24201B]">
                  {group.title}
                  {group.modeNote && (
                    <span className="rounded bg-[#F3EDE3] px-1.5 py-0.5 text-[10px] font-medium text-[#8A8075]">
                      {group.modeNote}
                    </span>
                  )}
                  {selectedCount > 0 && (
                    <span className="font-num rounded-full bg-[#FCEEE8] px-1.5 py-0.5 text-[10px] font-bold text-[#AE4924]">
                      {selectedCount}
                    </span>
                  )}
                </span>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-[#8A8075]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#8A8075]" aria-hidden="true" />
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
                        className={`rounded-full border px-2.5 py-1 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-[#C85A32] bg-[#C85A32] text-white'
                            : 'border-[#E6DFD3] bg-[#FAF7F2] text-[#5C544B] hover:border-[#D4C8B4] hover:bg-white'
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
        <div className="subtle-scroll sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-[#E6DFD3] bg-white p-5 shadow-xs">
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
            className="flex-1 bg-[#24201B]/45 backdrop-blur-[1px]"
            aria-label="絞り込みパネルを閉じる"
            onClick={onCloseMobile}
          />
          <div className="flex h-full w-full max-w-xs flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6DFD3] px-5 py-4">
              <span className="text-base font-bold text-[#24201B]">条件を絞り込む</span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EDE3] text-[#24201B]"
                aria-label="閉じる"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="subtle-scroll flex-1 overflow-y-auto p-5">
              <FilterGroups {...props} />
            </div>
            <div className="border-t border-[#E6DFD3] bg-[#FAF7F2] p-4">
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-full rounded-xl bg-[#24201B] py-3 text-sm font-bold text-white"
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

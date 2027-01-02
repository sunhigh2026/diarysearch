import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Dices,
  RotateCcw,
  Search,
  Share2,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AppCard } from '../components/AppCard';
import { FeaturedSection } from '../components/FeaturedSection';
import { FilterSidebar } from '../components/FilterSidebar';
import { QuizSection } from '../components/QuizSection';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { MEDIUM_FILTER_OPTIONS } from '../config/taxonomy';
import { getFeaturedDiaries, PUBLISHED_DIGITAL_DIARIES } from '../data/catalog';
import { useCatalogFilters } from '../hooks/useCatalogFilters';
import type { CatalogFilterState, MediumFilter, SortOption } from '../types/diary';
import { getActiveFilterChips } from '../utils/filterApps';

export function DiaryCatalogPage() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const featuredApps = useMemo(() => getFeaturedDiaries(4), []);
  const {
    filters,
    filteredApps,
    visibleApps,
    activeFilterCount,
    applyFilters,
    updateFilters,
    setQuery,
    setMediumFilter,
    setOrigin,
    toggleArrayFilter,
    toggleBooleanFilter,
    setSort,
    rerollOmikuji,
    resetFilters,
  } = useCatalogFilters(PUBLISHED_DIGITAL_DIARIES);

  const activeChips = useMemo(() => getActiveFilterChips(filters), [filters]);

  const mediumCounts = useMemo(() => {
    const digital = PUBLISHED_DIGITAL_DIARIES.filter((a) => a.medium === 'digital').length;
    const general = PUBLISHED_DIGITAL_DIARIES.filter((a) => a.medium === 'general').length;
    return {
      all: PUBLISHED_DIGITAL_DIARIES.length,
      digital,
      general,
    };
  }, []);

  useEffect(() => {
    if (!copiedUrl) return;
    const timer = window.setTimeout(() => setCopiedUrl(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copiedUrl]);

  const scrollToCatalog = () => {
    const target = document.getElementById('catalog');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuizComplete = (nextFilters: CatalogFilterState) => {
    applyFilters(nextFilters);
    window.setTimeout(scrollToCatalog, 80);
  };

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
    } catch {
      setCopiedUrl(false);
    }
  };

  const itemListJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: '日記アプリコンシェルジュ',
      url: `${SITE_CONFIG.siteUrl}/diary`,
      numberOfItems: PUBLISHED_DIGITAL_DIARIES.length,
      itemListElement: PUBLISHED_DIGITAL_DIARIES.map((app, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: app.name,
        url: `${SITE_CONFIG.siteUrl}/diary/${app.id}`,
      })),
    }),
    []
  );

  return (
    <>
      <SeoHead
        title={`日記アプリコンシェルジュ｜${SITE_CONFIG.siteName}`}
        description="日記専用アプリに加え、Notion・Obsidianなど汎用ツールの日記運用や続け方Tipsもあわせて整理している検索・比較図鑑。30秒タイプ診断と横並び比較機能付き。"
        path="/diary"
        jsonLd={itemListJsonLd}
      />

      {/* Clean Hero with radial-faded dot grid */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white">
        <div
          className="hero-grid-bg pointer-events-none absolute inset-0 opacity-65"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="パンくずリスト" className="mb-5 flex items-center gap-2 text-xs text-zinc-500">
            <Link to="/" className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950">
              <ArrowLeft className="h-3 w-3" aria-hidden="true" />
              総合トップ
            </Link>
            <span className="text-zinc-300">/</span>
            <span className="font-medium text-zinc-900">日記アプリコンシェルジュ</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold leading-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              日記アプリコンシェルジュ
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              日記専用アプリに加え、Notion・Obsidianなど汎用ツールの日記運用や続け方Tipsもあわせて整理しています。開発元地域・入力スタイル・データ出力・料金などの条件から、続けやすい一冊を比較できます。
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#quiz"
                id="diary-cta-quiz"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800"
              >
                30秒タイプ診断をする
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#catalog"
                id="diary-cta-catalog"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-50"
              >
                一覧から絞り込む
              </a>
            </div>

            <dl className="mt-8 inline-flex flex-wrap items-center divide-x divide-zinc-200 border-t border-zinc-200/80 pt-5 text-sm">
              <div className="pr-6">
                <dt className="text-[11px] font-medium text-zinc-500">掲載中のアプリ・ツール</dt>
                <dd className="font-num mt-0.5 text-xl font-semibold text-zinc-950">
                  {PUBLISHED_DIGITAL_DIARIES.length}
                  <span className="ml-1 text-xs font-normal text-zinc-500">件</span>
                </dd>
              </div>
              <div className="px-6">
                <dt className="text-[11px] font-medium text-zinc-500">絞り込み軸</dt>
                <dd className="font-num mt-0.5 text-xl font-semibold text-zinc-950">
                  11<span className="ml-1 text-xs font-normal text-zinc-500">軸＋検索</span>
                </dd>
              </div>
              <div className="pl-6">
                <dt className="text-[11px] font-medium text-zinc-500">横並び比較</dt>
                <dd className="font-num mt-0.5 text-xl font-semibold text-zinc-950">
                  最大3<span className="ml-1 text-xs font-normal text-zinc-500">件</span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Featured Spotlight */}
      <FeaturedSection apps={featuredApps} />

      {/* 30-second diagnostic quiz */}
      <QuizSection
        onComplete={handleQuizComplete}
        onResetQuiz={resetFilters}
        isQuizApplied={filters.fromQuiz}
        matchedCount={filteredApps.length}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotId="diary-mid" className="my-4" />
        <Link
          to="/diary/tips"
          id="diary-tips-banner"
          className="group mt-2 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200/80 bg-[#FAFAFA] px-4 py-3 text-xs text-zinc-700 transition-colors hover:border-zinc-400 hover:bg-white sm:text-[13px]"
        >
          <span>
            <span className="font-semibold text-zinc-950">続け方・書き方のヒント：</span>
            三日坊主対策やAI振り返りなど、日記Tips・コラムを見る
          </span>
          <ArrowRight
            className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-zinc-950"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Main Catalog */}
      <section
        id="catalog"
        aria-labelledby="catalog-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
              Catalog
            </p>
            <h2
              id="catalog-heading"
              className="font-display mt-1 text-2xl font-bold text-zinc-950 sm:text-3xl"
            >
              条件で探す日記アプリ・ツール一覧
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            ※ 運営者開発アプリ（Logpia）も他社と同じデザイン・基準で掲載しています
          </p>
        </div>

        {/* Medium switcher: すべて / 日記専用アプリ / 汎用ツール */}
        <div className="mb-5 flex flex-wrap items-center gap-2" role="tablist" aria-label="アプリ・ツールの形式で絞り込む">
          {MEDIUM_FILTER_OPTIONS.map((opt) => {
            const active = filters.mediumFilter === opt.value;
            const count = mediumCounts[opt.value as MediumFilter];
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                id={`medium-tab-${opt.value}`}
                aria-selected={active}
                onClick={() => setMediumFilter(opt.value as MediumFilter)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                  active
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
                }`}
              >
                <span>{opt.label}</span>
                <span
                  className={`font-num text-[11px] ${
                    active ? 'text-white/75' : 'text-zinc-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <FilterSidebar
            filters={filters}
            activeCount={activeFilterCount}
            onSetOrigin={setOrigin}
            onToggleArray={toggleArrayFilter}
            onToggleBool={toggleBooleanFilter}
            onReset={resetFilters}
            mobileOpen={mobileFilterOpen}
            onCloseMobile={() => setMobileFilterOpen(false)}
            matchedCount={filteredApps.length}
          />

          <div className="min-w-0 flex-1">
            {/* Search & sort toolbar */}
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-xs">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <div className="relative flex-1 rounded-xl border border-zinc-200 bg-white transition-all focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/5">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    id="catalog-search-input"
                    value={filters.q}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="アプリ名・開発者・機能・特徴で検索（例：日本発 Markdown）"
                    className="w-full rounded-xl bg-transparent py-2.5 pl-10 pr-4 text-sm text-zinc-950 placeholder:text-zinc-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    id="mobile-filter-open"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-50 lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                    絞り込み
                    {activeFilterCount > 0 && (
                      <span className="font-num rounded-full bg-zinc-950 px-1.5 py-0.5 text-[10px] text-white">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  <label className="sr-only" htmlFor="catalog-sort-select">
                    並び替え
                  </label>
                  <select
                    id="catalog-sort-select"
                    value={filters.sort}
                    onChange={(e) => setSort(e.target.value as SortOption)}
                    className="rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-medium text-zinc-900 transition-colors focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/5"
                  >
                    <option value="updated">更新日が新しい順</option>
                    <option value="name">名前順</option>
                    <option value="omikuji">おみくじ（ランダム3件）</option>
                  </select>

                  {filters.sort === 'omikuji' && (
                    <button
                      type="button"
                      id="omikuji-reroll"
                      onClick={rerollOmikuji}
                      className="inline-flex items-center gap-1 rounded-xl border border-blue-200 bg-blue-50 px-3 py-2.5 text-xs font-medium text-blue-700 transition-colors hover:bg-blue-100"
                    >
                      <Dices className="h-4 w-4" aria-hidden="true" />
                      もう一度ひく
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyShareUrl}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3 py-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-950"
                    title="現在の絞り込み条件URLをコピー"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                        <span className="text-blue-600">コピー済み</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                        条件をシェア
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
                <p className="font-num text-xs text-zinc-600 sm:text-sm">
                  {filters.fromQuiz && (
                    <span className="mr-1.5 rounded-md border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                      診断結果
                    </span>
                  )}
                  該当 <strong className="text-base font-semibold text-zinc-950">{filteredApps.length}</strong> 件
                  {filters.sort === 'omikuji' && filteredApps.length > 3 && (
                    <span className="ml-1.5 text-xs text-blue-600">（ランダム3件を表示中）</span>
                  )}
                </p>

                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => updateFilters(chip.remove)}
                    className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-800 transition-colors hover:border-zinc-300 hover:bg-zinc-200"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3 text-zinc-500" aria-hidden="true" />
                  </button>
                ))}

                {(activeChips.length > 0 || filters.fromQuiz) && (
                  <button
                    type="button"
                    id="catalog-reset-all"
                    onClick={resetFilters}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    すべてリセット
                  </button>
                )}
              </div>
            </div>

            {/* Cards Grid */}
            {visibleApps.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] px-6 py-16 text-center">
                <p className="text-base font-semibold text-zinc-950">
                  条件に一致するアプリ・ツールが見つかりませんでした
                </p>
                <p className="mt-2 text-sm text-zinc-500">
                  形式の切り替えやこだわり機能の条件を少し緩めるか、検索キーワードを変更してみてください。
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  絞り込みをリセットする
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {visibleApps.map((app) => (
                  <AppCard key={app.id} app={app} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

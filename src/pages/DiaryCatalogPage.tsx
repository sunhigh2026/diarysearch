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
import { DiarySubNav } from '../components/DiarySubNav';
import { FeaturedSection } from '../components/FeaturedSection';
import { FilterSidebar } from '../components/FilterSidebar';
import { QuizSection } from '../components/QuizSection';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { getFeaturedDiaries, PUBLISHED_DIGITAL_DIARIES } from '../data/catalog';
import { useCatalogFilters } from '../hooks/useCatalogFilters';
import type { CatalogFilterState, SortOption } from '../types/diary';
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
    setOrigin,
    toggleArrayFilter,
    toggleBooleanFilter,
    setSort,
    rerollOmikuji,
    resetFilters,
  } = useCatalogFilters(PUBLISHED_DIGITAL_DIARIES);

  const activeChips = useMemo(() => getActiveFilterChips(filters), [filters]);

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
        description="日本語UI対応のデジタル日記アプリ・Web日記サービスを、開発元地域・入力スタイル・データ出力・保存先・料金で比較できる検索図鑑。30秒タイプ診断と横並び比較機能付き。"
        path="/diary"
        jsonLd={itemListJsonLd}
      />

      <DiarySubNav />

      {/* Warm Editorial Hero on --paper (no borders, no grid) */}
      <section className="bg-[var(--paper)]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <nav
            aria-label="パンくずリスト"
            className="mb-6 flex items-center gap-2 text-[13px] leading-[1.3] text-[var(--ink-3)]"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              総合トップ
            </Link>
            <span>/</span>
            <span className="font-medium text-[var(--ink-2)]">日記アプリコンシェルジュ</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-display text-[36px] font-bold leading-[1.3] text-[var(--ink)]">
              日記アプリコンシェルジュ
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.75] text-[var(--ink-2)]">
              日本語UI対応のデジタル日記アプリ・Web日記サービスだけを厳選（汎用ノートや手書きPDF手帳は除外）。開発元地域・入力スタイル・データ出力・料金などの条件から、続けやすい一冊を比較できます。
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {/* THE ONE solid filled CTA button on this page */}
              <a
                href="#quiz"
                id="diary-cta-quiz"
                className="group inline-flex items-center gap-2 rounded-[var(--r-btn)] bg-[var(--accent)] px-6 py-3 text-[16px] font-semibold leading-[1.3] text-white transition-opacity hover:opacity-90"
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
                className="inline-flex items-center gap-2 rounded-[var(--r-btn)] bg-transparent px-4 py-3 text-[16px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
              >
                一覧から絞り込む
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap items-center gap-8">
              <div>
                <dt className="text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
                  掲載中のデジタル日記
                </dt>
                <dd className="font-num mt-2 text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
                  {PUBLISHED_DIGITAL_DIARIES.length}
                  <span className="ml-1 text-[13px] font-normal text-[var(--ink-3)]">件</span>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
                  絞り込み軸
                </dt>
                <dd className="font-num mt-2 text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
                  10<span className="ml-1 text-[13px] font-normal text-[var(--ink-3)]">軸＋検索</span>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
                  横並び比較
                </dt>
                <dd className="font-num mt-2 text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
                  最大3<span className="ml-1 text-[13px] font-normal text-[var(--ink-3)]">件</span>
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
          to="/diary/methods"
          id="diary-methods-banner"
          className="group mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[var(--r-card)] bg-[var(--card)] px-6 py-5 text-[16px] leading-[1.75] text-[var(--ink-2)] shadow-[var(--shadow)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span>
            <span className="font-semibold text-[var(--ink)]">専用アプリ以外で続ける選択肢：</span>
            Notion・Obsidianで日記をつける人の実例を見る
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-[var(--accent)] transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Main Catalog */}
      <section
        id="catalog"
        aria-labelledby="catalog-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-semibold leading-[1.3] text-[var(--accent)]">
              Catalog
            </p>
            <h2
              id="catalog-heading"
              className="font-display mt-2 text-[24px] font-bold leading-[1.3] text-[var(--ink)]"
            >
              条件で探すデジタル日記一覧
            </h2>
          </div>
          <p className="text-[13px] leading-[1.75] text-[var(--ink-3)]">
            ※ 運営者開発アプリ（Logpia）も他社と同じデザイン・基準で掲載しています
          </p>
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
            {/* Search & sort toolbar (only input & select keep 1px --line border) */}
            <div className="rounded-[var(--r-card)] bg-[var(--card)] p-5 shadow-[var(--shadow)] sm:p-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-3)]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    id="catalog-search-input"
                    value={filters.q}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="アプリ名・開発者・機能・特徴で検索（例：日本発 Markdown）"
                    className="w-full rounded-[var(--r-btn)] border border-[var(--line)] bg-[var(--paper)] py-3 pl-10 pr-4 text-[16px] leading-[1.3] text-[var(--ink)] placeholder:text-[var(--ink-3)]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    id="mobile-filter-open"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex items-center gap-2 rounded-[var(--r-btn)] border-0 bg-[var(--paper)] px-4 py-3 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--ink)] lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
                    絞り込み
                    {activeFilterCount > 0 && (
                      <span className="font-num font-semibold text-[var(--accent)]">
                        ({activeFilterCount})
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
                    className="rounded-[var(--r-btn)] border border-[var(--line)] bg-[var(--card)] px-3 py-3 text-[13px] font-medium leading-[1.3] text-[var(--ink)]"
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
                      className="inline-flex items-center gap-2 rounded-[var(--r-btn)] border-0 bg-[var(--accent-soft)] px-4 py-3 text-[13px] font-semibold leading-[1.3] text-[var(--accent)] transition-opacity hover:opacity-80"
                    >
                      <Dices className="h-4 w-4" aria-hidden="true" />
                      もう一度ひく
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyShareUrl}
                    className="inline-flex items-center gap-2 rounded-[var(--r-btn)] border-0 bg-transparent px-3 py-3 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
                    title="現在の絞り込み条件URLをコピー"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                        <span className="text-[var(--accent)]">コピー済み</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
                        条件をシェア
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <p className="font-num text-[13px] leading-[1.3] text-[var(--ink-2)]">
                  {filters.fromQuiz && (
                    <span className="mr-2 rounded-[var(--r-chip)] bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent)]">
                      診断結果
                    </span>
                  )}
                  該当 <strong className="text-[18px] font-semibold text-[var(--ink)]">{filteredApps.length}</strong> 件
                  {filters.sort === 'omikuji' && filteredApps.length > 3 && (
                    <span className="ml-2 text-[var(--accent)]">（ランダム3件を表示中）</span>
                  )}
                </p>

                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => updateFilters(chip.remove)}
                    className="inline-flex items-center gap-1 rounded-[var(--r-chip)] border-0 bg-[var(--accent-soft)] px-3 py-1 text-[13px] font-medium leading-[1.3] text-[var(--ink)] transition-opacity hover:opacity-80"
                  >
                    <span>{chip.label}</span>
                    <X className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </button>
                ))}

                {(activeChips.length > 0 || filters.fromQuiz) && (
                  <button
                    type="button"
                    id="catalog-reset-all"
                    onClick={resetFilters}
                    className="ml-auto inline-flex items-center gap-1 border-0 bg-transparent text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    すべてリセット
                  </button>
                )}
              </div>
            </div>

            {/* Cards Grid */}
            {visibleApps.length === 0 ? (
              <div className="mt-6 rounded-[var(--r-card)] bg-[var(--card)] p-8 text-center shadow-[var(--shadow)]">
                <p className="text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
                  条件に一致する日記アプリが見つかりませんでした
                </p>
                <p className="mt-3 text-[16px] leading-[1.75] text-[var(--ink-2)]">
                  こだわり機能や開発元地域の条件を少し緩めるか、検索キーワードを変更してみてください。
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-6 inline-flex items-center gap-2 rounded-[var(--r-btn)] border-0 bg-[var(--accent-soft)] px-5 py-3 text-[16px] font-semibold leading-[1.3] text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  絞り込みをリセットする
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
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

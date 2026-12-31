import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Compass,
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

      {/* Diary Genre Hero */}
      <section className="border-b border-[#EAE3D7] bg-white/70">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav aria-label="パンくずリスト" className="mb-4 flex items-center gap-2 text-xs text-[#8A8075]">
            <Link to="/" className="inline-flex items-center gap-1 hover:text-[#AE4924]">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              総合トップ
            </Link>
            <span>/</span>
            <span className="font-medium text-[#24201B]">日記アプリコンシェルジュ</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#24201B] sm:text-4xl">
              日記アプリコンシェルジュ
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C544B] sm:text-base">
              日本語UI対応のデジタル日記アプリ・Web日記サービスだけを厳選（汎用ノートや手書きPDF手帳は除外）。開発元地域・入力スタイル・データ出力・料金などの条件から、続けやすい一冊を比較できます。
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#quiz"
                id="diary-cta-quiz"
                className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#AE4924]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                30秒タイプ診断をする
              </a>
              <a
                href="#catalog"
                id="diary-cta-catalog"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C8B4] bg-white px-5 py-2.5 text-sm font-bold text-[#24201B] transition-colors hover:border-[#24201B]"
              >
                一覧から絞り込む
              </a>
            </div>

            <dl className="mt-7 flex flex-wrap gap-6 border-t border-[#EAE3D7] pt-4 text-sm">
              <div>
                <dt className="text-xs text-[#8A8075]">掲載中のデジタル日記</dt>
                <dd className="font-num mt-0.5 text-xl font-bold text-[#24201B]">
                  {PUBLISHED_DIGITAL_DIARIES.length}
                  <span className="ml-1 text-xs font-medium text-[#5C544B]">件</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#8A8075]">絞り込み軸</dt>
                <dd className="font-num mt-0.5 text-xl font-bold text-[#24201B]">
                  10<span className="ml-1 text-xs font-medium text-[#5C544B]">軸＋検索</span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#8A8075]">横並び比較</dt>
                <dd className="font-num mt-0.5 text-xl font-bold text-[#24201B]">
                  最大3<span className="ml-1 text-xs font-medium text-[#5C544B]">件</span>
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
      </div>

      {/* Main Catalog */}
      <section
        id="catalog"
        aria-labelledby="catalog-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#2F6F5E]">CATALOG</p>
            <h2
              id="catalog-heading"
              className="font-display mt-1 text-2xl font-bold tracking-tight text-[#24201B] sm:text-3xl"
            >
              条件で探すデジタル日記一覧
            </h2>
          </div>
          <p className="text-xs text-[#8A8075]">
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
            {/* Search & Sort Toolbar */}
            <div className="rounded-2xl border border-[#E6DFD3] bg-white p-4 shadow-xs">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8075]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    id="catalog-search-input"
                    value={filters.q}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="アプリ名・開発者・機能・特徴で検索（例：日本発 Markdown）"
                    className="w-full rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] py-2.5 pl-10 pr-4 text-sm text-[#24201B] placeholder:text-[#9A9085] focus:border-[#C85A32] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    id="mobile-filter-open"
                    onClick={() => setMobileFilterOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#D4C8B4] bg-[#FAF7F2] px-3.5 py-2.5 text-xs font-bold text-[#24201B] lg:hidden"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-[#C85A32]" aria-hidden="true" />
                    絞り込み
                    {activeFilterCount > 0 && (
                      <span className="font-num rounded-full bg-[#C85A32] px-1.5 py-0.5 text-[10px] text-white">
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
                    className="rounded-xl border border-[#E6DFD3] bg-[#FAF7F2] px-3 py-2.5 text-xs font-bold text-[#24201B] focus:border-[#C85A32] focus:outline-none"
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
                      className="inline-flex items-center gap-1 rounded-xl bg-[#FCEEE8] px-3 py-2.5 text-xs font-bold text-[#AE4924] hover:bg-[#F7DDD2]"
                    >
                      <Dices className="h-4 w-4" aria-hidden="true" />
                      もう一度ひく
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyShareUrl}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6DFD3] bg-white px-3 py-2.5 text-xs font-medium text-[#5C544B] hover:border-[#C85A32] hover:text-[#AE4924]"
                    title="現在の絞り込み条件URLをコピー"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2F6F5E]" aria-hidden="true" />
                        <span className="text-[#2F6F5E]">コピー済み</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                        条件をシェア
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#F0EAE0] pt-3">
                <p className="font-num text-sm text-[#5C544B]">
                  {filters.fromQuiz && (
                    <span className="mr-1.5 rounded-full bg-[#E8F3EE] px-2 py-0.5 text-xs font-bold text-[#2F6F5E]">
                      診断結果
                    </span>
                  )}
                  該当 <strong className="text-base text-[#24201B]">{filteredApps.length}</strong> 件
                  {filters.sort === 'omikuji' && filteredApps.length > 3 && (
                    <span className="ml-1.5 text-xs text-[#AE4924]">（ランダム3件を表示中）</span>
                  )}
                </p>

                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() => updateFilters(chip.remove)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#FCEEE8] px-2.5 py-1 text-xs font-medium text-[#AE4924] hover:bg-[#F7DDD2]"
                  >
                    <span>{chip.label}</span>
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}

                {(activeChips.length > 0 || filters.fromQuiz) && (
                  <button
                    type="button"
                    id="catalog-reset-all"
                    onClick={resetFilters}
                    className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-[#5C544B] hover:text-[#AE4924]"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    すべてリセット
                  </button>
                )}
              </div>
            </div>

            {/* Cards Grid */}
            {visibleApps.length === 0 ? (
              <div className="mt-6 rounded-3xl border border-dashed border-[#D4C8B4] bg-white px-6 py-16 text-center">
                <p className="font-display text-lg font-bold text-[#24201B]">
                  条件に一致する日記アプリが見つかりませんでした
                </p>
                <p className="mt-2 text-sm text-[#6B6258]">
                  こだわり機能や開発元地域の条件を少し緩めるか、検索キーワードを変更してみてください。
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#24201B] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#C85A32]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  絞り込みをリセットする
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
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

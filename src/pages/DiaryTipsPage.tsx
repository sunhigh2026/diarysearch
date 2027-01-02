import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, ExternalLink, RotateCcw } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { ARTICLES } from '../data/articles';
import { ALL_TIP_TAGS, VISIBLE_TIPS, TIP_CATEGORY_TABS } from '../data/tips';
import type { TipCategory } from '../types/diary';

const VALID_CATEGORIES = new Set<string>(TIP_CATEGORY_TABS);

function isSafeHttpUrl(rawUrl: string): boolean {
  return /^https?:\/\//i.test(rawUrl.trim());
}

export function DiaryTipsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawCategory = searchParams.get('category') || 'すべて';
  const activeCategory: 'すべて' | TipCategory = VALID_CATEGORIES.has(rawCategory)
    ? (rawCategory as 'すべて' | TipCategory)
    : 'すべて';

  const selectedTags = useMemo(() => {
    return Array.from(
      new Set(
        searchParams
          .getAll('tag')
          .map((t) => t.trim())
          .filter(Boolean)
      )
    );
  }, [searchParams]);

  const updateParams = (nextCategory: 'すべて' | TipCategory, nextTags: string[]) => {
    const params = new URLSearchParams();
    if (nextCategory !== 'すべて') {
      params.set('category', nextCategory);
    }
    for (const tag of nextTags) {
      params.append('tag', tag);
    }
    setSearchParams(params, { replace: true });
  };

  const handleToggleTag = (tag: string) => {
    const exists = selectedTags.includes(tag);
    const nextTags = exists
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    updateParams(activeCategory, nextTags);
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { すべて: VISIBLE_TIPS.length };
    for (const tab of TIP_CATEGORY_TABS) {
      if (tab === 'すべて') continue;
      counts[tab] = VISIBLE_TIPS.filter((item) => item.category === tab).length;
    }
    return counts;
  }, []);

  const filteredTips = useMemo(() => {
    return VISIBLE_TIPS.filter((item) => {
      if (!isSafeHttpUrl(item.url)) return false;
      if (activeCategory !== 'すべて' && item.category !== activeCategory) return false;
      if (selectedTags.length > 0) {
        const tagSet = new Set(item.tags);
        if (!selectedTags.every((t) => tagSet.has(t))) return false;
      }
      return true;
    });
  }, [activeCategory, selectedTags]);

  const hasFilter = activeCategory !== 'すべて' || selectedTags.length > 0;

  const jsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: '日記Tips・コラム集',
      url: `${SITE_CONFIG.siteUrl}/diary/tips`,
      description:
        '日記が続かない対策、書き方の型、AI振り返り、心の整理・ジャーナリング、アプリの選び方などをまとめたTips・コラム集。',
      inLanguage: 'ja',
    }),
    []
  );

  return (
    <>
      <SeoHead
        title={`日記Tips・コラム集｜${SITE_CONFIG.siteName}`}
        description="日記が続かない対策、何を書くかの型、AI振り返り、心の整理・ジャーナリング、アプリ・ツールの選び方をまとめたTips・コラム集。"
        path="/diary/tips"
        jsonLd={jsonLd}
      />

      {/* Hero with subtle radial dot grid */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white">
        <div
          className="hero-grid-bg pointer-events-none absolute inset-0 opacity-65"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <nav
            aria-label="パンくずリスト"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-zinc-500"
          >
            <Link to="/" className="transition-colors hover:text-zinc-950">
              総合トップ
            </Link>
            <span className="text-zinc-300">/</span>
            <Link to="/diary" className="transition-colors hover:text-zinc-950">
              日記アプリコンシェルジュ
            </Link>
            <span className="text-zinc-300">/</span>
            <span className="font-medium text-zinc-900">日記Tips・コラム</span>
          </nav>

          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
              Tips &amp; Columns
            </p>
            <h1 className="font-display mt-1.5 text-3xl font-bold leading-tight text-zinc-950 sm:text-4xl lg:text-5xl">
              日記Tips・コラム集
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              日記専用アプリだけでなく、続け方のコツや「何を書くか」の型、AIを使った振り返り、心の整理に役立つ記事リンクを個人で集めて整理しています。
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/diary"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-50 sm:text-sm"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                アプリ一覧へ戻る
              </Link>
              <a
                href="#tips-list"
                className="group inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
              >
                Tipsリンクを見る
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Existing guide columns */}
      {ARTICLES.length > 0 && (
        <section
          aria-labelledby="guide-columns-heading"
          className="mx-auto max-w-7xl px-4 pt-12 pb-2 sm:px-6 lg:px-8"
        >
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <h2
              id="guide-columns-heading"
              className="font-display text-lg font-bold text-zinc-950 sm:text-xl"
            >
              選び方コラム
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {ARTICLES.map((article) => (
              <Link
                key={article.slug}
                to={`/articles/${article.slug}`}
                className="modern-card group flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                      {article.category}
                    </span>
                    <span className="font-num">{article.updatedAt}</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="jp-phrase-wrap mt-2.5 text-base font-bold leading-snug text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-lg">
                    {article.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                    {article.description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 group-hover:text-blue-600">
                  記事を読む
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Tips link collection */}
      <section
        id="tips-list"
        aria-labelledby="tips-list-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
              Links
            </p>
            <h2
              id="tips-list-heading"
              className="font-display mt-1 text-2xl font-bold text-zinc-950 sm:text-3xl"
            >
              日記の続け方・活用Tips
            </h2>
          </div>
          <p className="text-xs text-zinc-500">
            ※ サムネイル画像は使用せず、元記事へのテキストリンクでまとめています
          </p>
        </div>

        {/* Category Tabs & Tag Filters */}
        <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-xs sm:p-5">
          <div
            role="group"
            aria-label="Tipsカテゴリで絞り込む"
            className="flex flex-wrap gap-2"
          >
            {TIP_CATEGORY_TABS.map((tab, idx) => {
              const isSelected = activeCategory === tab;
              const count = categoryCounts[tab] ?? 0;
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isSelected}
                  id={`tips-category-${idx}`}
                  onClick={() => updateParams(tab, selectedTags)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-zinc-950 bg-zinc-950 text-white'
                      : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`font-num rounded px-1.5 py-0.5 text-[10px] leading-none ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {ALL_TIP_TAGS.length > 0 && (
            <div className="mt-4 border-t border-zinc-100 pt-4">
              <p className="mb-2 text-[11px] font-semibold text-zinc-500">
                タグで絞り込む（複数選択可）
              </p>
              <div className="flex flex-wrap gap-1.5">
                {ALL_TIP_TAGS.map((tag) => {
                  const isSelected = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleToggleTag(tag)}
                      className={`rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                        isSelected
                          ? 'border-zinc-950 bg-zinc-950 text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-3">
            <p className="font-num text-xs text-zinc-600 sm:text-sm">
              該当{' '}
              <strong className="text-base font-semibold text-zinc-950">
                {filteredTips.length}
              </strong>{' '}
              件
            </p>
            {hasFilter && (
              <button
                type="button"
                id="tips-reset-filters"
                onClick={() => updateParams('すべて', [])}
                className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                条件をリセット
              </button>
            )}
          </div>
        </div>

        {/* Cards Grid / Empty States */}
        {VISIBLE_TIPS.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] px-6 py-16 text-center">
            <p className="text-base font-semibold text-zinc-950">
              公開中のTips記事はまだ登録されていません
            </p>
            <p className="mt-2 text-sm text-zinc-500">
              おすすめの日記の続け方・振り返り記事があれば、フォームからぜひ教えてください。
            </p>
            <a
              href={SITE_CONFIG.forms.recommendReview}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              記事を推薦する
              <ExternalLink className="h-4 w-4 text-zinc-300" aria-hidden="true" />
            </a>
          </div>
        ) : filteredTips.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] px-6 py-16 text-center">
            <p className="text-base font-semibold text-zinc-950">
              条件に一致するTips記事が見つかりませんでした
            </p>
            <button
              type="button"
              onClick={() => updateParams('すべて', [])}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              絞り込みをリセットする
            </button>
          </div>
        ) : (
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredTips.map((item) => (
              <li key={item.id} className="h-full">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="modern-card group flex h-full flex-col rounded-2xl p-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                      {item.category}
                    </span>
                    <span className="font-medium text-zinc-600">{item.sourceName}</span>
                    {item.isPaid && (
                      <span className="rounded-md border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                        有料記事
                      </span>
                    )}
                    {item.status === 'draft' && (
                      <span className="rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                        下書き
                      </span>
                    )}
                    <span className="font-num ml-auto text-[11px] text-zinc-400">
                      {item.updatedAt}
                    </span>
                  </div>

                  <div className="mt-3 flex items-start justify-between gap-3">
                    <h3 className="jp-phrase-wrap text-sm font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-[15px]">
                      {item.title}
                    </h3>
                    <ExternalLink
                      className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600"
                      aria-hidden="true"
                    />
                  </div>

                  {item.comment && (
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                      {item.comment}
                    </p>
                  )}

                  {item.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-zinc-100 pt-3">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-zinc-200/70 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </a>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Layers,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { MiniUiMockup } from '../components/MiniUiMockup';
import { SeoHead } from '../components/SeoHead';
import { LIVE_DIARY_GENRE, UPCOMING_GENRES } from '../config/genres';
import { SITE_CONFIG } from '../config/site';
import { ARTICLES } from '../data/articles';
import {
  getFeaturedDiaries,
  hasOperatorReview,
  PUBLISHED_DIGITAL_DIARIES,
} from '../data/catalog';

export function PortalHomePage() {
  const previewApps = useMemo(() => getFeaturedDiaries(3), []);
  const latestArticle = ARTICLES[0];

  const jsonLd = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.siteName,
        alternateName: SITE_CONFIG.subBrand,
        url: SITE_CONFIG.siteUrl,
        description:
          '日本語UI対応のこだわりアプリ・Webサービスをジャンル別に比較できるシリーズ型ポータルサイト。',
        inLanguage: 'ja',
        publisher: {
          '@type': 'Organization',
          name: SITE_CONFIG.operatorName,
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: `${SITE_CONFIG.siteName} 公開ジャンル一覧`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: LIVE_DIARY_GENRE.name,
            url: `${SITE_CONFIG.siteUrl}${LIVE_DIARY_GENRE.path}`,
          },
        ],
      },
    ],
    []
  );

  return (
    <>
      <SeoHead
        title={`${SITE_CONFIG.siteName}（${SITE_CONFIG.subBrand}）｜${SITE_CONFIG.tagline}`}
        description="日本語UI対応のアプリ・Webサービスをジャンル別に徹底比較するシリーズ型ポータル。第1弾「日記アプリコンシェルジュ」公開中。入力スタイル・開発元地域・データ出力・料金で検索できます。"
        path="/"
        jsonLd={jsonLd}
      />

      {/* Portal Hero with radial-faded dot grid */}
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-white">
        <div
          className="hero-grid-bg pointer-events-none absolute inset-0 opacity-65"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-4xl font-bold leading-[1.15] text-zinc-950 sm:text-5xl lg:text-[56px]">
              目的に合う一冊が見つかる、
              <br className="hidden sm:inline" />
              こだわりアプリ図鑑。
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
              <strong className="font-semibold text-zinc-950">{SITE_CONFIG.siteName}</strong>
              は、日本語UIに対応したアプリ・Webサービスをジャンル別に整理・比較するシリーズ型ポータルです。
              実体験レビューと多軸スペック比較で、「長く続けられるツール」をシンプルに探せます。
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                to="/diary"
                id="portal-hero-diary-cta"
                className="group inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-medium text-white shadow-xs transition-colors hover:bg-zinc-800"
              >
                日記アプリコンシェルジュを開く
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
              >
                掲載方針を見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Series #1 Main Feature Card */}
      <section
        aria-labelledby="series-main-heading"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
            Series 01
          </p>
          <h2
            id="series-main-heading"
            className="font-display mt-1 text-2xl font-bold text-zinc-950 sm:text-3xl"
          >
            公開中のアプリ図鑑
          </h2>
        </div>

        <article className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-xs">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className={previewApps.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-blue-200/80 bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                  {LIVE_DIARY_GENRE.badge}
                </span>
                <span className="font-num rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-600">
                  掲載 {PUBLISHED_DIGITAL_DIARIES.length}件（日本語UI対応）
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-zinc-950 sm:text-3xl">
                {LIVE_DIARY_GENRE.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-[15px]">
                {LIVE_DIARY_GENRE.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/diary"
                  className="group inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
                >
                  すべてのアプリを見る
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  to="/diary#quiz"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100"
                >
                  <Compass className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  30秒タイプ診断
                </Link>
              </div>
            </div>

            {previewApps.length > 0 && (
              <div className="lg:col-span-6">
                <div className="grid gap-3 sm:grid-cols-3">
                  {previewApps.map((app) => (
                    <Link
                      key={app.id}
                      to={`/diary/${app.id}`}
                      className="modern-card group overflow-hidden rounded-2xl"
                    >
                      <MiniUiMockup app={app} />
                      <div className="px-3 py-2.5">
                        {hasOperatorReview(app) && (
                          <span className="mb-1 inline-flex items-center rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                            実機レビューあり
                          </span>
                        )}
                        <p className="truncate text-xs font-semibold text-zinc-950 group-hover:text-blue-600">
                          {app.name}
                        </p>
                        <p className="font-num mt-0.5 truncate text-[10px] text-zinc-500">
                          {app.origin} / {app.pricing[0] || '—'}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Popular filter shortcuts */}
          {LIVE_DIARY_GENRE.shortcuts && LIVE_DIARY_GENRE.shortcuts.length > 0 && (
            <div className="border-t border-zinc-100 bg-[#FAFAFA] px-6 py-5 sm:px-8 lg:px-10">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
                人気の絞り込みショートカット
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {LIVE_DIARY_GENRE.shortcuts.map((shortcut) => (
                  <Link
                    key={shortcut.label}
                    to={shortcut.to}
                    className="group flex flex-col justify-between rounded-xl border border-zinc-200/80 bg-white px-4 py-3 transition-all duration-150 hover:border-zinc-900"
                  >
                    <span className="text-xs font-semibold text-zinc-950">
                      {shortcut.label}
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-1 text-[11px] text-zinc-500">
                      <span className="truncate">{shortcut.description}</span>
                      <ArrowRight
                        className="h-3 w-3 shrink-0 text-zinc-300 transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-zinc-900"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>

      {/* Latest column teaser */}
      {latestArticle && (
        <section
          aria-labelledby="portal-column-heading"
          className="mx-auto max-w-7xl px-4 py-2 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-semibold text-zinc-700">
                <BookOpen className="h-3 w-3 text-blue-600" aria-hidden="true" />
                選び方コラム
              </span>
              <h2
                id="portal-column-heading"
                className="font-display mt-2.5 text-lg font-bold leading-snug text-zinc-950 sm:text-xl"
              >
                {latestArticle.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                {latestArticle.description}
              </p>
            </div>
            <Link
              to={`/articles/${latestArticle.slug}`}
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-5 py-2.5 text-xs font-medium text-zinc-950 transition-colors hover:border-zinc-900 hover:bg-zinc-950 hover:text-white sm:text-sm"
            >
              記事を読む
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AdSlot slotId="portal-mid" className="my-6" />
      </div>

      {/* Upcoming Genres (Coming Soon) */}
      <section
        aria-labelledby="upcoming-genres-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-400">
            Roadmap
          </p>
          <h2
            id="upcoming-genres-heading"
            className="font-display mt-1 text-xl font-bold text-zinc-950 sm:text-2xl"
          >
            今後の追加予定
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {UPCOMING_GENRES.map((genre) => (
            <div
              key={genre.id}
              className="rounded-2xl border border-dashed border-zinc-300 bg-[#FAFAFA] p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-500">
                  {genre.badge}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-tight text-zinc-900">
                {genre.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 sm:text-[13px]">
                {genre.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-zinc-500">
          「このジャンルも比較してほしい」「おすすめアプリを載せてほしい」といったご要望は{' '}
          <a
            href={SITE_CONFIG.forms.requestApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-blue-600"
          >
            リクエストフォーム
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>{' '}
          からお寄せください。
        </p>
      </section>
    </>
  );
}

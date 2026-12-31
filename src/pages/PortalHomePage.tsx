import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { MiniUiMockup } from '../components/MiniUiMockup';
import { SeoHead } from '../components/SeoHead';
import { LIVE_DIARY_GENRE, UPCOMING_GENRES } from '../config/genres';
import { SITE_CONFIG } from '../config/site';
import { ARTICLES } from '../data/articles';
import { getFeaturedDiaries, PUBLISHED_DIGITAL_DIARIES } from '../data/catalog';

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

      {/* Portal Hero */}
      <section className="border-b border-[#EAE3D7] bg-white/70">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#24201B] sm:text-4xl lg:text-5xl">
              目的に合う一冊が見つかる、
              <br className="hidden sm:inline" />
              こだわりアプリ図鑑。
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5C544B] sm:text-base">
              <strong className="font-bold text-[#24201B]">{SITE_CONFIG.siteName}</strong>
              は、日本語UIに対応したアプリ・Webサービスをジャンル別に整理・比較するシリーズ型ポータルです。
              実体験レビューと多軸スペック比較で、「長く続けられるツール」を楽しく探せます。
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/diary"
                id="portal-hero-diary-cta"
                className="inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#AE4924]"
              >
                日記アプリコンシェルジュを開く
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#D4C8B4] bg-white px-6 py-3 text-sm font-bold text-[#24201B] transition-colors hover:border-[#24201B]"
              >
                掲載方針を見る
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Series #1 Main Feature Card: Digital Diary */}
      <section
        aria-labelledby="series-main-heading"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="mb-5 flex items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#C85A32]">SERIES 01</p>
            <h2
              id="series-main-heading"
              className="font-display mt-1 text-2xl font-bold text-[#24201B] sm:text-3xl"
            >
              公開中のアプリ図鑑
            </h2>
          </div>
        </div>

        <article className="overflow-hidden rounded-3xl border border-[#E6DFD3] bg-white shadow-sm">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
            <div className={previewApps.length > 0 ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEEE8] px-3 py-1 text-xs font-bold text-[#AE4924]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {LIVE_DIARY_GENRE.badge}
                </span>
                <span className="font-num rounded-full bg-[#F3EDE3] px-3 py-1 text-xs font-bold text-[#5C544B]">
                  掲載 {PUBLISHED_DIGITAL_DIARIES.length}件（日本語UI対応）
                </span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-bold text-[#24201B] sm:text-3xl">
                {LIVE_DIARY_GENRE.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C544B] sm:text-base">
                {LIVE_DIARY_GENRE.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/diary"
                  className="inline-flex items-center gap-2 rounded-full bg-[#24201B] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#C85A32]"
                >
                  すべてのアプリを見る
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/diary#quiz"
                  className="inline-flex items-center gap-2 rounded-full border border-[#D4C8B4] bg-[#FAF7F2] px-5 py-3 text-sm font-bold text-[#24201B] transition-colors hover:border-[#C85A32] hover:text-[#AE4924]"
                >
                  <Compass className="h-4 w-4 text-[#2F6F5E]" aria-hidden="true" />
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
                      className="group overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2] transition-all hover:-translate-y-0.5 hover:border-[#D4C8B4] hover:shadow-md"
                    >
                      <MiniUiMockup app={app} />
                      <div className="px-3 py-2.5">
                        <p className="truncate text-xs font-bold text-[#24201B] group-hover:text-[#AE4924]">
                          {app.name}
                        </p>
                        <p className="mt-0.5 truncate text-[10px] text-[#8A8075]">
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
            <div className="border-t border-[#EAE3D7] bg-[#FAF7F2] px-6 py-5 sm:px-8 lg:px-10">
              <p className="mb-3 text-xs font-bold tracking-wider text-[#6B6258]">
                人気の絞り込みショートカット
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
                {LIVE_DIARY_GENRE.shortcuts.map((shortcut) => (
                  <Link
                    key={shortcut.label}
                    to={shortcut.to}
                    className="group flex flex-col justify-between rounded-2xl border border-[#E6DFD3] bg-white px-4 py-3 transition-colors hover:border-[#C85A32] hover:bg-[#FCEEE8]/40"
                  >
                    <span className="text-xs font-bold text-[#24201B] group-hover:text-[#AE4924]">
                      {shortcut.label}
                    </span>
                    <span className="mt-1 flex items-center justify-between gap-1 text-[11px] text-[#8A8075]">
                      <span className="truncate">{shortcut.description}</span>
                      <ArrowRight
                        className="h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-[#AE4924]"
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
          className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[#E6DFD3] bg-[#F3EDE3] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#2F6F5E]">
                <BookOpen className="h-3 w-3" aria-hidden="true" />
                選び方コラム
              </span>
              <h2
                id="portal-column-heading"
                className="font-display mt-2 text-lg font-bold leading-snug text-[#24201B] sm:text-xl"
              >
                {latestArticle.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C544B] sm:text-sm">
                {latestArticle.description}
              </p>
            </div>
            <Link
              to={`/articles/${latestArticle.slug}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#24201B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C85A32] sm:text-sm"
            >
              記事を読む
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mb-5">
          <p className="text-xs font-bold tracking-wider text-[#8A8075]">ROADMAP</p>
          <h2
            id="upcoming-genres-heading"
            className="font-display mt-1 text-xl font-bold text-[#24201B] sm:text-2xl"
          >
            今後の追加予定
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {UPCOMING_GENRES.map((genre) => (
            <div
              key={genre.id}
              className="rounded-2xl border border-dashed border-[#D4C8B4] bg-[#FAF7F2] p-5 sm:p-6"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#EAE3D7] text-[#6B6258]">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-[#EAE3D7] px-2.5 py-0.5 text-[11px] font-bold text-[#5C544B]">
                  {genre.badge}
                </span>
              </div>
              <h3 className="font-display mt-3 text-lg font-bold text-[#453E36]">
                {genre.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#6B6258] sm:text-sm">
                {genre.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-[#8A8075]">
          「このジャンルも比較してほしい」「おすすめアプリを載せてほしい」といったご要望は{' '}
          <a
            href={SITE_CONFIG.forms.requestApp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#5C544B] underline decoration-[#D4C8B4] underline-offset-2 hover:text-[#AE4924]"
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

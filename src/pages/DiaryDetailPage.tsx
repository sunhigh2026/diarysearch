import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Monitor,
  Plus,
  Smartphone,
  ZoomIn,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AppCard } from '../components/AppCard';
import { AppIcon } from '../components/AppIcon';
import { AppleStoreButton } from '../components/AppleStoreButton';
import { AppStoreQrCard } from '../components/AppStoreQrCard';
import { CommunityReviewsSection } from '../components/CommunityReviewsSection';
import { MiniUiMockup } from '../components/MiniUiMockup';
import { OperatorReviewSection } from '../components/OperatorReviewSection';
import { ScreenshotLightbox } from '../components/ScreenshotLightbox';
import { SeoHead } from '../components/SeoHead';
import { ToolExamplesSection } from '../components/ToolExamplesSection';
import { isAllowedEmbedUrl, isSafeMediaUrl } from '../config/embed';
import { SITE_CONFIG } from '../config/site';
import { useCompare } from '../context/CompareContext';
import {
  getDiaryById,
  getRelatedDiaries,
  getReviewsByAppId,
  hasOperatorReview,
} from '../data/catalog';
import { getToolExamplesByApp } from '../data/toolExamples';
import { NotFoundPage } from './NotFoundPage';

export function DiaryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isSelected, toggleCompare } = useCompare();
  const [heroShotIndex, setHeroShotIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    setHeroShotIndex(0);
    setLightboxIndex(null);
  }, [id]);

  const app = id ? getDiaryById(id) : undefined;
  const reviews = useMemo(() => (app ? getReviewsByAppId(app.id, 5) : []), [app]);
  const toolExamples = useMemo(() => (app ? getToolExamplesByApp(app) : []), [app]);
  const relatedApps = useMemo(() => (app ? getRelatedDiaries(app, 3) : []), [app]);

  const jsonLd = useMemo(() => {
    if (!app) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: app.name,
      applicationCategory: 'LifestyleApplication',
      operatingSystem: app.platforms.join(', '),
      description: app.summary,
      author: {
        '@type': 'Organization',
        name: app.developer,
      },
      url: app.urlOfficial || `${SITE_CONFIG.siteUrl}/diary/${app.id}`,
    };
  }, [app]);

  if (!app) {
    return <NotFoundPage />;
  }

  const selected = isSelected(app.id);
  const canShowAppleEmbed = isAllowedEmbedUrl(app.appleEmbedUrl);
  const safeScreenshots = (app.screenshots || []).filter((shot) =>
    isSafeMediaUrl(shot.src)
  );
  const currentHeroIndex = safeScreenshots.length > 0 ? heroShotIndex % safeScreenshots.length : 0;
  const activeHeroShot = safeScreenshots[currentHeroIndex];

  const specRows: Array<{ label: string; values: string[] | string; isNumeric?: boolean }> = [
    {
      label: '形式',
      values:
        app.medium === 'general' ? '汎用ツール' : app.medium === 'paper' ? '紙日記' : '日記専用アプリ',
    },
    { label: '開発元地域', values: app.origin },
    { label: '特徴・タグ', values: app.mainTypes },
    { label: '入力スタイル', values: app.inputStyles },
    { label: '対応OS', values: app.platforms },
    { label: 'データ保存先', values: app.storage },
    { label: 'データ出力・DL', values: app.exportFormats },
    { label: 'こだわり機能', values: app.features },
    { label: '料金体系', values: app.pricing },
    ...(app.priceDetail ? [{ label: '料金詳細', values: app.priceDetail, isNumeric: true }] : []),
    ...(app.paidFeatures ? [{ label: '有料でできること', values: app.paidFeatures }] : []),
    { label: 'アカウント要否', values: app.accountRequired },
    { label: '開発者', values: app.developer },
    { label: '情報確認・更新日', values: app.lastVerified, isNumeric: true },
  ];

  return (
    <>
      <SeoHead
        title={`${app.name}｜スペック・使ってみたメモ・比較｜日記アプリコンシェルジュ`}
        description={`${app.name}（${app.developer}・${app.origin}）の特徴、入力スタイル、対応OS、データ出力・保存先、料金体系、使ってみたメモと参考記事リンクをまとめた詳細ページです。`}
        path={`/diary/${app.id}`}
        jsonLd={jsonLd}
      />

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <nav aria-label="パンくずリスト" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <Link to="/" className="transition-colors hover:text-zinc-950">
            総合トップ
          </Link>
          <span className="text-zinc-300">/</span>
          <Link to="/diary" className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950">
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            日記アプリコンシェルジュ
          </Link>
          <span className="text-zinc-300">/</span>
          <span className="font-medium text-zinc-900">{app.name}</span>
        </nav>

        <article className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-xs sm:p-8">
          <div className="grid gap-7 md:grid-cols-12 md:items-start">
            {/* Preview column */}
            <div className="md:col-span-5">
              {canShowAppleEmbed ? (
                <div className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#FAFAFA]">
                  <iframe
                    src={app.appleEmbedUrl}
                    title={`${app.name} 公式プレビュー`}
                    sandbox="allow-scripts allow-same-origin allow-popups"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-[320px] w-full bg-white sm:h-[360px]"
                  />
                </div>
              ) : activeHeroShot ? (
                <figure className="flex flex-col items-center rounded-2xl border border-zinc-200/80 bg-zinc-50 p-4">
                  <div className="relative flex w-full items-center justify-center">
                    {safeScreenshots.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setHeroShotIndex(
                            (currentHeroIndex - 1 + safeScreenshots.length) % safeScreenshots.length
                          )
                        }
                        aria-label="前のスクリーンショットを表示"
                        className="absolute left-0 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-white/90 text-zinc-600 shadow-xs transition-colors hover:bg-white hover:text-zinc-950"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}

                    <button
                      type="button"
                      id="hero-screenshot-trigger"
                      onClick={() => setLightboxIndex(currentHeroIndex)}
                      aria-label={`${activeHeroShot.caption || `${app.name} のスクリーンショット`} を拡大表示`}
                      className="group relative overflow-hidden rounded-[22px] border border-zinc-200 bg-white p-1.5 shadow-sm transition-transform duration-200 hover:scale-[1.01]"
                    >
                      <img
                        src={activeHeroShot.src}
                        alt={activeHeroShot.caption || `${app.name} のスクリーンショット`}
                        className="block max-h-[340px] w-auto max-w-full rounded-[16px] bg-white object-contain"
                      />
                      <span
                        className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    {safeScreenshots.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setHeroShotIndex((currentHeroIndex + 1) % safeScreenshots.length)
                        }
                        aria-label="次のスクリーンショットを表示"
                        className="absolute right-0 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-white/90 text-zinc-600 shadow-xs transition-colors hover:bg-white hover:text-zinc-950"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {activeHeroShot.caption && (
                    <figcaption
                      className="mt-3 line-clamp-2 w-full px-2 text-center text-xs leading-relaxed text-zinc-500"
                      title={activeHeroShot.caption}
                    >
                      {activeHeroShot.caption}
                    </figcaption>
                  )}

                  {safeScreenshots.length > 1 && (
                    <div
                      className="mt-2.5 flex items-center justify-center gap-1.5"
                      role="tablist"
                      aria-label="スクリーンショット切替"
                    >
                      {safeScreenshots.map((shot, idx) => {
                        const isActive = idx === currentHeroIndex;
                        return (
                          <button
                            key={`${shot.src}-${idx}`}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            aria-label={`スクリーンショット ${idx + 1} を表示`}
                            onClick={() => setHeroShotIndex(idx)}
                            className={`h-2 rounded-full transition-all ${
                              isActive
                                ? 'w-5 bg-blue-600'
                                : 'w-2 bg-zinc-300 hover:bg-zinc-400'
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}
                </figure>
              ) : (
                <MiniUiMockup app={app} size="lg" />
              )}
            </div>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-1.5">
                {app.medium === 'general' && (
                  <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                    汎用ツール
                  </span>
                )}
                {app.status === 'draft' && (
                  <span className="rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-500">
                    下書きプレビュー
                  </span>
                )}
                {app.isSelfDev && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-900">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
                    運営者開発
                  </span>
                )}
                {hasOperatorReview(app) && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                    使ってみたメモあり
                  </span>
                )}
                {app.origin !== '不明' && (
                  <span className="rounded-md border border-zinc-200/70 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                    {app.origin}
                  </span>
                )}
                {app.isIndie && (
                  <span className="rounded-md border border-zinc-200/70 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700">
                    個人開発
                  </span>
                )}
                <span className="font-num text-[11px] text-zinc-400">
                  更新日 {app.lastVerified}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3.5">
                <AppIcon name={app.name} iconUrl={app.iconUrl} size="lg" />
                <div className="min-w-0">
                  <h1 className="font-display jp-phrase-wrap text-2xl font-bold leading-tight text-zinc-950 sm:text-3xl">
                    {app.name}
                  </h1>
                  <p className="mt-1 text-sm text-zinc-500">開発者：{app.developer}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
                {app.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {app.urlOfficial && (
                  <a
                    href={app.urlOfficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    公式サイト
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  </a>
                )}

                {app.urlIos && (
                  <AppleStoreButton
                    urlIos={app.urlIos}
                    appName={app.name}
                    appleBadgeImgUrl={app.appleBadgeImgUrl}
                  />
                )}

                {app.urlAndroid && (
                  <a
                    href={app.urlAndroid}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
                  >
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    Google Play
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  </a>
                )}

                {app.urlWeb && (
                  <a
                    href={app.urlWeb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
                  >
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                    Webアプリ
                    <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => toggleCompare(app.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                    selected
                      ? 'border-blue-200 bg-blue-50 text-blue-700'
                      : 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50'
                  }`}
                >
                  {selected ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      比較トレイに追加済み
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      比較に追加
                    </>
                  )}
                </button>
              </div>

              <AppStoreQrCard
                urlIos={app.urlIos}
                appName={app.name}
                appStoreId={app.appStoreId}
                qrImageUrl={app.qrImageUrl}
              />
            </div>
          </div>
        </article>

        {/* Specification Sheet Table */}
        <section
          aria-labelledby="specs-heading"
          className="mt-8 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
            <h2 id="specs-heading" className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              詳細スペック一覧
            </h2>
            <a
              href={SITE_CONFIG.forms.correctionRequest}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-zinc-500 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-950"
            >
              情報の誤り・更新を報告する
            </a>
          </div>

          <dl className="divide-y divide-zinc-100">
            {specRows.map((row) => (
              <div key={row.label} className="grid gap-1.5 py-3.5 sm:grid-cols-12 sm:gap-4">
                <dt className="text-xs font-medium text-zinc-500 sm:col-span-3 sm:text-sm">
                  {row.label}
                </dt>
                <dd className="sm:col-span-9">
                  {Array.isArray(row.values) ? (
                    row.values.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {row.values.map((val) => (
                          <span
                            key={val}
                            className="rounded-md border border-zinc-200/70 bg-zinc-100/75 px-2.5 py-0.5 text-xs font-medium text-zinc-800"
                          >
                            {val}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-sm text-zinc-400">—</span>
                    )
                  ) : (
                    <span
                      className={`text-sm font-medium text-zinc-950 ${
                        row.isNumeric ? 'font-num' : ''
                      }`}
                    >
                      {row.values}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-8">
          <OperatorReviewSection
            app={app}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        </div>

        {toolExamples.length > 0 && (
          <div className="mt-8">
            <ToolExamplesSection key={app.id} appName={app.name} examples={toolExamples} />
          </div>
        )}

        <div className="mt-8">
          <CommunityReviewsSection appName={app.name} reviews={reviews} />
        </div>

        <AdSlot slotId="diary-detail-bottom" className="mt-8" />

        {relatedApps.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-12">
            <h2 id="related-heading" className="font-display mb-5 text-xl font-bold text-zinc-950 sm:text-2xl">
              特徴が近い日記アプリ・ツール
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedApps.map((related) => (
                <AppCard key={related.id} app={related} />
              ))}
            </div>
          </section>
        )}
      </div>

      <ScreenshotLightbox
        screenshots={safeScreenshots}
        activeIndex={lightboxIndex}
        appName={app.name}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </>
  );
}

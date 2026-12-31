import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Globe,
  Monitor,
  Plus,
  Smartphone,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { AdSlot } from '../components/AdSlot';
import { AppCard } from '../components/AppCard';
import { AppleStoreButton } from '../components/AppleStoreButton';
import { AppStoreQrCard } from '../components/AppStoreQrCard';
import { CommunityReviewsSection } from '../components/CommunityReviewsSection';
import { MiniUiMockup } from '../components/MiniUiMockup';
import { OperatorReviewSection } from '../components/OperatorReviewSection';
import { SeoHead } from '../components/SeoHead';
import { isAllowedEmbedUrl, isSafeMediaUrl } from '../config/embed';
import { SITE_CONFIG } from '../config/site';
import { useCompare } from '../context/CompareContext';
import { getDiaryById, getRelatedDiaries, getReviewsByAppId, hasOperatorReview } from '../data/catalog';
import { NotFoundPage } from './NotFoundPage';

export function DiaryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { isSelected, toggleCompare } = useCompare();
  const [iconFailed, setIconFailed] = useState(false);

  const app = id ? getDiaryById(id) : undefined;
  const reviews = useMemo(() => (app ? getReviewsByAppId(app.id, 5) : []), [app]);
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
  const firstSafeScreenshot = (app.screenshots || []).find((shot) =>
    isSafeMediaUrl(shot.src)
  );
  const hasValidIcon = isSafeMediaUrl(app.iconUrl) && !iconFailed;

  const specRows: Array<{ label: string; values: string[] | string; isNumeric?: boolean }> = [
    { label: '開発元地域', values: app.origin },
    { label: '特徴・タグ', values: app.mainTypes },
    { label: '入力スタイル', values: app.inputStyles },
    { label: '対応OS', values: app.platforms },
    { label: 'データ保存先', values: app.storage },
    { label: 'データ出力・DL', values: app.exportFormats },
    { label: 'こだわり機能', values: app.features },
    { label: '料金体系', values: app.pricing },
    ...(app.priceDetail ? [{ label: '料金詳細', values: app.priceDetail, isNumeric: true }] : []),
    { label: 'アカウント要否', values: app.accountRequired },
    { label: '開発者', values: app.developer },
    { label: '情報確認・更新日', values: app.lastVerified, isNumeric: true },
  ];

  return (
    <>
      <SeoHead
        title={`${app.name}｜スペック・レビュー・比較｜日記アプリコンシェルジュ`}
        description={`${app.name}（${app.developer}・${app.origin}）の特徴、入力スタイル、対応OS、データ出力・保存先、料金体系、実機レビューと参考記事リンクをまとめた詳細ページです。`}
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
            {/* Preview column: 1. official allowed iframe, 2. first screenshot, 3. wireframe mockup */}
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
              ) : firstSafeScreenshot ? (
                <figure className="overflow-hidden rounded-2xl border border-zinc-200/80 bg-[#FAFAFA]">
                  <img
                    src={firstSafeScreenshot.src}
                    alt={firstSafeScreenshot.caption || `${app.name} のスクリーンショット`}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                  {(firstSafeScreenshot.caption || firstSafeScreenshot.credit) && (
                    <figcaption className="border-t border-zinc-100 px-3 py-2 text-[11px] text-zinc-600">
                      {firstSafeScreenshot.caption && (
                        <span className="block font-medium text-zinc-900">
                          {firstSafeScreenshot.caption}
                        </span>
                      )}
                      {firstSafeScreenshot.credit && (
                        <span className="block text-[10px] text-zinc-500">
                          出典：{firstSafeScreenshot.credit}
                        </span>
                      )}
                    </figcaption>
                  )}
                </figure>
              ) : (
                <MiniUiMockup app={app} size="lg" />
              )}
            </div>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-1.5">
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
                    実機レビューあり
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
                {hasValidIcon && (
                  <img
                    src={app.iconUrl}
                    alt={`${app.name} アイコン`}
                    onError={() => setIconFailed(true)}
                    className="h-14 w-14 shrink-0 rounded-2xl border border-zinc-200 bg-white object-cover"
                  />
                )}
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
                      : 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-100'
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

        {/* Clean Specification Sheet Table */}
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
          <OperatorReviewSection app={app} />
        </div>

        <div className="mt-8">
          <CommunityReviewsSection appName={app.name} reviews={reviews} />
        </div>

        <AdSlot slotId="diary-detail-bottom" className="mt-8" />

        {relatedApps.length > 0 && (
          <section aria-labelledby="related-heading" className="mt-12">
            <h2 id="related-heading" className="font-display mb-5 text-xl font-bold text-zinc-950 sm:text-2xl">
              特徴が近いデジタル日記アプリ
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedApps.map((related) => (
                <AppCard key={related.id} app={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

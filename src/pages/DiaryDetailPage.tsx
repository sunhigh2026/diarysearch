import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Globe,
  Monitor,
  Plus,
  Smartphone,
  Sparkles,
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
import { getDiaryById, getRelatedDiaries, getReviewsByAppId } from '../data/catalog';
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

  const specRows: Array<{ label: string; values: string[] | string; pillTone?: string }> = [
    { label: '開発元地域', values: app.origin },
    { label: '特徴・タグ', values: app.mainTypes, pillTone: 'bg-[#FDF3DF] text-[#8A5D17]' },
    { label: '入力スタイル', values: app.inputStyles, pillTone: 'bg-[#EDF3FA] text-[#36567D]' },
    { label: '対応OS', values: app.platforms, pillTone: 'bg-[#F3EDE3] text-[#453E36]' },
    { label: 'データ保存先', values: app.storage, pillTone: 'bg-[#F3EDE3] text-[#453E36]' },
    { label: 'データ出力・DL', values: app.exportFormats, pillTone: 'bg-[#E8F3EE] text-[#2F6F5E]' },
    { label: 'こだわり機能', values: app.features, pillTone: 'bg-[#E8F3EE] text-[#2F6F5E]' },
    { label: '料金体系', values: app.pricing, pillTone: 'bg-[#F9ECEA] text-[#92433B]' },
    ...(app.priceDetail ? [{ label: '料金詳細', values: app.priceDetail }] : []),
    { label: 'アカウント要否', values: app.accountRequired },
    { label: '開発者', values: app.developer },
    { label: '情報確認・更新日', values: app.lastVerified },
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
        <nav aria-label="パンくずリスト" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#8A8075]">
          <Link to="/" className="hover:text-[#AE4924]">
            総合トップ
          </Link>
          <span>/</span>
          <Link to="/diary" className="inline-flex items-center gap-1 hover:text-[#AE4924]">
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            日記アプリコンシェルジュ
          </Link>
          <span>/</span>
          <span className="font-medium text-[#24201B]">{app.name}</span>
        </nav>

        <article className="overflow-hidden rounded-3xl border border-[#E6DFD3] bg-white p-5 shadow-xs sm:p-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            {/* Preview column: 1. official allowed iframe, 2. first screenshot, 3. fallback mockup */}
            <div className="md:col-span-5">
              {canShowAppleEmbed ? (
                <div className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2]">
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
                <figure className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2]">
                  <img
                    src={firstSafeScreenshot.src}
                    alt={firstSafeScreenshot.caption || `${app.name} のスクリーンショット`}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                  {(firstSafeScreenshot.caption || firstSafeScreenshot.credit) && (
                    <figcaption className="px-3 py-2 text-[11px] text-[#5C544B]">
                      {firstSafeScreenshot.caption && (
                        <span className="block font-medium text-[#24201B]">
                          {firstSafeScreenshot.caption}
                        </span>
                      )}
                      {firstSafeScreenshot.credit && (
                        <span className="block text-[10px] text-[#8A8075]">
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
                  <span className="rounded-full border border-dashed border-[#D4C8B4] bg-[#FAF7F2] px-2.5 py-0.5 text-xs font-medium text-[#8A8075]">
                    下書きプレビュー
                  </span>
                )}
                {app.isSelfDev && (
                  <span className="rounded-full border border-[#D4C8B4] bg-[#F3EDE3] px-2.5 py-0.5 text-xs font-bold text-[#5C544B]">
                    運営者開発
                  </span>
                )}
                {app.reviewMarkdown && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEEE8] px-2.5 py-0.5 text-xs font-bold text-[#AE4924]">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    運営者レビューあり
                  </span>
                )}
                {app.origin !== '不明' && (
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      app.origin === '日本発'
                        ? 'bg-[#FDF3DF] text-[#8A5D17]'
                        : 'bg-[#EEF2FA] text-[#3F5C8E]'
                    }`}
                  >
                    {app.origin}
                  </span>
                )}
                {app.isIndie && (
                  <span className="rounded-full bg-[#F5F1EA] px-2.5 py-0.5 text-xs font-medium text-[#5C544B]">
                    個人開発
                  </span>
                )}
                <span className="font-num rounded-full bg-[#FAF7F2] px-2.5 py-0.5 text-xs text-[#8A8075]">
                  更新日 {app.lastVerified}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3.5">
                {hasValidIcon && (
                  <img
                    src={app.iconUrl}
                    alt={`${app.name} アイコン`}
                    onError={() => setIconFailed(true)}
                    className="h-14 w-14 shrink-0 rounded-2xl border border-[#E6DFD3] bg-white object-cover shadow-xs"
                  />
                )}
                <div className="min-w-0">
                  <h1 className="font-display jp-phrase-wrap text-2xl font-bold text-[#24201B] sm:text-3xl">
                    {app.name}
                  </h1>
                  <p className="mt-1 text-sm text-[#8A8075]">開発者：{app.developer}</p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#453E36] sm:text-base">
                {app.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {app.urlOfficial && (
                  <a
                    href={app.urlOfficial}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#24201B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C85A32] sm:text-sm"
                  >
                    <Globe className="h-4 w-4" aria-hidden="true" />
                    公式サイト
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#24201B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C85A32] sm:text-sm"
                  >
                    <Smartphone className="h-4 w-4" aria-hidden="true" />
                    Google Play
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                )}

                {app.urlWeb && (
                  <a
                    href={app.urlWeb}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#24201B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C85A32] sm:text-sm"
                  >
                    <Monitor className="h-4 w-4" aria-hidden="true" />
                    Webアプリ
                    <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => toggleCompare(app.id)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-colors sm:text-sm ${
                    selected
                      ? 'border-[#2F6F5E] bg-[#E8F3EE] text-[#2F6F5E]'
                      : 'border-[#D4C8B4] bg-[#FAF7F2] text-[#24201B] hover:border-[#C85A32] hover:text-[#AE4924]'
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

              {/* PC幅のみ：urlIosがあるアプリだけ App Store QRコード を自動表示 */}
              <AppStoreQrCard
                urlIos={app.urlIos}
                appName={app.name}
                appStoreId={app.appStoreId}
                qrImageUrl={app.qrImageUrl}
              />
            </div>
          </div>
        </article>

        {/* Full Specs Table */}
        <section
          aria-labelledby="specs-heading"
          className="mt-8 rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EAE0] pb-4">
            <h2 id="specs-heading" className="font-display text-xl font-bold text-[#24201B]">
              詳細スペック一覧
            </h2>
            <a
              href={SITE_CONFIG.forms.correctionRequest}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#8A8075] underline underline-offset-2 hover:text-[#AE4924]"
            >
              情報の誤り・更新を報告する
            </a>
          </div>

          <dl className="mt-2 divide-y divide-[#F0EAE0]">
            {specRows.map((row) => (
              <div key={row.label} className="grid gap-2 py-3.5 sm:grid-cols-12 sm:gap-4">
                <dt className="text-xs font-bold text-[#6B6258] sm:col-span-3 sm:text-sm">
                  {row.label}
                </dt>
                <dd className="sm:col-span-9">
                  {Array.isArray(row.values) ? (
                    row.values.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {row.values.map((val) => (
                          <span
                            key={val}
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              row.pillTone || 'bg-[#F3EDE3] text-[#453E36]'
                            }`}
                          >
                            {val}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-sm text-[#8A8075]">—</span>
                    )
                  ) : (
                    <span className="text-sm font-medium text-[#24201B]">{row.values}</span>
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
            <h2 id="related-heading" className="font-display mb-5 text-2xl font-bold text-[#24201B]">
              特徴が近いデジタル日記アプリ
            </h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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

import { useState } from 'react';
import { ArrowRight, BookMarked, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isSafeMediaUrl } from '../config/embed';
import { useCompare } from '../context/CompareContext';
import { getReviewCountByAppId } from '../data/catalog';
import type { DiaryApp } from '../types/diary';
import { MiniUiMockup } from './MiniUiMockup';

interface AppCardProps {
  app: DiaryApp;
}

function getInitialMonogram(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return '日';
  const chars = Array.from(cleaned);
  const firstTwo = chars.slice(0, 2).join('');
  return /^[A-Za-z0-9]{2}$/.test(firstTwo) ? firstTwo.toUpperCase() : chars[0];
}

export function AppCard({ app }: AppCardProps) {
  const { isSelected, toggleCompare } = useCompare();
  const [iconFailed, setIconFailed] = useState(false);

  const selected = isSelected(app.id);
  const externalReviewCount = getReviewCountByAppId(app.id);
  const hasValidIcon = isSafeMediaUrl(app.iconUrl) && !iconFailed;
  const useCompactHeader = hasValidIcon || Boolean(app.hideFallbackMock);
  const primaryPrice = app.pricing.find((p) => p !== '不明');

  const metaParts = [
    app.status === 'draft' ? '下書き' : null,
    app.isSelfDev ? '運営者開発' : null,
    app.origin !== '不明' ? app.origin : null,
    app.isIndie ? '個人開発' : null,
    app.accountRequired === '不要' ? '登録不要' : null,
  ].filter(Boolean) as string[];

  return (
    <article
      className="modern-card group/card flex h-full flex-col overflow-hidden rounded-2xl"
      data-app-id={app.id}
    >
      {/* iconUrl 未設定 かつ hideFallbackMock=false のときのみコンパクトなワイヤーフレーム風モックを表示 */}
      {!useCompactHeader && (
        <Link to={`/diary/${app.id}`} className="block focus:outline-none">
          <MiniUiMockup app={app} />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* De-noised monochrome metadata line with tiny accent dots */}
        {(metaParts.length > 0 || app.reviewMarkdown) && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-zinc-500">
            {app.reviewMarkdown && (
              <span className="inline-flex items-center gap-1 rounded-md border border-blue-200/80 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                実機レビュー
              </span>
            )}
            {app.isSelfDev && (
              <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-900">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
                運営者開発
              </span>
            )}
            {app.status === 'draft' && (
              <span className="inline-flex items-center rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                下書き
              </span>
            )}
            {metaParts
              .filter((item) => item !== '運営者開発' && item !== '下書き')
              .map((item) => (
                <span key={item} className="inline-flex items-center gap-1">
                  <span
                    className={`h-1 w-1 rounded-full ${
                      item === '登録不要' ? 'bg-blue-600' : 'bg-zinc-300'
                    }`}
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
          </div>
        )}

        {/* Header: iconUrlあり / hideFallbackMock時は角丸アイコン＋メタ、通常時はフル幅見出し */}
        {useCompactHeader ? (
          <div className="mt-3 flex items-start gap-3">
            <Link
              to={`/diary/${app.id}`}
              className="shrink-0 focus:outline-none"
              tabIndex={-1}
              aria-hidden="true"
            >
              {hasValidIcon ? (
                <img
                  src={app.iconUrl}
                  alt=""
                  onError={() => setIconFailed(true)}
                  loading="lazy"
                  className="h-11 w-11 rounded-xl border border-zinc-200 bg-white object-cover"
                />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 text-sm font-semibold text-zinc-700">
                  {getInitialMonogram(app.name)}
                </span>
              )}
            </Link>

            <div className="min-w-0 flex-1">
              <h3 className="jp-phrase-wrap text-[15px] font-semibold leading-snug tracking-tight text-zinc-950 sm:text-base">
                <Link
                  to={`/diary/${app.id}`}
                  className="transition-colors hover:text-blue-600"
                >
                  {app.name}
                </Link>
              </h3>
              <p className="mt-0.5 truncate text-xs text-zinc-500">
                {app.developer}
                {app.origin !== '不明' ? ` · ${app.origin}` : ''}
                {primaryPrice ? ` · ${primaryPrice}` : ''}
              </p>
              <span className="font-num mt-1 inline-block text-[10px] font-medium text-zinc-400">
                {app.lastVerified}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-2.5">
            <h3 className="jp-phrase-wrap text-[15px] font-semibold leading-snug tracking-tight text-zinc-950 sm:text-base">
              <Link
                to={`/diary/${app.id}`}
                className="transition-colors hover:text-blue-600"
              >
                {app.name}
              </Link>
            </h3>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="truncate text-xs text-zinc-500">{app.developer}</p>
              <span className="font-num shrink-0 text-[10px] font-medium text-zinc-400">
                {app.lastVerified}
              </span>
            </div>
          </div>
        )}

        <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-zinc-600">
          {app.summary}
        </p>

        {/* Unified monochrome taxonomy tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {app.mainTypes.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-zinc-200/60 bg-zinc-100/80 px-2 py-0.5 text-[11px] font-medium text-zinc-700"
            >
              {tag}
            </span>
          ))}
          {app.inputStyles
            .filter((style) => style !== '不明')
            .slice(0, 1)
            .map((style) => (
              <span
                key={style}
                className="rounded-md border border-zinc-200/60 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-600"
              >
                {style}
              </span>
            ))}
          {primaryPrice && (
            <span className="rounded-md border border-zinc-200/60 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-900">
              {primaryPrice}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4">
          {app.priceDetail && (
            <p
              className="font-num mb-2 truncate rounded-lg border border-zinc-200/70 bg-[#FAFAFA] px-2.5 py-1 text-[11px] text-zinc-600"
              title={app.priceDetail}
            >
              {app.priceDetail}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
            <span className="truncate">{app.platforms.slice(0, 4).join(' / ')}</span>
            {externalReviewCount > 0 && (
              <span className="font-num inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-blue-600">
                <BookMarked className="h-3 w-3" aria-hidden="true" />
                記事 {externalReviewCount}件
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              id={`compare-toggle-${app.id}`}
              onClick={() => toggleCompare(app.id)}
              aria-pressed={selected}
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                selected
                  ? 'border-blue-200 bg-blue-50 text-blue-700'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950'
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  比較に追加済み
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  比較に追加
                </>
              )}
            </button>
            <Link
              to={`/diary/${app.id}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-zinc-950 px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
            >
              詳細
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/card:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

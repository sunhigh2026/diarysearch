import { useState } from 'react';
import { ArrowRight, BookMarked, Check, Plus, Sparkles } from 'lucide-react';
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

  return (
    <article
      className="editorial-card flex h-full flex-col overflow-hidden rounded-2xl"
      data-app-id={app.id}
    >
      {/* iconUrl 未設定 かつ hideFallbackMock=false のときのみコンパクトなタイプ別ミニUIモックを表示 */}
      {!useCompactHeader && (
        <Link to={`/diary/${app.id}`} className="block focus:outline-none">
          <MiniUiMockup app={app} />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {/* Status / neutrality badges — Logpia uses the exact same card layout */}
        <div className="flex flex-wrap items-center gap-1.5">
          {app.status === 'draft' && (
            <span className="inline-flex items-center rounded-full border border-dashed border-[#D4C8B4] bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-medium text-[#8A8075]">
              下書き
            </span>
          )}
          {app.isSelfDev && (
            <span className="inline-flex items-center rounded-full border border-[#D4C8B4] bg-[#F3EDE3] px-2 py-0.5 text-[11px] font-bold text-[#5C544B]">
              運営者開発
            </span>
          )}
          {app.reviewMarkdown && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEEE8] px-2 py-0.5 text-[11px] font-bold text-[#AE4924]">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              実機レビュー
            </span>
          )}
          {app.origin !== '不明' && (
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${
                app.origin === '日本発'
                  ? 'bg-[#FDF3DF] text-[#8A5D17]'
                  : 'bg-[#EEF2FA] text-[#3F5C8E]'
              }`}
            >
              {app.origin}
            </span>
          )}
          {app.isIndie && (
            <span className="inline-flex items-center rounded-full bg-[#F5F1EA] px-2 py-0.5 text-[11px] font-medium text-[#5C544B]">
              個人開発
            </span>
          )}
          {app.accountRequired === '不要' && (
            <span className="inline-flex items-center rounded-full bg-[#E8F3EE] px-2 py-0.5 text-[11px] font-medium text-[#2F6F5E]">
              登録不要
            </span>
          )}
        </div>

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
                  className="h-12 w-12 rounded-2xl border border-[#E6DFD3] bg-white object-cover shadow-xs"
                />
              ) : (
                <span className="font-display flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E6DFD3] bg-[#F3EDE3] text-base font-bold text-[#5C544B]">
                  {getInitialMonogram(app.name)}
                </span>
              )}
            </Link>

            <div className="min-w-0 flex-1">
              <h3 className="jp-phrase-wrap text-[15px] font-bold leading-snug text-[#24201B] sm:text-base">
                <Link
                  to={`/diary/${app.id}`}
                  className="transition-colors hover:text-[#AE4924]"
                >
                  {app.name}
                </Link>
              </h3>
              <p className="mt-0.5 truncate text-xs text-[#8A8075]">
                {app.developer}
                {app.origin !== '不明' ? ` · ${app.origin}` : ''}
                {primaryPrice ? ` · ${primaryPrice}` : ''}
              </p>
              <span className="font-num mt-1 inline-block rounded-md bg-[#F3EDE3] px-1.5 py-0.5 text-[10px] font-medium text-[#8A8075]">
                {app.lastVerified}
              </span>
            </div>
          </div>
        ) : (
          <div className="mt-2.5">
            <h3 className="jp-phrase-wrap text-[15px] font-bold leading-snug text-[#24201B] sm:text-base">
              <Link
                to={`/diary/${app.id}`}
                className="transition-colors hover:text-[#AE4924]"
              >
                {app.name}
              </Link>
            </h3>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="truncate text-xs text-[#8A8075]">{app.developer}</p>
              <span className="font-num shrink-0 rounded-md bg-[#F3EDE3] px-1.5 py-0.5 text-[10px] font-medium text-[#8A8075]">
                {app.lastVerified}
              </span>
            </div>
          </div>
        )}

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5C544B]">
          {app.summary}
        </p>

        {/* Feature pills */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {app.mainTypes.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#FDF3DF] px-2.5 py-0.5 text-[11px] font-medium text-[#8A5D17]"
            >
              {tag}
            </span>
          ))}
          {app.inputStyles
            .filter((style) => style !== '不明')
            .slice(0, 2)
            .map((style) => (
              <span
                key={style}
                className="rounded-full bg-[#EDF3FA] px-2.5 py-0.5 text-[11px] font-medium text-[#36567D]"
              >
                {style}
              </span>
            ))}
          {app.pricing
            .filter((price) => price !== '不明')
            .slice(0, 1)
            .map((price) => (
              <span
                key={price}
                className="rounded-full bg-[#F9ECEA] px-2.5 py-0.5 text-[11px] font-medium text-[#92433B]"
              >
                {price}
              </span>
            ))}
        </div>

        <div className="mt-auto pt-4">
          {app.priceDetail && (
            <p
              className="mb-2 truncate rounded-lg bg-[#FAF7F2] px-2.5 py-1 text-[11px] text-[#6B6258]"
              title={app.priceDetail}
            >
              {app.priceDetail}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F0EAE0] pt-3 text-xs text-[#8A8075]">
            <span className="truncate">{app.platforms.slice(0, 4).join(' / ')}</span>
            {externalReviewCount > 0 && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#2F6F5E]">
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
              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors ${
                selected
                  ? 'border-[#2F6F5E] bg-[#E8F3EE] text-[#2F6F5E]'
                  : 'border-[#E6DFD3] bg-[#FAF7F2] text-[#5C544B] hover:border-[#C85A32] hover:text-[#AE4924]'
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
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#24201B] px-3.5 py-2 text-xs font-bold text-[#FAF7F2] transition-colors hover:bg-[#C85A32]"
            >
              詳細
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

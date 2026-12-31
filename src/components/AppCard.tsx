import { useState } from 'react';
import { ArrowRight, BookMarked, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isSafeMediaUrl } from '../config/embed';
import { useCompare } from '../context/CompareContext';
import { getReviewCountByAppId, hasOperatorReview } from '../data/catalog';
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
  const primaryInput = app.inputStyles.find((s) => s !== '不明');

  // Strict max 2 badges per card
  const badges: Array<{ label: string; accent: boolean }> = [];
  const pushBadge = (label: string | undefined, accent = false) => {
    if (!label || badges.length >= 2) return;
    if (badges.some((b) => b.label === label)) return;
    badges.push({ label, accent });
  };

  if (app.isSelfDev) pushBadge('運営者開発', true);
  if (hasOperatorReview(app)) pushBadge('実機レビューあり', true);
  pushBadge(app.mainTypes[0], false);
  pushBadge(primaryPrice, false);
  pushBadge(app.mainTypes[1], false);

  const badgeLabels = new Set(badges.map((b) => b.label));

  // Low-priority attributes demoted to plain text
  const metaTextParts = [
    app.status === 'draft' ? '下書き' : null,
    app.origin !== '不明' ? app.origin : null,
    app.isIndie ? '個人開発' : null,
    app.accountRequired === '不要' ? '登録不要' : null,
    primaryInput && !badgeLabels.has(primaryInput) ? primaryInput : null,
    primaryPrice && !badgeLabels.has(primaryPrice) ? primaryPrice : null,
  ].filter(Boolean) as string[];

  return (
    <article
      className="modern-card group/card flex h-full flex-col overflow-hidden rounded-[var(--r-card)]"
      data-app-id={app.id}
    >
      {!useCompactHeader && (
        <Link to={`/diary/${app.id}`} className="block">
          <MiniUiMockup app={app} />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        {badges.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {badges.map((badge) => (
              <span
                key={badge.label}
                className={`inline-flex items-center rounded-[var(--r-chip)] px-3 py-1 text-[13px] font-medium leading-[1.3] ${
                  badge.accent
                    ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                    : 'bg-[var(--paper)] text-[var(--ink-2)]'
                }`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        )}

        {useCompactHeader ? (
          <div className="mt-4 flex items-start gap-3">
            <Link
              to={`/diary/${app.id}`}
              className="shrink-0"
              tabIndex={-1}
              aria-hidden="true"
            >
              {hasValidIcon ? (
                <img
                  src={app.iconUrl}
                  alt=""
                  onError={() => setIconFailed(true)}
                  loading="lazy"
                  className="h-12 w-12 rounded-[var(--r-btn)] border border-[var(--line)] bg-[var(--card)] object-cover"
                />
              ) : (
                <span className="flex h-12 w-12 items-center justify-center rounded-[var(--r-btn)] bg-[var(--paper)] text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
                  {getInitialMonogram(app.name)}
                </span>
              )}
            </Link>

            <div className="min-w-0 flex-1">
              <h3 className="jp-phrase-wrap text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
                <Link
                  to={`/diary/${app.id}`}
                  className="transition-colors hover:text-[var(--accent)]"
                >
                  {app.name}
                </Link>
              </h3>
              <p className="mt-1 truncate text-[13px] leading-[1.75] text-[var(--ink-3)]">
                {app.developer}
                <span className="font-num ml-2">{app.lastVerified}</span>
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <h3 className="jp-phrase-wrap text-[18px] font-semibold leading-[1.3] text-[var(--ink)]">
              <Link
                to={`/diary/${app.id}`}
                className="transition-colors hover:text-[var(--accent)]"
              >
                {app.name}
              </Link>
            </h3>
            <div className="mt-1 flex items-center justify-between gap-2 text-[13px] leading-[1.75] text-[var(--ink-3)]">
              <p className="truncate">{app.developer}</p>
              <span className="font-num shrink-0">{app.lastVerified}</span>
            </div>
          </div>
        )}

        <p className="mt-3 line-clamp-2 text-[16px] leading-[1.75] text-[var(--ink-2)]">
          {app.summary}
        </p>

        {metaTextParts.length > 0 && (
          <p className="mt-3 text-[13px] leading-[1.75] text-[var(--ink-3)]">
            {metaTextParts.join(' · ')}
          </p>
        )}

        <div className="mt-auto pt-4">
          {app.priceDetail && (
            <p
              className="font-num mb-2 truncate text-[13px] leading-[1.75] text-[var(--ink-3)]"
              title={app.priceDetail}
            >
              {app.priceDetail}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] leading-[1.75] text-[var(--ink-3)]">
            <span className="truncate">{app.platforms.slice(0, 4).join(' / ')}</span>
            {externalReviewCount > 0 && (
              <span className="font-num inline-flex shrink-0 items-center gap-1 font-medium text-[var(--accent)]">
                <BookMarked className="h-4 w-4" aria-hidden="true" />
                記事 {externalReviewCount}件
              </span>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              id={`compare-toggle-${app.id}`}
              onClick={() => toggleCompare(app.id)}
              aria-pressed={selected}
              className={`inline-flex items-center justify-center gap-2 rounded-[var(--r-btn)] border-0 px-3 py-2 text-[13px] font-medium leading-[1.3] transition-colors ${
                selected
                  ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                  : 'bg-transparent text-[var(--ink-2)] hover:bg-[var(--paper)] hover:text-[var(--ink)]'
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  比較に追加済み
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  比較に追加
                </>
              )}
            </button>
            <Link
              to={`/diary/${app.id}`}
              className="inline-flex items-center justify-center gap-1 rounded-[var(--r-btn)] px-3 py-2 text-[13px] font-semibold leading-[1.3] text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
            >
              詳細
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/card:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

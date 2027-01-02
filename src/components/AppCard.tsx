import { ArrowRight, BookMarked, Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import { getReviewCountByAppId, hasOperatorReview } from '../data/catalog';
import { getToolExampleCountByAppId } from '../data/toolExamples';
import type { DiaryApp } from '../types/diary';
import { AppIcon } from './AppIcon';

interface AppCardProps {
  app: DiaryApp;
}

export function AppCard({ app }: AppCardProps) {
  const { isSelected, toggleCompare } = useCompare();

  const selected = isSelected(app.id);
  const externalReviewCount = getReviewCountByAppId(app.id);
  const toolExampleCount = getToolExampleCountByAppId(app.id);
  const totalArticleCount = externalReviewCount + toolExampleCount;
  const primaryPrice = app.pricing.find((p) => p !== '不明');
  const isGeneral = app.medium === 'general';

  const metaParts = [
    app.origin !== '不明' ? app.origin : null,
    app.isIndie ? '個人開発' : null,
    app.accountRequired === '不要' ? '登録不要' : null,
  ].filter(Boolean) as string[];

  return (
    <article
      className="modern-card group/card flex h-full flex-col rounded-2xl p-5"
      data-app-id={app.id}
    >
      {/* Icon + Title + Developer */}
      <div className="flex items-start gap-3">
        <Link to={`/diary/${app.id}`} className="shrink-0" tabIndex={-1} aria-hidden="true">
          <AppIcon name={app.name} iconUrl={app.iconUrl} size="md" />
        </Link>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {isGeneral && (
              <span className="rounded-md border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600">
                汎用ツール
              </span>
            )}
            {app.isSelfDev && (
              <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-900">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
                運営者開発
              </span>
            )}
            {hasOperatorReview(app) && (
              <span className="inline-flex items-center gap-1 rounded-md border border-blue-200/80 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                使ってみたメモ
              </span>
            )}
            {app.status === 'draft' && (
              <span className="rounded-md border border-dashed border-zinc-300 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                下書き
              </span>
            )}
          </div>

          <h3 className="jp-phrase-wrap mt-1 text-[15px] font-semibold leading-snug tracking-tight text-zinc-950 sm:text-base">
            <Link to={`/diary/${app.id}`} className="transition-colors hover:text-blue-600">
              {app.name}
            </Link>
          </h3>
          <p className="mt-0.5 truncate text-xs text-zinc-500">
            {app.developer}
            {metaParts.length > 0 ? ` · ${metaParts.join(' · ')}` : ''}
          </p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-zinc-600">
        {app.summary}
      </p>

      {/* Monochrome taxonomy chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {app.mainTypes.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-zinc-200/60 bg-zinc-100/80 px-2 py-0.5 text-[11px] font-medium text-zinc-700"
          >
            {tag}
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
            className="font-num mb-2 truncate text-[11px] text-zinc-500"
            title={app.priceDetail}
          >
            {app.priceDetail}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
          <span className="truncate">{app.platforms.slice(0, 4).join(' / ')}</span>
          {totalArticleCount > 0 ? (
            <span className="font-num inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-blue-600">
              <BookMarked className="h-3 w-3" aria-hidden="true" />
              記事 {totalArticleCount}件
            </span>
          ) : (
            <span className="font-num shrink-0 text-[10px] text-zinc-400">
              {app.lastVerified}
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
                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950'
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
    </article>
  );
}

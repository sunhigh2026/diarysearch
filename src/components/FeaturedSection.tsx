import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hasOperatorReview } from '../data/catalog';
import type { DiaryApp } from '../types/diary';
import { MiniUiMockup } from './MiniUiMockup';

interface FeaturedSectionProps {
  apps: DiaryApp[];
}

export function FeaturedSection({ apps }: FeaturedSectionProps) {
  if (apps.length === 0) return null;

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-[13px] font-semibold leading-[1.3] text-[var(--accent)]">
            Pick Up
          </p>
          <h2
            id="featured-heading"
            className="font-display mt-2 text-[24px] font-bold leading-[1.3] text-[var(--ink)]"
          >
            実際に使ってみた特集・注目ピックアップ
          </h2>
        </div>
        <a
          href="#catalog"
          className="group inline-flex items-center gap-1 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
        >
          すべてのアプリを見る
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {apps.map((app) => {
          const primaryBadge = hasOperatorReview(app)
            ? '実機レビューあり'
            : app.isFeatured
              ? '注目'
              : 'ピックアップ';

          return (
            <Link
              key={app.id}
              to={`/diary/${app.id}`}
              className="modern-card group flex flex-col overflow-hidden rounded-[var(--r-card)]"
            >
              <MiniUiMockup app={app} />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-[var(--r-chip)] bg-[var(--accent-soft)] px-3 py-1 text-[13px] font-medium leading-[1.3] text-[var(--ink)]">
                    {primaryBadge}
                  </span>
                  {app.isSelfDev && (
                    <span className="inline-flex items-center rounded-[var(--r-chip)] bg-[var(--paper)] px-3 py-1 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)]">
                      運営者開発
                    </span>
                  )}
                </div>

                <h3 className="jp-phrase-wrap mt-3 text-[18px] font-semibold leading-[1.3] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {app.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[16px] leading-[1.75] text-[var(--ink-2)]">
                  {app.editorialMeta?.verdict || app.summary}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-[13px] leading-[1.3] text-[var(--ink-3)]">
                  <span className="truncate">{app.mainTypes[0] || 'デジタル日記'}</span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--accent)]">
                    詳しく見る
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

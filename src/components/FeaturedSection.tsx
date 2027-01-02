import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hasOperatorReview } from '../data/catalog';
import type { DiaryApp } from '../types/diary';
import { AppIcon } from './AppIcon';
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
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
            Pick Up
          </p>
          <h2
            id="featured-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl"
          >
            使ってみたメモ・注目ピックアップ
          </h2>
        </div>
        <a
          href="#catalog"
          className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-950"
        >
          すべてのアプリを見る
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((app) => (
          <Link
            key={app.id}
            to={`/diary/${app.id}`}
            className="modern-card group flex flex-col overflow-hidden rounded-2xl"
          >
            <MiniUiMockup app={app} />
            <div className="flex flex-1 flex-col p-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-md border border-blue-200/80 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                  {hasOperatorReview(app)
                    ? '使ってみたメモあり'
                    : app.isFeatured
                      ? '注目'
                      : 'ピックアップ'}
                </span>
                {app.isSelfDev && (
                  <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-900">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
                    運営者開発
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex items-center gap-2.5">
                <AppIcon name={app.name} iconUrl={app.iconUrl} size="sm" />
                <h3 className="jp-phrase-wrap min-w-0 text-[15px] font-semibold leading-snug tracking-tight text-zinc-950 group-hover:text-blue-600">
                  {app.name}
                </h3>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-600">
                {app.editorialMeta?.verdict || app.summary}
              </p>

              <div className="mt-auto flex items-center justify-between pt-3 text-xs font-medium text-zinc-500">
                <span className="truncate">{app.mainTypes[0] || 'デジタル日記'}</span>
                <span className="inline-flex shrink-0 items-center gap-0.5 text-zinc-900 group-hover:text-blue-600">
                  詳しく見る
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

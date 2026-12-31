import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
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
      className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#C85A32]">PICK UP</p>
          <h2
            id="featured-heading"
            className="font-display mt-1 text-2xl font-bold tracking-tight text-[#24201B] sm:text-3xl"
          >
            実際に使ってみた特集・注目ピックアップ
          </h2>
        </div>
        <a
          href="#catalog"
          className="inline-flex items-center gap-1 text-sm font-medium text-[#5C544B] hover:text-[#AE4924]"
        >
          すべてのアプリを見る
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {apps.map((app) => (
          <Link
            key={app.id}
            to={`/diary/${app.id}`}
            className="editorial-card group flex flex-col overflow-hidden rounded-2xl focus:outline-none"
          >
            <MiniUiMockup app={app} />
            <div className="flex flex-1 flex-col p-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEEE8] px-2 py-0.5 text-[11px] font-bold text-[#AE4924]">
                  <Star className="h-3 w-3" aria-hidden="true" />
                  {app.reviewMarkdown ? '実機レビューあり' : app.isFeatured ? '注目' : 'ピックアップ'}
                </span>
                {app.isSelfDev && (
                  <span className="inline-flex items-center rounded-full border border-[#D4C8B4] bg-[#F3EDE3] px-2 py-0.5 text-[11px] font-bold text-[#5C544B]">
                    運営者開発
                  </span>
                )}
              </div>

              <h3 className="jp-phrase-wrap mt-2 text-[15px] font-bold leading-snug text-[#24201B] group-hover:text-[#AE4924]">
                {app.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#5C544B]">
                {app.editorialMeta?.verdict || app.summary}
              </p>

              <div className="mt-auto flex items-center justify-between pt-3 text-xs font-medium text-[#AE4924]">
                <span>{app.mainTypes[0] || 'デジタル日記'}</span>
                <span className="inline-flex items-center gap-0.5">
                  詳しく見る
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

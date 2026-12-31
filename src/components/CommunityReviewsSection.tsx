import { BookMarked, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { ReviewLink } from '../types/diary';

interface CommunityReviewsSectionProps {
  appName: string;
  reviews: ReviewLink[];
}

export function CommunityReviewsSection({
  appName,
  reviews,
}: CommunityReviewsSectionProps) {
  return (
    <section
      aria-labelledby="community-reviews-heading"
      className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
            <BookMarked className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="community-reviews-heading"
              className="font-display text-lg font-semibold text-zinc-950 sm:text-xl"
            >
              みんなの「使ってみた」レビュー記事
            </h2>
            <p className="text-xs text-zinc-500">
              外部メディア・個人ブログの参考記事へのリンク（最大5件・画像なしテキスト表示）
            </p>
          </div>
        </div>
        <a
          href={SITE_CONFIG.forms.recommendReview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950"
        >
          記事を推薦する
          <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
        </a>
      </div>

      {reviews.length === 0 ? (
        <p className="mt-4 text-sm text-zinc-500">
          {appName} に関するレビュー記事リンクはまだ登録されていません。おすすめ記事があれば右上のフォームからぜひお寄せください。
        </p>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {reviews.map((review, idx) => (
            <li key={`${review.url}-${idx}`}>
              <a
                href={review.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-4 transition-all duration-150 hover:border-zinc-400 hover:bg-white"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-semibold text-zinc-700">{review.media}</span>
                  {review.isPaid && (
                    <span className="rounded-md border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                      有料記事
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-[15px]">
                    {review.title}
                  </h3>
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600"
                    aria-hidden="true"
                  />
                </div>
                {review.comment && (
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                    {review.comment}
                  </p>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

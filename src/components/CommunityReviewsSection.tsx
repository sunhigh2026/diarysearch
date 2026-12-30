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
      className="rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0EAE0] pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8F3EE] text-[#2F6F5E]">
            <BookMarked className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="community-reviews-heading"
              className="font-display text-xl font-bold text-[#24201B]"
            >
              みんなの「使ってみた」レビュー記事
            </h2>
            <p className="text-xs text-[#8A8075]">
              外部メディア・個人ブログの参考記事へのリンク（最大5件・画像なしテキスト表示）
            </p>
          </div>
        </div>
        <a
          href={SITE_CONFIG.forms.recommendReview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-full border border-[#D4C8B4] bg-[#FAF7F2] px-3.5 py-1.5 text-xs font-bold text-[#24201B] hover:border-[#C85A32] hover:text-[#AE4924]"
        >
          記事を推薦する
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      {reviews.length === 0 ? (
        <p className="mt-4 text-sm text-[#6B6258]">
          {appName} に関するレビュー記事リンクはまだ登録されていません。おすすめ記事があれば右上のフォームからぜひお寄せください。
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {reviews.map((review, idx) => (
            <li key={`${review.url}-${idx}`}>
              <a
                href={review.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2] p-4 transition-colors hover:border-[#C85A32] hover:bg-white"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#2F6F5E]">{review.media}</span>
                  {review.isPaid && (
                    <span className="rounded-full bg-[#FDF3DF] px-2 py-0.5 text-[11px] font-bold text-[#8A5D17]">
                      有料記事
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold leading-snug text-[#24201B] group-hover:text-[#AE4924] sm:text-base">
                    {review.title}
                  </h3>
                  <ExternalLink
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8A8075] group-hover:text-[#C85A32]"
                    aria-hidden="true"
                  />
                </div>
                {review.comment && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C544B] sm:text-sm">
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

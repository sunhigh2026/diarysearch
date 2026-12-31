import type { ReactNode } from 'react';
import { CheckCircle2, Image as ImageIcon, MinusCircle, PenLine } from 'lucide-react';
import { isSafeMediaUrl } from '../config/embed';
import type { DiaryApp } from '../types/diary';

function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#24201B]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function SimpleMarkdown({ markdown }: { markdown: string }) {
  const lines = markdown.split(/\r?\n/);
  const blocks: ReactNode[] = [];
  let listBuffer: string[] = [];

  const flushList = (keyPrefix: number) => {
    if (listBuffer.length === 0) return;
    blocks.push(
      <ul key={`list-${keyPrefix}`} className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#453E36]">
        {listBuffer.map((item, i) => (
          <li key={i}>{renderInlineBold(item)}</li>
        ))}
      </ul>
    );
    listBuffer = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(idx);
      return;
    }
    if (line.startsWith('### ')) {
      flushList(idx);
      blocks.push(
        <h3 key={`h3-${idx}`} className="pt-2 text-base font-bold text-[#24201B]">
          {line.slice(4)}
        </h3>
      );
      return;
    }
    if (line.startsWith('## ')) {
      flushList(idx);
      blocks.push(
        <h3 key={`h2-${idx}`} className="pt-2 text-lg font-bold text-[#24201B]">
          {line.slice(3)}
        </h3>
      );
      return;
    }
    if (line.startsWith('- ') || line.startsWith('* ')) {
      listBuffer.push(line.slice(2));
      return;
    }
    flushList(idx);
    blocks.push(
      <p key={`p-${idx}`} className="text-sm leading-relaxed text-[#453E36]">
        {renderInlineBold(line)}
      </p>
    );
  });
  flushList(lines.length);

  return <div className="space-y-3">{blocks}</div>;
}

interface OperatorReviewSectionProps {
  app: DiaryApp;
}

export function OperatorReviewSection({ app }: OperatorReviewSectionProps) {
  const safeScreenshots = (app.screenshots || []).filter((shot) =>
    isSafeMediaUrl(shot.src)
  );
  const hasReview = Boolean(app.reviewMarkdown);
  const hasScreenshots = safeScreenshots.length > 0;

  if (!hasReview && !hasScreenshots) return null;

  return (
    <section
      aria-labelledby="operator-review-heading"
      className="rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0EAE0] pb-4">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FCEEE8] text-[#AE4924]">
            {hasReview ? (
              <PenLine className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2
              id="operator-review-heading"
              className="font-display text-xl font-bold text-[#24201B]"
            >
              {hasReview ? '運営者の実機レビュー' : '実機スクリーンショット'}
            </h2>
            {app.editorialMeta?.testedOn && (
              <p className="font-num text-xs text-[#8A8075]">
                確認日：{app.editorialMeta.testedOn}
              </p>
            )}
          </div>
        </div>
        {app.isSelfDev && (
          <span className="rounded-full border border-[#D4C8B4] bg-[#F3EDE3] px-3 py-1 text-xs font-bold text-[#5C544B]">
            運営者開発アプリの解説
          </span>
        )}
      </div>

      {hasReview && app.editorialMeta?.verdict && (
        <p className="mt-4 rounded-2xl bg-[#FAF7F2] px-4 py-3 text-sm font-medium leading-relaxed text-[#24201B]">
          {app.editorialMeta.verdict}
        </p>
      )}

      {hasReview && (app.editorialMeta?.pros?.length || app.editorialMeta?.cons?.length) && (
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {app.editorialMeta.pros && app.editorialMeta.pros.length > 0 && (
            <div className="rounded-2xl border border-[#D3E5DC] bg-[#F2F8F5] p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#2F6F5E]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                よかった点
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#2F4D42] sm:text-sm">
                {app.editorialMeta.pros.map((item, idx) => (
                  <li key={idx}>・{item}</li>
                ))}
              </ul>
            </div>
          )}
          {app.editorialMeta.cons && app.editorialMeta.cons.length > 0 && (
            <div className="rounded-2xl border border-[#ECD6D0] bg-[#FDF5F3] p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#9A4236]">
                <MinusCircle className="h-4 w-4" aria-hidden="true" />
                気になった点・注意点
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#5C3A35] sm:text-sm">
                {app.editorialMeta.cons.map((item, idx) => (
                  <li key={idx}>・{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {app.reviewMarkdown && (
        <div className="mt-5">
          <SimpleMarkdown markdown={app.reviewMarkdown} />
        </div>
      )}

      {hasScreenshots && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {safeScreenshots.map((shot, idx) => (
            <figure
              key={`${shot.src}-${idx}`}
              className="overflow-hidden rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2]"
            >
              <img
                src={shot.src}
                alt={shot.caption}
                className="w-full object-cover"
                loading="lazy"
              />
              <figcaption className="px-3.5 py-2.5 text-xs text-[#5C544B]">
                {shot.caption && (
                  <span className="block font-medium text-[#24201B]">{shot.caption}</span>
                )}
                {shot.credit && (
                  <span className="mt-0.5 block text-[11px] text-[#8A8075]">
                    出典：{shot.credit}
                  </span>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

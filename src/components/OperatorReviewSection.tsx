import type { ReactNode } from 'react';
import { CheckCircle2, Image as ImageIcon, MinusCircle, PenLine } from 'lucide-react';
import { isSafeMediaUrl } from '../config/embed';
import type { DiaryApp } from '../types/diary';

function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-zinc-950">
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
      <ul key={`list-${keyPrefix}`} className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-700">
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
        <h3 key={`h3-${idx}`} className="pt-2 text-base font-semibold tracking-tight text-zinc-950">
          {line.slice(4)}
        </h3>
      );
      return;
    }
    if (line.startsWith('## ')) {
      flushList(idx);
      blocks.push(
        <h3 key={`h2-${idx}`} className="pt-2 text-lg font-semibold tracking-tight text-zinc-950">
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
      <p key={`p-${idx}`} className="text-sm leading-relaxed text-zinc-700">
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
      className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200/80 bg-blue-50 text-blue-600">
            {hasReview ? (
              <PenLine className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2
              id="operator-review-heading"
              className="font-display text-lg font-semibold text-zinc-950 sm:text-xl"
            >
              {hasReview ? '運営者の実機レビュー' : '実機スクリーンショット'}
            </h2>
            {app.editorialMeta?.testedOn && (
              <p className="font-num text-xs text-zinc-500">
                確認日：{app.editorialMeta.testedOn}
              </p>
            )}
          </div>
        </div>
        {app.isSelfDev && (
          <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-xs font-semibold text-zinc-800">
            <span className="h-1.5 w-1.5 rounded-full bg-zinc-900" aria-hidden="true" />
            運営者開発アプリの解説
          </span>
        )}
      </div>

      {hasReview && app.editorialMeta?.verdict && (
        <p className="mt-5 rounded-r-xl border-l-2 border-blue-600 bg-[#FAFAFA] px-4 py-3 text-sm font-medium leading-relaxed text-zinc-900">
          {app.editorialMeta.verdict}
        </p>
      )}

      {hasReview && (app.editorialMeta?.pros?.length || app.editorialMeta?.cons?.length) && (
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {app.editorialMeta.pros && app.editorialMeta.pros.length > 0 && (
            <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-zinc-950 sm:text-sm">
                <CheckCircle2 className="h-4 w-4 text-blue-600" aria-hidden="true" />
                よかった点
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-700 sm:text-[13px]">
                {app.editorialMeta.pros.map((item, idx) => (
                  <li key={idx}>・{item}</li>
                ))}
              </ul>
            </div>
          )}
          {app.editorialMeta.cons && app.editorialMeta.cons.length > 0 && (
            <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-zinc-950 sm:text-sm">
                <MinusCircle className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                気になった点・注意点
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-zinc-700 sm:text-[13px]">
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
              className="overflow-hidden rounded-xl border border-zinc-200/80 bg-[#FAFAFA]"
            >
              <img
                src={shot.src}
                alt={shot.caption}
                className="w-full object-cover"
                loading="lazy"
              />
              <figcaption className="border-t border-zinc-100 px-3.5 py-2.5 text-xs text-zinc-600">
                {shot.caption && (
                  <span className="block font-medium text-zinc-900">{shot.caption}</span>
                )}
                {shot.credit && (
                  <span className="mt-0.5 block text-[11px] text-zinc-500">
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

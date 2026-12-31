import type { ReactNode } from 'react';
import { CheckCircle2, Image as ImageIcon, MinusCircle, PenLine, ZoomIn } from 'lucide-react';
import { isSafeMediaUrl } from '../config/embed';
import type { DiaryApp, DiaryScreenshot } from '../types/diary';

function renderInlineBold(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--ink)]">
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
      <ul key={`list-${keyPrefix}`} className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--ink-2)]">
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
        <h3 key={`h3-${idx}`} className="pt-2 text-base font-semibold tracking-tight text-[var(--ink)]">
          {line.slice(4)}
        </h3>
      );
      return;
    }
    if (line.startsWith('## ')) {
      flushList(idx);
      blocks.push(
        <h3 key={`h2-${idx}`} className="pt-2 text-lg font-semibold tracking-tight text-[var(--ink)]">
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
      <p key={`p-${idx}`} className="text-sm leading-relaxed text-[var(--ink-2)]">
        {renderInlineBold(line)}
      </p>
    );
  });
  flushList(lines.length);

  return <div className="space-y-3">{blocks}</div>;
}

function resolveScreenshotEnvLabel(
  screenshots: DiaryScreenshot[],
  reviewMarkdown?: string
): string {
  for (const shot of screenshots) {
    const match = shot.credit?.match(/実機[（(]([^）)]+)[）)]/);
    if (match?.[1]) return match[1].trim();
  }
  if (reviewMarkdown) {
    const match = reviewMarkdown.match(/検証環境[:：]\s*([^／/\n]+)/);
    if (match?.[1]) return match[1].trim();
  }
  return '';
}

interface OperatorReviewSectionProps {
  app: DiaryApp;
  onOpenLightbox?: (index: number) => void;
}

export function OperatorReviewSection({ app, onOpenLightbox }: OperatorReviewSectionProps) {
  const safeScreenshots = (app.screenshots || []).filter((shot) =>
    isSafeMediaUrl(shot.src)
  );
  const hasReview = Boolean(app.reviewMarkdown);
  const hasScreenshots = safeScreenshots.length > 0;

  if (!hasReview && !hasScreenshots) return null;

  const envLabel = hasScreenshots
    ? resolveScreenshotEnvLabel(safeScreenshots, app.reviewMarkdown)
    : '';
  const sourceLine = hasScreenshots
    ? `※掲載画面は${envLabel ? `${envLabel}` : ''}実機より引用（${app.name} / ${app.developer}）`
    : '';

  return (
    <section
      aria-labelledby="operator-review-heading"
      className="rounded-[var(--r-card)] bg-[var(--card)] p-6 shadow-[var(--shadow)] sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-[var(--r-btn)] bg-[var(--accent-soft)] text-[var(--accent)]">
            {hasReview ? (
              <PenLine className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2
              id="operator-review-heading"
              className="font-display text-lg font-semibold text-[var(--ink)] sm:text-xl"
            >
              {hasReview ? '運営者の実機レビュー' : '実機スクリーンショット'}
            </h2>
            {app.editorialMeta?.testedOn && (
              <p className="font-num text-xs text-[var(--ink-3)]">
                確認日：{app.editorialMeta.testedOn}
              </p>
            )}
          </div>
        </div>
        {app.isSelfDev && (
          <span className="inline-flex items-center gap-1 rounded-[var(--r-chip)] bg-[var(--paper)] px-3 py-1 text-xs font-semibold text-[var(--ink-2)]">
            運営者開発アプリの解説
          </span>
        )}
      </div>

      {hasReview && app.editorialMeta?.verdict && (
        <p className="mt-5 rounded-r-xl border-l-2 border-[var(--accent)] bg-[var(--paper)] px-4 py-3 text-sm font-medium leading-relaxed text-[var(--ink)]">
          {app.editorialMeta.verdict}
        </p>
      )}

      {hasReview && (app.editorialMeta?.pros?.length || app.editorialMeta?.cons?.length) && (
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {app.editorialMeta.pros && app.editorialMeta.pros.length > 0 && (
            <div className="rounded-[var(--r-btn)] bg-[var(--ok-bg)] p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ok)] sm:text-sm">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                よかった点
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--ink-2)] sm:text-[13px]">
                {app.editorialMeta.pros.map((item, idx) => (
                  <li key={idx}>・{item}</li>
                ))}
              </ul>
            </div>
          )}
          {app.editorialMeta.cons && app.editorialMeta.cons.length > 0 && (
            <div className="rounded-[var(--r-btn)] bg-[var(--warn-bg)] p-4">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold text-[var(--warn)] sm:text-sm">
                <MinusCircle className="h-4 w-4" aria-hidden="true" />
                気になった点・注意点
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--ink-2)] sm:text-[13px]">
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
        <div className="mt-6">
          <div
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
            aria-label="実機スクリーンショットギャラリー"
          >
            {safeScreenshots.map((shot, idx) => (
              <figure
                key={`${shot.src}-${idx}`}
                className="flex w-[210px] shrink-0 snap-start flex-col items-center sm:w-auto sm:shrink"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox?.(idx)}
                  aria-label={`${shot.caption || `スクリーンショット ${idx + 1}`} を拡大表示`}
                  className="group relative flex w-full items-center justify-center rounded-[var(--r-card)] bg-[var(--paper)] p-3 transition-colors hover:bg-[var(--accent-soft)]/50"
                >
                  <div className="relative overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--card)] p-1 shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
                    <img
                      src={shot.src}
                      alt={shot.caption || `${app.name} のスクリーンショット ${idx + 1}`}
                      className="block max-h-[300px] w-auto max-w-full rounded-[15px] bg-white object-contain sm:max-h-[320px]"
                      loading="lazy"
                    />
                    <span
                      className="pointer-events-none absolute bottom-2 right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                      aria-hidden="true"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
                {shot.caption && (
                  <figcaption
                    className="mt-2 line-clamp-1 w-full px-1 text-center text-xs text-[var(--ink-2)]"
                    title={shot.caption}
                  >
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>

          {sourceLine && (
            <p className="mt-4 text-xs text-zinc-400">
              {sourceLine}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

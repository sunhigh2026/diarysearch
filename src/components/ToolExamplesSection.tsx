import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { ToolExample } from '../types/diary';

interface ToolExamplesSectionProps {
  appName: string;
  examples: ToolExample[];
}

export function ToolExamplesSection({ appName, examples }: ToolExamplesSectionProps) {
  const [selectedStyle, setSelectedStyle] = useState<string>('');

  const availableStyles = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of examples) {
      for (const s of item.styles) {
        counts.set(s, (counts.get(s) || 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => (b[1] !== a[1] ? b[1] - a[1] : a[0].localeCompare(b[0], 'ja')))
      .map(([style]) => style);
  }, [examples]);

  const visibleExamples = useMemo(() => {
    if (!selectedStyle) return examples;
    return examples.filter((item) => item.styles.includes(selectedStyle));
  }, [examples, selectedStyle]);

  if (examples.length === 0) return null;

  return (
    <section
      aria-labelledby="tool-examples-heading"
      className="rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-100 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="tool-examples-heading"
              className="font-display text-lg font-semibold text-zinc-950 sm:text-xl"
            >
              みんなの運用実例・体験記リンク
            </h2>
            <p className="text-xs text-zinc-500">
              {appName} を使った日記の続け方やテンプレート紹介記事（画像なしテキスト表示）
            </p>
          </div>
        </div>
        <a
          href={SITE_CONFIG.forms.recommendReview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950"
        >
          実例記事を推薦する
          <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
        </a>
      </div>

      {examples.length > 1 && availableStyles.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="運用スタイルで絞り込む">
          <button
            type="button"
            aria-pressed={selectedStyle === ''}
            onClick={() => setSelectedStyle('')}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
              selectedStyle === ''
                ? 'border-zinc-950 bg-zinc-950 text-white'
                : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100'
            }`}
          >
            すべて
          </button>
          {availableStyles.map((style) => {
            const active = selectedStyle === style;
            return (
              <button
                key={style}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedStyle(active ? '' : style)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'border-zinc-950 bg-zinc-950 text-white'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100'
                }`}
              >
                {style}
              </button>
            );
          })}
        </div>
      )}

      <ul className="mt-4 space-y-2.5">
        {visibleExamples.map((item) => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-4 transition-all duration-150 hover:border-zinc-400 hover:bg-white"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-zinc-700">{item.sourceName}</span>
                {item.isPaid && (
                  <span className="rounded-md border border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-zinc-700">
                    有料記事
                  </span>
                )}
                {item.status === 'draft' && (
                  <span className="rounded-md border border-dashed border-zinc-300 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                    下書き
                  </span>
                )}
                <span className="font-num ml-auto text-[11px] text-zinc-400">
                  {item.updatedAt}
                </span>
              </div>

              <div className="mt-1.5 flex items-start justify-between gap-3">
                <h3 className="jp-phrase-wrap text-sm font-semibold leading-snug text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-[15px]">
                  {item.title}
                </h3>
                <ExternalLink
                  className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-blue-600"
                  aria-hidden="true"
                />
              </div>

              {item.comment && (
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 sm:text-[13px]">
                  {item.comment}
                </p>
              )}

              {item.styles.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.styles.map((style) => (
                    <span
                      key={style}
                      className="rounded-md border border-zinc-200/70 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-600"
                    >
                      {style}
                    </span>
                  ))}
                </div>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

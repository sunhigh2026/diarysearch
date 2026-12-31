import { Scale, Trash2, X } from 'lucide-react';
import { MAX_COMPARE_ITEMS, useCompare } from '../context/CompareContext';

export function CompareTray() {
  const { compareApps, removeCompare, clearCompare, openModal } = useCompare();

  if (compareApps.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="比較トレイ"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4"
    >
      <div className="pointer-events-auto mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 rounded-[var(--r-card)] bg-[var(--card)]/95 px-5 py-4 text-[var(--ink)] shadow-[var(--shadow)] backdrop-blur-md">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <span className="font-num inline-flex items-center gap-2 text-[13px] font-semibold leading-[1.3] text-[var(--ink)]">
            <Scale className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            比較中 {compareApps.length}/{MAX_COMPARE_ITEMS}
          </span>
          {compareApps.map((app) => (
            <span
              key={app.id}
              className="inline-flex items-center gap-2 rounded-[var(--r-chip)] bg-[var(--paper)] px-3 py-1 text-[13px] font-medium leading-[1.3] text-[var(--ink)]"
            >
              <span className="max-w-[140px] truncate">{app.name}</span>
              <button
                type="button"
                onClick={() => removeCompare(app.id)}
                className="rounded-[var(--r-chip)] border-0 bg-transparent p-1 text-[var(--ink-3)] transition-colors hover:text-[var(--accent)]"
                aria-label={`${app.name}を比較から外す`}
              >
                <X className="h-4 w-4" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1 rounded-[var(--r-btn)] border-0 bg-transparent px-3 py-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:text-[var(--accent)]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            クリア
          </button>
          <button
            type="button"
            id="open-compare-modal"
            onClick={openModal}
            className="inline-flex items-center gap-2 rounded-[var(--r-btn)] border-0 bg-[var(--accent)] px-4 py-2 text-[13px] font-semibold leading-[1.3] text-white transition-opacity hover:opacity-90"
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
            並べて比較する
          </button>
        </div>
      </div>
    </div>
  );
}

import { Scale, Trash2, X } from 'lucide-react';
import { MAX_COMPARE_ITEMS, useCompare } from '../context/CompareContext';
import { AppIcon } from './AppIcon';

export function CompareTray() {
  const { compareApps, removeCompare, clearCompare, openModal } = useCompare();

  if (compareApps.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="比較トレイ"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-40 px-4"
    >
      <div className="pointer-events-auto mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-white/90 px-4 py-3 text-zinc-950 shadow-lg backdrop-blur-md">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <span className="font-num inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
            <Scale className="h-4 w-4 text-blue-600" aria-hidden="true" />
            比較中 {compareApps.length}/{MAX_COMPARE_ITEMS}
          </span>
          {compareApps.map((app) => (
            <span
              key={app.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-800"
            >
              <AppIcon name={app.name} iconUrl={app.iconUrl} size="xs" />
              <span className="max-w-[140px] truncate">{app.name}</span>
              <button
                type="button"
                onClick={() => removeCompare(app.id)}
                className="rounded p-0.5 text-zinc-400 transition-colors hover:bg-zinc-200 hover:text-zinc-900"
                aria-label={`${app.name}を比較から外す`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            クリア
          </button>
          <button
            type="button"
            id="open-compare-modal"
            onClick={openModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
            並べて比較する
          </button>
        </div>
      </div>
    </div>
  );
}

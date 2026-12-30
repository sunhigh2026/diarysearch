import { Scale, Trash2, X } from 'lucide-react';
import { MAX_COMPARE_ITEMS, useCompare } from '../context/CompareContext';

export function CompareTray() {
  const { compareApps, removeCompare, clearCompare, openModal } = useCompare();

  if (compareApps.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="比較トレイ"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#D4C8B4] bg-[#24201B]/95 px-4 py-3 text-[#FAF7F2] shadow-2xl backdrop-blur"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <span className="font-num inline-flex items-center gap-1.5 text-xs font-bold text-[#F3EDE3]">
            <Scale className="h-4 w-4 text-[#F3A98A]" aria-hidden="true" />
            比較中 {compareApps.length}/{MAX_COMPARE_ITEMS}
          </span>
          {compareApps.map((app) => (
            <span
              key={app.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-medium text-white"
            >
              <span className="max-w-[140px] truncate">{app.name}</span>
              <button
                type="button"
                onClick={() => removeCompare(app.id)}
                className="rounded-full p-0.5 text-white/70 hover:bg-white/20 hover:text-white"
                aria-label={`${app.name}を比較から外す`}
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearCompare}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            クリア
          </button>
          <button
            type="button"
            id="open-compare-modal"
            onClick={openModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C85A32] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#DF6B41] sm:text-sm"
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
            並べて比較する
          </button>
        </div>
      </div>
    </div>
  );
}

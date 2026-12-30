import { useEffect, useRef } from 'react';
import { ExternalLink, Scale, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import type { DiaryApp } from '../types/diary';
import { MiniUiMockup } from './MiniUiMockup';

interface SpecRow {
  label: string;
  render: (app: DiaryApp) => string;
}

const SPEC_ROWS: SpecRow[] = [
  { label: '開発者', render: (app) => app.developer },
  { label: '開発元地域', render: (app) => app.origin },
  {
    label: '区分',
    render: (app) => {
      const tags: string[] = [];
      if (app.isSelfDev) tags.push('運営者開発');
      if (app.isIndie) tags.push('個人開発');
      return tags.length > 0 ? tags.join(' / ') : '企業・チーム';
    },
  },
  { label: '概要', render: (app) => app.summary },
  { label: '特徴・タグ', render: (app) => app.mainTypes.join('、') || '—' },
  { label: '入力スタイル', render: (app) => app.inputStyles.join('、') || '—' },
  { label: '対応OS', render: (app) => app.platforms.join('、') || '—' },
  { label: 'データ保存先', render: (app) => app.storage.join('、') || '—' },
  { label: 'データ出力・DL', render: (app) => app.exportFormats.join('、') || '—' },
  { label: 'こだわり機能', render: (app) => app.features.join('、') || '—' },
  { label: '料金体系', render: (app) => app.pricing.join('、') || '—' },
  { label: '料金詳細', render: (app) => app.priceDetail || '—' },
  { label: 'アカウント要否', render: (app) => app.accountRequired },
  { label: '更新日', render: (app) => app.lastVerified },
];

export function CompareModal() {
  const { compareApps, isModalOpen, closeModal, removeCompare } = useCompare();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isModalOpen) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen, closeModal]);

  if (!isModalOpen || compareApps.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#24201B]/55 backdrop-blur-[2px]"
        aria-label="比較モーダルを閉じる"
        onClick={closeModal}
      />

      <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-[#E6DFD3] bg-[#FAF7F2] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6DFD3] bg-white px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-[#C85A32]" aria-hidden="true" />
            <h2 id="compare-modal-title" className="font-display text-lg font-bold text-[#24201B] sm:text-xl">
              日記アプリの横並び比較（{compareApps.length}件）
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6DFD3] bg-[#FAF7F2] text-[#24201B] hover:bg-[#F3EDE3]"
            aria-label="比較モーダルを閉じる"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="subtle-scroll flex-1 overflow-auto p-4 sm:p-6">
          <div className="overflow-x-auto rounded-2xl border border-[#E6DFD3] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6DFD3] bg-[#FAF7F2]">
                  <th className="w-36 p-4 align-top text-xs font-bold text-[#8A8075]">
                    比較項目
                  </th>
                  {compareApps.map((app) => (
                    <th key={app.id} className="w-1/3 min-w-[210px] border-l border-[#EAE3D7] p-4 align-top">
                      <div className="overflow-hidden rounded-xl border border-[#E6DFD3]">
                        <MiniUiMockup app={app} />
                      </div>
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div>
                          <Link
                            to={`/diary/${app.id}`}
                            onClick={closeModal}
                            className="text-base font-bold text-[#24201B] hover:text-[#AE4924]"
                          >
                            {app.name}
                          </Link>
                          {app.isSelfDev && (
                            <span className="ml-2 inline-block rounded-full border border-[#D4C8B4] bg-[#F3EDE3] px-2 py-0.5 text-[10px] font-bold text-[#5C544B]">
                              運営者開発
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCompare(app.id)}
                          className="rounded-full p-1 text-[#8A8075] hover:bg-[#F3EDE3] hover:text-[#24201B]"
                          aria-label={`${app.name}を比較から外す`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE3D7]">
                {SPEC_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="bg-[#FAF7F2]/60 p-3.5 align-top text-xs font-bold text-[#5C544B]">
                      {row.label}
                    </th>
                    {compareApps.map((app) => (
                      <td
                        key={`${app.id}-${row.label}`}
                        className="border-l border-[#EAE3D7] p-3.5 align-top text-xs leading-relaxed text-[#24201B] sm:text-sm"
                      >
                        {row.render(app)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th className="bg-[#FAF7F2]/60 p-3.5 align-top text-xs font-bold text-[#5C544B]">
                    リンク
                  </th>
                  {compareApps.map((app) => (
                    <td
                      key={`${app.id}-links`}
                      className="border-l border-[#EAE3D7] p-3.5 align-top"
                    >
                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={`/diary/${app.id}`}
                          onClick={closeModal}
                          className="rounded-lg bg-[#24201B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#C85A32]"
                        >
                          詳細ページ
                        </Link>
                        {app.urlOfficial && (
                          <a
                            href={app.urlOfficial}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-[#D4C8B4] bg-white px-3 py-1.5 text-xs font-bold text-[#24201B] hover:border-[#C85A32] hover:text-[#AE4924]"
                          >
                            公式
                            <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import { ExternalLink, Scale, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import type { DiaryApp } from '../types/diary';
import { AppIcon } from './AppIcon';

interface SpecRow {
  label: string;
  render: (app: DiaryApp) => string;
  isNumeric?: boolean;
}

const SPEC_ROWS: SpecRow[] = [
  {
    label: '形式',
    render: (app) =>
      app.medium === 'general' ? '汎用ツール' : app.medium === 'paper' ? '紙日記' : '日記専用アプリ',
  },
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
  { label: '料金詳細', render: (app) => app.priceDetail || '—', isNumeric: true },
  { label: '有料でできること', render: (app) => app.paidFeatures || '—' },
  { label: 'アカウント要否', render: (app) => app.accountRequired },
  { label: '更新日', render: (app) => app.lastVerified, isNumeric: true },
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
        className="absolute inset-0 bg-zinc-950/40 backdrop-blur-[2px]"
        aria-label="比較モーダルを閉じる"
        onClick={closeModal}
      />

      <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-zinc-100 bg-white px-5 py-4 sm:px-6">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-blue-600" aria-hidden="true" />
            <h2
              id="compare-modal-title"
              className="font-num text-base font-semibold tracking-tight text-zinc-950 sm:text-lg"
            >
              アプリ・ツールの横並び比較（{compareApps.length}件）
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
            aria-label="比較モーダルを閉じる"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="subtle-scroll flex-1 overflow-auto bg-[#FAFAFA] p-4 sm:p-6">
          <div className="overflow-x-auto rounded-xl border border-zinc-200/80 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200/80 bg-[#FAFAFA]">
                  <th className="w-36 p-4 align-top text-xs font-semibold text-zinc-500">
                    比較項目
                  </th>
                  {compareApps.map((app) => (
                    <th key={app.id} className="w-1/3 min-w-[210px] border-l border-zinc-100 p-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <AppIcon name={app.name} iconUrl={app.iconUrl} size="sm" />
                          <div className="min-w-0">
                            <Link
                              to={`/diary/${app.id}`}
                              onClick={closeModal}
                              className="jp-phrase-wrap text-sm font-semibold text-zinc-950 transition-colors hover:text-blue-600 sm:text-[15px]"
                            >
                              {app.name}
                            </Link>
                            <div className="mt-1 flex flex-wrap gap-1">
                              {app.medium === 'general' && (
                                <span className="rounded-md border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-zinc-600">
                                  汎用ツール
                                </span>
                              )}
                              {app.isSelfDev && (
                                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-800">
                                  運営者開発
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCompare(app.id)}
                          className="rounded-md p-1 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                          aria-label={`${app.name}を比較から外す`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {SPEC_ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="bg-[#FAFAFA]/70 p-3.5 align-top text-xs font-medium text-zinc-500">
                      {row.label}
                    </th>
                    {compareApps.map((app) => (
                      <td
                        key={`${app.id}-${row.label}`}
                        className={`border-l border-zinc-100 p-3.5 align-top text-xs leading-relaxed text-zinc-800 sm:text-[13px] ${
                          row.isNumeric ? 'font-num' : ''
                        }`}
                      >
                        {row.render(app)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th className="bg-[#FAFAFA]/70 p-3.5 align-top text-xs font-medium text-zinc-500">
                    リンク
                  </th>
                  {compareApps.map((app) => (
                    <td
                      key={`${app.id}-links`}
                      className="border-l border-zinc-100 p-3.5 align-top"
                    >
                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={`/diary/${app.id}`}
                          onClick={closeModal}
                          className="rounded-lg bg-zinc-950 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
                        >
                          詳細ページ
                        </Link>
                        {app.urlOfficial && (
                          <a
                            href={app.urlOfficial}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
                          >
                            公式
                            <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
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

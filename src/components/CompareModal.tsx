import { useEffect, useRef } from 'react';
import { ExternalLink, Scale, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';
import type { DiaryApp } from '../types/diary';
import { MiniUiMockup } from './MiniUiMockup';

interface SpecRow {
  label: string;
  render: (app: DiaryApp) => string;
  isNumeric?: boolean;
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
  { label: '料金詳細', render: (app) => app.priceDetail || '—', isNumeric: true },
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[var(--ink)]/40 backdrop-blur-[2px]"
        aria-label="比較モーダルを閉じる"
        onClick={closeModal}
      />

      <div className="relative flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[var(--r-card)] bg-[var(--card)] shadow-[var(--shadow)]">
        <div className="flex items-center justify-between bg-[var(--card)] px-6 py-4">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
            <h2
              id="compare-modal-title"
              className="font-display font-num text-[18px] font-semibold leading-[1.3] text-[var(--ink)]"
            >
              日記アプリの横並び比較（{compareApps.length}件）
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeModal}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--r-btn)] border-0 bg-transparent text-[var(--ink-2)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)]"
            aria-label="比較モーダルを閉じる"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="subtle-scroll flex-1 overflow-auto bg-[var(--paper)] p-4 sm:p-6">
          <div className="overflow-x-auto rounded-[var(--r-card)] bg-[var(--card)] shadow-[var(--shadow)]">
            <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
              <thead>
                <tr className="bg-[var(--paper)]/60">
                  <th className="w-36 p-4 align-top text-[13px] font-semibold leading-[1.3] text-[var(--ink-3)]">
                    比較項目
                  </th>
                  {compareApps.map((app) => (
                    <th key={app.id} className="w-1/3 min-w-[220px] p-4 align-top">
                      <div className="overflow-hidden rounded-[var(--r-btn)]">
                        <MiniUiMockup app={app} />
                      </div>
                      <div className="mt-3 flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            to={`/diary/${app.id}`}
                            onClick={closeModal}
                            className="jp-phrase-wrap text-[16px] font-semibold leading-[1.3] text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                          >
                            {app.name}
                          </Link>
                          {app.isSelfDev && (
                            <span className="ml-2 inline-flex items-center rounded-[var(--r-chip)] bg-[var(--accent-soft)] px-2 py-1 text-[13px] font-medium leading-[1.3] text-[var(--ink)]">
                              運営者開発
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeCompare(app.id)}
                          className="rounded-[var(--r-btn)] border-0 bg-transparent p-1 text-[var(--ink-3)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--ink)]"
                          aria-label={`${app.name}を比較から外す`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SPEC_ROWS.map((row) => (
                  <tr key={row.label} className="border-t border-[var(--line)]">
                    <th className="bg-[var(--paper)]/40 p-4 align-top text-[13px] font-medium leading-[1.75] text-[var(--ink-3)]">
                      {row.label}
                    </th>
                    {compareApps.map((app) => (
                      <td
                        key={`${app.id}-${row.label}`}
                        className={`p-4 align-top text-[13px] leading-[1.75] text-[var(--ink-2)] ${
                          row.isNumeric ? 'font-num' : ''
                        }`}
                      >
                        {row.render(app)}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="border-t border-[var(--line)]">
                  <th className="bg-[var(--paper)]/40 p-4 align-top text-[13px] font-medium leading-[1.75] text-[var(--ink-3)]">
                    リンク
                  </th>
                  {compareApps.map((app) => (
                    <td
                      key={`${app.id}-links`}
                      className="p-4 align-top"
                    >
                      <div className="flex flex-wrap gap-2">
                        <Link
                          to={`/diary/${app.id}`}
                          onClick={closeModal}
                          className="rounded-[var(--r-btn)] bg-[var(--accent-soft)] px-3 py-2 text-[13px] font-semibold leading-[1.3] text-[var(--accent)] transition-opacity hover:opacity-80"
                        >
                          詳細ページ
                        </Link>
                        {app.urlOfficial && (
                          <a
                            href={app.urlOfficial}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-[var(--r-btn)] bg-transparent px-3 py-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--accent)]"
                          >
                            公式
                            <ExternalLink className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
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

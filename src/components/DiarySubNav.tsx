import { NavLink } from 'react-router-dom';
import { PUBLISHED_DIGITAL_DIARIES } from '../data/catalog';
import { PUBLISHED_TOOL_EXAMPLES } from '../data/toolExamples';

export function DiarySubNav() {
  return (
    <div className="bg-[var(--paper)]">
      <nav
        aria-label="日記アプリコンシェルジュ内の移動"
        className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2 sm:px-6 lg:px-8"
      >
        <NavLink
          to="/diary"
          end
          id="subnav-diary-apps"
          className={({ isActive }) =>
            `inline-flex shrink-0 items-center gap-2 rounded-[var(--r-chip)] px-4 py-2 text-[13px] leading-[1.3] transition-colors ${
              isActive
                ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                : 'font-medium text-[var(--ink-2)] hover:text-[var(--accent)]'
            }`
          }
        >
          <span>専用アプリ一覧</span>
          <span className="font-num text-[13px] font-normal text-[var(--ink-3)]">
            ({PUBLISHED_DIGITAL_DIARIES.length})
          </span>
        </NavLink>

        <NavLink
          to="/diary/methods"
          end
          id="subnav-diary-methods"
          className={({ isActive }) =>
            `inline-flex shrink-0 items-center gap-2 rounded-[var(--r-chip)] px-4 py-2 text-[13px] leading-[1.3] transition-colors ${
              isActive
                ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                : 'font-medium text-[var(--ink-2)] hover:text-[var(--accent)]'
            }`
          }
        >
          <span>汎用ツール実例</span>
          <span className="hidden text-[13px] font-normal text-[var(--ink-3)] sm:inline">
            Notion・Obsidian等
          </span>
          <span className="font-num text-[13px] font-normal text-[var(--ink-3)]">
            ({PUBLISHED_TOOL_EXAMPLES.length})
          </span>
        </NavLink>
      </nav>
    </div>
  );
}

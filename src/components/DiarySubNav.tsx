import { NavLink } from 'react-router-dom';
import { PUBLISHED_DIGITAL_DIARIES } from '../data/catalog';
import { PUBLISHED_TOOL_EXAMPLES } from '../data/toolExamples';

export function DiarySubNav() {
  return (
    <div className="border-b border-zinc-200/80 bg-[#FAFAFA]/90">
      <nav
        aria-label="日記アプリコンシェルジュ内の移動"
        className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 sm:px-6 lg:px-8"
      >
        <NavLink
          to="/diary"
          end
          id="subnav-diary-apps"
          className={({ isActive }) =>
            `inline-flex shrink-0 items-center gap-2 border-b-2 py-3 text-xs transition-colors sm:text-[13px] ${
              isActive
                ? 'border-zinc-950 font-semibold text-zinc-950'
                : 'border-transparent font-medium text-zinc-500 hover:border-zinc-300 hover:text-zinc-900'
            }`
          }
        >
          <span>専用アプリ一覧</span>
          <span className="font-num rounded-full border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium leading-none text-zinc-600">
            {PUBLISHED_DIGITAL_DIARIES.length}
          </span>
        </NavLink>

        <NavLink
          to="/diary/methods"
          end
          id="subnav-diary-methods"
          className={({ isActive }) =>
            `inline-flex shrink-0 items-center gap-2 border-b-2 py-3 text-xs transition-colors sm:text-[13px] ${
              isActive
                ? 'border-zinc-950 font-semibold text-zinc-950'
                : 'border-transparent font-medium text-zinc-500 hover:border-zinc-300 hover:text-zinc-900'
            }`
          }
        >
          <span>汎用ツール実例</span>
          <span className="hidden text-[11px] font-normal text-zinc-400 sm:inline">
            Notion・Obsidian等
          </span>
          <span className="font-num rounded-full border border-zinc-200 bg-white px-1.5 py-0.5 text-[10px] font-medium leading-none text-zinc-600">
            {PUBLISHED_TOOL_EXAMPLES.length}
          </span>
        </NavLink>
      </nav>
    </div>
  );
}

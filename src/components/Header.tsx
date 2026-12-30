import { useState } from 'react';
import { BookOpenText, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

const NAV_ITEMS = [
  { to: '/', label: '図鑑トップ' },
  { to: '/articles', label: '選び方コラム' },
  { to: '/about', label: 'このサイトについて' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FAF7F2]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          id="nav-brand-logo"
          className="group flex items-center gap-2.5 text-[#24201B] focus:outline-none"
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C85A32] text-[#FAF7F2] shadow-sm transition-transform group-hover:scale-105">
            <BookOpenText className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight sm:text-lg">
              {SITE_CONFIG.shortName}
            </span>
            <span className="font-num text-[11px] font-medium tracking-wide text-[#8A8075]">
              Diary Search
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="メインナビゲーション">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#FCEEE8] text-[#AE4924]'
                    : 'text-[#5C544B] hover:bg-[#F3EDE3] hover:text-[#24201B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={SITE_CONFIG.forms.requestApp}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-full border border-[#D4C8B4] bg-white px-4 py-1.5 text-sm font-medium text-[#24201B] transition-colors hover:border-[#C85A32] hover:text-[#AE4924]"
          >
            掲載リクエスト
          </a>
        </nav>

        <button
          type="button"
          id="mobile-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6DFD3] bg-white text-[#24201B] md:hidden"
          aria-expanded={menuOpen}
          aria-label="メニューを開閉する"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-[#E6DFD3] bg-[#FAF7F2] px-4 py-3 md:hidden"
          aria-label="モバイルナビゲーション"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-medium ${
                    isActive
                      ? 'bg-[#FCEEE8] text-[#AE4924]'
                      : 'text-[#5C544B] hover:bg-[#F3EDE3]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={SITE_CONFIG.forms.requestApp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-1 rounded-xl border border-[#D4C8B4] bg-white px-4 py-2.5 text-center text-sm font-medium text-[#24201B]"
            >
              アプリ掲載リクエスト
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import { BookOpenText, ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

const NAV_ITEMS = [
  { to: '/', label: '総合トップ', end: true },
  { to: '/diary', label: '日記アプリコンシェルジュ', end: false },
  { to: '/articles', label: '選び方コラム', end: false },
  { to: '/about', label: 'このサイトについて', end: true },
];

const FORM_LINKS = [
  { label: 'アプリ掲載リクエスト', href: SITE_CONFIG.forms.requestApp },
  { label: 'レビュー記事の推薦', href: SITE_CONFIG.forms.recommendReview },
  { label: '掲載情報の修正・削除依頼', href: SITE_CONFIG.forms.correctionRequest },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formsOpen, setFormsOpen] = useState(false);
  const formsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!formsOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        formsMenuRef.current &&
        !formsMenuRef.current.contains(event.target as Node)
      ) {
        setFormsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFormsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [formsOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          id="nav-brand-logo"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-zinc-950 focus:outline-none"
          onClick={() => {
            setMenuOpen(false);
            setFormsOpen(false);
          }}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-white shadow-xs transition-colors group-hover:bg-zinc-800">
            <BookOpenText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold tracking-tight text-zinc-950 sm:text-base">
              {SITE_CONFIG.siteName}
            </span>
            <span className="text-[11px] font-normal text-zinc-500">
              {SITE_CONFIG.subBrand}
            </span>
          </span>
        </Link>

        <nav className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1" aria-label="メインナビゲーション">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] transition-colors xl:px-3 xl:text-sm ${
                  isActive
                    ? 'bg-zinc-100 font-semibold text-zinc-950'
                    : 'font-medium text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div ref={formsMenuRef} className="relative ml-2 shrink-0">
            <button
              type="button"
              id="header-forms-toggle"
              aria-expanded={formsOpen}
              aria-haspopup="menu"
              onClick={() => setFormsOpen((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[13px] font-medium text-zinc-900 shadow-xs transition-colors hover:border-zinc-300 hover:bg-zinc-100 xl:px-3.5 xl:text-sm"
            >
              掲載・修正依頼
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform ${
                  formsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {formsOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-xl border border-zinc-200 bg-white p-1.5 shadow-lg"
              >
                {FORM_LINKS.map((form) => (
                  <a
                    key={form.label}
                    href={form.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setFormsOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    <span>{form.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        <button
          type="button"
          id="mobile-menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-900 transition-colors hover:bg-zinc-100 lg:hidden"
          aria-expanded={menuOpen}
          aria-label="メニューを開閉する"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-zinc-200/80 bg-white px-4 py-3 lg:hidden"
          aria-label="モバイルナビゲーション"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'bg-zinc-100 font-semibold text-zinc-950'
                        : 'font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
                {item.to === '/diary' && (
                  <NavLink
                    to="/diary/methods"
                    end
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `mt-0.5 block rounded-lg py-2 pl-7 pr-3.5 text-xs transition-colors ${
                        isActive
                          ? 'bg-zinc-100 font-semibold text-zinc-950'
                          : 'font-medium text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950'
                      }`
                    }
                  >
                    └ 汎用ツール実例（Notion・Obsidian等）
                  </NavLink>
                )}
              </div>
            ))}

            <div className="mt-2 border-t border-zinc-100 pt-2">
              <p className="px-3.5 pb-1 text-[11px] font-medium text-zinc-400">
                お問い合わせ（Googleフォーム）
              </p>
              {FORM_LINKS.map((form) => (
                <a
                  key={form.label}
                  href={form.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3.5 py-2 text-sm text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <span>{form.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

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
    <header className="sticky top-0 z-40 bg-[var(--paper)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          id="nav-brand-logo"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-[var(--r-btn)] text-[var(--ink)]"
          onClick={() => {
            setMenuOpen(false);
            setFormsOpen(false);
          }}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--r-btn)] bg-[var(--accent-soft)] text-[var(--accent)] transition-colors">
            <BookOpenText className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-[1.3]">
            <span className="text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
              {SITE_CONFIG.siteName}
            </span>
            <span className="text-[13px] font-normal leading-[1.3] text-[var(--ink-3)]">
              {SITE_CONFIG.subBrand}
            </span>
          </span>
        </Link>

        <nav
          className="hidden min-w-0 items-center gap-1 pr-1 lg:flex xl:gap-2"
          aria-label="メインナビゲーション"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `shrink-0 whitespace-nowrap rounded-[var(--r-btn)] px-2 py-2 text-[13px] leading-[1.3] transition-colors xl:px-3 ${
                  isActive
                    ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                    : 'font-medium text-[var(--ink-2)] hover:text-[var(--accent)]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div ref={formsMenuRef} className="relative ml-1 shrink-0 xl:ml-2">
            <button
              type="button"
              id="header-forms-toggle"
              aria-expanded={formsOpen}
              aria-haspopup="menu"
              onClick={() => setFormsOpen((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[var(--r-btn)] border-0 bg-transparent px-2 py-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:text-[var(--accent)] xl:px-3"
            >
              掲載・修正依頼
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--ink-3)] transition-transform ${
                  formsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {formsOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-[var(--r-card)] bg-[var(--card)] p-2 shadow-[var(--shadow)]"
              >
                {FORM_LINKS.map((form) => (
                  <a
                    key={form.label}
                    href={form.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setFormsOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-[var(--r-btn)] px-3 py-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-2)] transition-colors hover:bg-[var(--paper)] hover:text-[var(--accent)]"
                  >
                    <span>{form.label}</span>
                    <ExternalLink
                      className="h-4 w-4 shrink-0 text-[var(--ink-3)]"
                      aria-hidden="true"
                    />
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
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--r-btn)] border-0 bg-transparent text-[var(--ink-2)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] lg:hidden"
          aria-expanded={menuOpen}
          aria-label="メニューを開閉する"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="bg-[var(--card)] px-4 py-4 shadow-[var(--shadow)] lg:hidden"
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
                    `block rounded-[var(--r-btn)] px-4 py-3 text-[16px] leading-[1.3] transition-colors ${
                      isActive
                        ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                        : 'font-medium text-[var(--ink-2)] hover:bg-[var(--paper)] hover:text-[var(--accent)]'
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
                      `mt-1 block rounded-[var(--r-btn)] py-2 pl-8 pr-4 text-[13px] leading-[1.3] transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                          : 'font-medium text-[var(--ink-3)] hover:bg-[var(--paper)] hover:text-[var(--accent)]'
                      }`
                    }
                  >
                    └ 汎用ツール実例（Notion・Obsidian等）
                  </NavLink>
                )}
              </div>
            ))}

            <div className="mt-4 pt-3">
              <p className="px-4 pb-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
                お問い合わせ（Googleフォーム）
              </p>
              {FORM_LINKS.map((form) => (
                <a
                  key={form.label}
                  href={form.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-[var(--r-btn)] px-4 py-2 text-[13px] leading-[1.75] text-[var(--ink-2)] hover:bg-[var(--paper)] hover:text-[var(--accent)]"
                >
                  <span>{form.label}</span>
                  <ExternalLink className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

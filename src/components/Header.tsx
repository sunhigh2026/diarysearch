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
    <header className="sticky top-0 z-40 border-b border-[#E6DFD3] bg-[#FAF7F2]/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          id="nav-brand-logo"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-[#24201B] focus:outline-none"
          onClick={() => {
            setMenuOpen(false);
            setFormsOpen(false);
          }}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C85A32] text-[#FAF7F2] shadow-sm transition-transform group-hover:scale-105">
            <BookOpenText className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight sm:text-lg">
              {SITE_CONFIG.siteName}
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#8A8075]">
              {SITE_CONFIG.subBrand}
            </span>
          </span>
        </Link>

        {/* Breakpoint set to lg (1024px) with shrink-0 & whitespace-nowrap so right-edge button never clips */}
        <nav className="hidden min-w-0 items-center gap-0.5 lg:flex xl:gap-1" aria-label="メインナビゲーション">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors xl:px-3.5 xl:py-2 xl:text-sm ${
                  isActive
                    ? 'bg-[#FCEEE8] text-[#AE4924]'
                    : 'text-[#5C544B] hover:bg-[#F3EDE3] hover:text-[#24201B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div ref={formsMenuRef} className="relative ml-1.5 shrink-0 xl:ml-2">
            <button
              type="button"
              id="header-forms-toggle"
              aria-expanded={formsOpen}
              aria-haspopup="menu"
              onClick={() => setFormsOpen((prev) => !prev)}
              className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-[#D4C8B4] bg-white px-3 py-1.5 text-[13px] font-medium text-[#24201B] transition-colors hover:border-[#C85A32] hover:text-[#AE4924] xl:px-4 xl:text-sm"
            >
              掲載・修正依頼
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 transition-transform ${formsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {formsOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 max-w-[calc(100vw-2rem)] rounded-2xl border border-[#E6DFD3] bg-white p-1.5 shadow-xl"
              >
                {FORM_LINKS.map((form) => (
                  <a
                    key={form.label}
                    href={form.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setFormsOpen(false)}
                    className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-[#453E36] transition-colors hover:bg-[#FAF7F2] hover:text-[#AE4924]"
                  >
                    <span>{form.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8A8075]" aria-hidden="true" />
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
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6DFD3] bg-white text-[#24201B] lg:hidden"
          aria-expanded={menuOpen}
          aria-label="メニューを開閉する"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-[#E6DFD3] bg-[#FAF7F2] px-4 py-3 lg:hidden"
          aria-label="モバイルナビゲーション"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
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

            <div className="mt-2 border-t border-[#E6DFD3] pt-2">
              <p className="px-4 pb-1 text-[11px] font-bold text-[#8A8075]">
                お問い合わせ（Googleフォーム）
              </p>
              {FORM_LINKS.map((form) => (
                <a
                  key={form.label}
                  href={form.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-4 py-2 text-sm text-[#453E36] hover:bg-[#F3EDE3]"
                >
                  <span>{form.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A8075]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

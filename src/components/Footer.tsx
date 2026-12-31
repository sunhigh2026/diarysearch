import { BookOpenText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="mt-20 bg-[var(--card)] shadow-[var(--shadow)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-[var(--r-btn)] bg-[var(--accent-soft)] text-[var(--accent)]">
                <BookOpenText className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
                {SITE_CONFIG.siteName}
              </span>
            </div>
            <p className="mt-4 max-w-md text-[13px] leading-[1.75] text-[var(--ink-2)]">
              日本語UIに対応したこだわりアプリ・Webサービスをジャンル別に徹底比較するシリーズ型ポータルです。第1弾「日記アプリコンシェルジュ（/diary）」では、汎用ノートや手書きPDF手帳を除いた日記専用サービスを中立的に整理しています。
            </p>
            <p className="mt-4 text-[13px] leading-[1.75] text-[var(--ink-3)]">
              運営：{SITE_CONFIG.operatorName} ／ 運営者開発アプリ：
              <a
                href={SITE_CONFIG.selfDevApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent)] underline underline-offset-2 transition-opacity hover:opacity-80"
              >
                {SITE_CONFIG.selfDevApp.name}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[13px] font-semibold leading-[1.3] text-[var(--ink)]">
              シリーズ・ページ
            </h2>
            <ul className="mt-4 space-y-2 text-[13px] leading-[1.75] text-[var(--ink-2)]">
              <li>
                <Link to="/" className="transition-colors hover:text-[var(--accent)]">
                  総合トップ
                </Link>
              </li>
              <li>
                <Link to="/diary" className="transition-colors hover:text-[var(--accent)]">
                  日記アプリコンシェルジュ
                </Link>
              </li>
              <li>
                <Link to="/diary/methods" className="transition-colors hover:text-[var(--accent)]">
                  汎用ツール実例（Notion・Obsidian等）
                </Link>
              </li>
              <li className="text-[var(--ink-3)]">
                学習・暗記アプリ図鑑（準備中）
              </li>
              <li>
                <Link to="/articles" className="transition-colors hover:text-[var(--accent)]">
                  選び方コラム
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[var(--accent)]">
                  このサイトについて・掲載基準
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-[var(--accent)]">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold leading-[1.3] text-[var(--ink)]">
              情報提供・お問い合わせ（Googleフォーム）
            </h2>
            <ul className="mt-4 space-y-2 text-[13px] leading-[1.75] text-[var(--ink-2)]">
              <li>
                <a
                  href={SITE_CONFIG.forms.requestApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  アプリ掲載リクエスト
                  <ExternalLink className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.forms.recommendReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  「使ってみた」レビュー記事の推薦
                  <ExternalLink className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.forms.correctionRequest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                >
                  掲載情報の修正・削除依頼
                  <ExternalLink className="h-4 w-4 text-[var(--ink-3)]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 pt-6 text-[13px] leading-[1.75] text-[var(--ink-3)] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-num">© 2026 {SITE_CONFIG.operatorName} / {SITE_CONFIG.siteName}</p>
          <p>掲載スペック・料金は各公式発表を確認のうえ更新していますが、最新情報は公式サイトをご参照ください。</p>
        </div>
      </div>
    </footer>
  );
}

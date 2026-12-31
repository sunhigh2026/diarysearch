import { BookOpenText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-zinc-200/80 bg-[#FAFAFA]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-950 text-white">
                <BookOpenText className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-zinc-950">
                {SITE_CONFIG.siteName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-[13px] leading-relaxed text-zinc-600">
              日本語UIに対応したこだわりアプリ・Webサービスをジャンル別に徹底比較するシリーズ型ポータルです。第1弾「日記アプリコンシェルジュ（/diary）」では、汎用ノートや手書きPDF手帳を除いた日記専用サービスを中立的に整理しています。
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              運営：{SITE_CONFIG.operatorName} ／ 運営者開発アプリ：
              <a
                href={SITE_CONFIG.selfDevApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-blue-600 hover:decoration-blue-300"
              >
                {SITE_CONFIG.selfDevApp.name}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
              シリーズ・ページ
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] text-zinc-600">
              <li>
                <Link to="/" className="transition-colors hover:text-zinc-950">
                  総合トップ
                </Link>
              </li>
              <li>
                <Link to="/diary" className="transition-colors hover:text-zinc-950">
                  日記アプリコンシェルジュ
                </Link>
              </li>
              <li>
                <Link to="/diary/methods" className="transition-colors hover:text-zinc-950">
                  汎用ツール実例（Notion・Obsidian等）
                </Link>
              </li>
              <li className="text-zinc-400">
                学習・暗記アプリ図鑑（準備中）
              </li>
              <li>
                <Link to="/articles" className="transition-colors hover:text-zinc-950">
                  選び方コラム
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-zinc-950">
                  このサイトについて・掲載基準
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition-colors hover:text-zinc-950">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
              情報提供・お問い合わせ（Googleフォーム）
            </h2>
            <ul className="mt-3 space-y-2 text-[13px] text-zinc-600">
              <li>
                <a
                  href={SITE_CONFIG.forms.requestApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950"
                >
                  アプリ掲載リクエスト
                  <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.forms.recommendReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950"
                >
                  「使ってみた」レビュー記事の推薦
                  <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.forms.correctionRequest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-950"
                >
                  掲載情報の修正・削除依頼
                  <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-num">© 2026 {SITE_CONFIG.operatorName} / {SITE_CONFIG.siteName}</p>
          <p>掲載スペック・料金は各公式発表を確認のうえ更新していますが、最新情報は公式サイトをご参照ください。</p>
        </div>
      </div>
    </footer>
  );
}

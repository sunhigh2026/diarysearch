import { BookOpenText, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[#E6DFD3] bg-[#F3EDE3]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C85A32] text-[#FAF7F2]">
                <BookOpenText className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-display text-base font-bold text-[#24201B]">
                {SITE_CONFIG.siteName}
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5C544B]">
              日本語UIに対応したこだわりアプリ・Webサービスをジャンル別に徹底比較するシリーズ型ポータルです。第1弾「日記アプリコンシェルジュ（/diary）」では、汎用ノートや手書きPDF手帳を除いた日記専用サービスを中立的に整理しています。
            </p>
            <p className="mt-3 text-xs text-[#8A8075]">
              運営：{SITE_CONFIG.operatorName} ／ 運営者開発アプリ：
              <a
                href={SITE_CONFIG.selfDevApp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#D4C8B4] underline-offset-2 hover:text-[#AE4924]"
              >
                {SITE_CONFIG.selfDevApp.name}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-[#8A8075]">シリーズ・ページ</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#5C544B]">
              <li>
                <Link to="/" className="hover:text-[#AE4924]">
                  総合トップ
                </Link>
              </li>
              <li>
                <Link to="/diary" className="hover:text-[#AE4924]">
                  日記アプリコンシェルジュ
                </Link>
              </li>
              <li className="text-[#8A8075]">
                学習・暗記アプリ図鑑（準備中）
              </li>
              <li>
                <Link to="/articles" className="hover:text-[#AE4924]">
                  選び方コラム
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#AE4924]">
                  このサイトについて・掲載基準
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#AE4924]">
                  プライバシーポリシー
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold tracking-wider text-[#8A8075]">
              情報提供・お問い合わせ（Googleフォーム）
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#5C544B]">
              <li>
                <a
                  href={SITE_CONFIG.forms.requestApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#AE4924]"
                >
                  アプリ掲載リクエスト
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A8075]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.forms.recommendReview}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#AE4924]"
                >
                  「使ってみた」レビュー記事の推薦
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A8075]" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.forms.correctionRequest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#AE4924]"
                >
                  掲載情報の修正・削除依頼
                  <ExternalLink className="h-3.5 w-3.5 text-[#8A8075]" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E6DFD3] pt-6 text-xs text-[#8A8075] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_CONFIG.operatorName} / {SITE_CONFIG.siteName}</p>
          <p>掲載スペック・料金は各公式発表を確認のうえ更新していますが、最新情報は公式サイトをご参照ください。</p>
        </div>
      </div>
    </footer>
  );
}

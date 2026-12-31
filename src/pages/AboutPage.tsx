import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title={`このサイトについて・掲載基準｜${SITE_CONFIG.siteName}`}
        description={`${SITE_CONFIG.siteName}の目的、日本語UI対応のみの掲載基準、デジタル日記ジャンルでの除外方針、運営者情報（Hidapia Studio）、運営者開発表記、リンク・引用の考え方です。`}
        path="/about"
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
          About
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-zinc-950 sm:text-4xl">
          このサイトについて
        </h1>

        <div className="mt-8 space-y-8 rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-xs sm:p-8">
          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">サイトの目的</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
              {SITE_CONFIG.siteName}（{SITE_CONFIG.subBrand}）は、ジャンルごとに厳選されたアプリ・Webサービスを「開発元地域」「入力スタイル」「データ保存先」「データ出力（エクスポート）の可否」「料金体系」「アカウント要否」などの実用的な軸で横断検索・比較できるシリーズ型ポータルサイトです。
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-700 sm:text-[15px]">
              第1弾として「日記アプリコンシェルジュ（<Link to="/diary" className="font-medium text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700">/diary</Link>）」を公開しており、今後は「学習・暗記アプリ図鑑（/study）」や「紙日記（形式=paper）」への拡張も予定しています。
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              掲載基準（対象・除外ルール）
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-700">
              <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-4">
                <p className="flex items-center gap-1.5 font-semibold text-zinc-950">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-600" aria-hidden="true" />
                  全ジャンル共通の掲載対象
                </p>
                <p className="mt-1">
                  <strong className="font-semibold text-zinc-950">日本語UIに対応しているアプリ・Webサービスのみ</strong>を掲載します。海外製サービスであっても日本語UIで利用できれば対象とし、英語UIのみのサービスは対象外としています。
                </p>
              </div>
              <div className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-4">
                <p className="flex items-center gap-1.5 font-semibold text-zinc-950">
                  <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" aria-hidden="true" />
                  /diary（日記アプリコンシェルジュ）での除外対象
                </p>
                <p className="mt-1">
                  メイン一覧（<Link to="/diary" className="font-medium text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700">/diary</Link>）は日本語UI対応のデジタル日記専用アプリに限定し、汎用ノート・ドキュメント管理ツール（Notion / Obsidian 等）や手書き用PDF手帳テンプレートは対象外としています。日付単位で記録と振り返りに特化した専用サービス同士の比較を分かりやすくするためです。
                </p>
                <p className="mt-2">
                  一方で、「専用アプリを増やさず続けたい」という選択肢も知れるよう、別コーナー（
                  <Link
                    to="/diary/methods"
                    className="font-medium text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
                  >
                    /diary/methods
                  </Link>
                  ）で Notion・Obsidian 等の汎用ツール運用実例も紹介しています。
                </p>
              </div>
              <p className="text-xs text-zinc-500">
                ※ 将来的には、紙の連用日記・手帳を対象とした「紙日記（形式=paper）」カテゴリーの拡張も予定しています。
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              運営者情報と「運営者開発」表記について
            </h2>
            <dl className="mt-3 divide-y divide-zinc-100 text-sm">
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="font-medium text-zinc-500">運営者</dt>
                <dd className="text-zinc-950 sm:col-span-2">{SITE_CONFIG.operatorName}</dd>
              </div>
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="font-medium text-zinc-500">公開予定URL</dt>
                <dd className="font-num text-zinc-950 sm:col-span-2">{SITE_CONFIG.siteUrl}</dd>
              </div>
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="font-medium text-zinc-500">運営者開発アプリ</dt>
                <dd className="text-zinc-950 sm:col-span-2">
                  <a
                    href={SITE_CONFIG.selfDevApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-blue-600 underline decoration-blue-200 underline-offset-2 hover:text-blue-700"
                  >
                    {SITE_CONFIG.selfDevApp.name}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex gap-3 rounded-r-xl border-l-2 border-zinc-950 bg-[#FAFAFA] p-4 text-sm leading-relaxed text-zinc-700">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
              <p>
                当サイトでは、運営者が開発するアプリ（Logpia）も掲載していますが、一覧カードのデザインや並び順・評価項目は他社アプリと同一基準で扱い、必ず<strong className="font-semibold text-zinc-950">「運営者開発」</strong>バッジを明記して中立性・透明性を保っています。
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              リンク・画像・引用についての考え方
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700">
              <li>
                他社アプリの公式アイコンやスクリーンショットの無断転載は行いません。一覧のビジュアルには、各アプリの入力スタイルをもとに制作したオリジナルのミニ画面イラスト（CSS/SVG）を使用しています。
              </li>
              <li>
                「みんなのレビュー記事」および「汎用ツール実例（/diary/methods）」では、記事本文やOGP・サムネイル画像の転載は行わず、タイトル・媒体名・簡潔な紹介コメントと元記事へのテキストリンクのみを掲載します。有料記事には「有料記事」ラベルを明示します。
              </li>
              <li>
                掲載情報の誤りやリンク切れ、掲載取り下げをご希望の場合は、下記の修正・削除依頼フォームよりご連絡ください。
              </li>
            </ul>
          </section>

          <section className="rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-5">
            <h2 className="text-base font-semibold tracking-tight text-zinc-950">
              情報提供・お問い合わせフォーム
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={SITE_CONFIG.forms.requestApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
              >
                アプリ掲載リクエスト
                <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.forms.recommendReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                レビュー記事の推薦
                <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.forms.correctionRequest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100"
              >
                修正・削除依頼
                <ExternalLink className="h-3 w-3 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-xs text-zinc-500">
              個人情報の取り扱いについては{' '}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-zinc-950">
                プライバシーポリシー
              </Link>{' '}
              をご確認ください。
            </p>
          </section>
        </div>
      </div>
    </>
  );
}

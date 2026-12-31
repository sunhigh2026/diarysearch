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

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <p className="text-xs font-bold tracking-wider text-[#C85A32]">ABOUT</p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[#24201B] sm:text-4xl">
          このサイトについて
        </h1>

        <div className="mt-8 space-y-8 rounded-3xl border border-[#E6DFD3] bg-white p-6 shadow-xs sm:p-8">
          <section>
            <h2 className="font-display text-xl font-bold text-[#24201B]">サイトの目的</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#453E36] sm:text-base">
              {SITE_CONFIG.siteName}（{SITE_CONFIG.subBrand}）は、ジャンルごとに厳選されたアプリ・Webサービスを「開発元地域」「入力スタイル」「データ保存先」「データ出力（エクスポート）の可否」「料金体系」「アカウント要否」などの実用的な軸で横断検索・比較できるシリーズ型ポータルサイトです。
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#453E36] sm:text-base">
              第1弾として「日記アプリコンシェルジュ（<Link to="/diary" className="font-medium text-[#AE4924] underline underline-offset-2">/diary</Link>）」を公開しており、今後は「学習・暗記アプリ図鑑（/study）」や「紙日記（形式=paper）」への拡張も予定しています。
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#24201B]">
              掲載基準（対象・除外ルール）
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#453E36]">
              <div className="rounded-2xl border border-[#D3E5DC] bg-[#F2F8F5] p-4">
                <p className="font-bold text-[#2F6F5E]">全ジャンル共通の掲載対象</p>
                <p className="mt-1">
                  <strong>日本語UIに対応しているアプリ・Webサービスのみ</strong>を掲載します。海外製サービスであっても日本語UIで利用できれば対象とし、英語UIのみのサービスは対象外としています。
                </p>
              </div>
              <div className="rounded-2xl border border-[#ECD6D0] bg-[#FDF5F3] p-4">
                <p className="font-bold text-[#9A4236]">/diary（日記アプリコンシェルジュ）での除外対象</p>
                <p className="mt-1">
                  汎用ノート・ドキュメント管理ツール（Notion / Obsidian 等）や、手書き用PDF手帳テンプレートはv1.0では対象外としています。日付単位で記録と振り返りに特化した日記専用サービス同士の比較を分かりやすくするためです。
                </p>
              </div>
              <p className="text-xs text-[#6B6258]">
                ※ 将来的には、紙の連用日記・手帳を対象とした「紙日記（形式=paper）」カテゴリーの拡張も予定しています。
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#24201B]">
              運営者情報と「運営者開発」表記について
            </h2>
            <dl className="mt-3 divide-y divide-[#F0EAE0] text-sm">
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="font-bold text-[#6B6258]">運営者</dt>
                <dd className="text-[#24201B] sm:col-span-2">{SITE_CONFIG.operatorName}</dd>
              </div>
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="font-bold text-[#6B6258]">公開予定URL</dt>
                <dd className="font-num text-[#24201B] sm:col-span-2">{SITE_CONFIG.siteUrl}</dd>
              </div>
              <div className="grid gap-1 py-2.5 sm:grid-cols-3">
                <dt className="font-bold text-[#6B6258]">運営者開発アプリ</dt>
                <dd className="text-[#24201B] sm:col-span-2">
                  <a
                    href={SITE_CONFIG.selfDevApp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#AE4924] underline underline-offset-2"
                  >
                    {SITE_CONFIG.selfDevApp.name}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex gap-3 rounded-2xl border border-[#E6DFD3] bg-[#FAF7F2] p-4 text-sm leading-relaxed text-[#453E36]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#2F6F5E]" aria-hidden="true" />
              <p>
                当サイトでは、運営者が開発するアプリ（Logpia）も掲載していますが、一覧カードのデザインや並び順・評価項目は他社アプリと同一基準で扱い、必ず<strong>「運営者開発」</strong>バッジを明記して中立性・透明性を保っています。
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-[#24201B]">
              リンク・画像・引用についての考え方
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#453E36]">
              <li>
                他社アプリの公式アイコンやスクリーンショットの無断転載は行いません。一覧のビジュアルには、各アプリの入力スタイルをもとに制作したオリジナルのミニ画面イラスト（CSS/SVG）を使用しています。
              </li>
              <li>
                「みんなのレビュー記事」では、記事本文やサムネイル画像の転載は行わず、タイトル・媒体名・簡潔な紹介コメントと元記事へのリンクのみを掲載します。有料記事には「有料記事」ラベルを明示します。
              </li>
              <li>
                掲載情報の誤りやリンク切れ、掲載取り下げをご希望の場合は、下記の修正・削除依頼フォームよりご連絡ください。
              </li>
            </ul>
          </section>

          <section className="rounded-2xl bg-[#F3EDE3] p-5">
            <h2 className="font-display text-lg font-bold text-[#24201B]">
              情報提供・お問い合わせフォーム
            </h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONFIG.forms.requestApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#24201B] px-4 py-2 text-xs font-bold text-white hover:bg-[#C85A32]"
              >
                アプリ掲載リクエスト
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.forms.recommendReview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C8B4] bg-white px-4 py-2 text-xs font-bold text-[#24201B] hover:border-[#C85A32]"
              >
                レビュー記事の推薦
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.forms.correctionRequest}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#D4C8B4] bg-white px-4 py-2 text-xs font-bold text-[#24201B] hover:border-[#C85A32]"
              >
                修正・削除依頼
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-4 text-xs text-[#6B6258]">
              個人情報の取り扱いについては{' '}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-[#AE4924]">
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

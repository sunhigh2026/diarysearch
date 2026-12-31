import { ExternalLink } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title={`プライバシーポリシー｜${SITE_CONFIG.siteName}`}
        description={`${SITE_CONFIG.siteName}におけるアクセス解析（Google Analytics 4）、将来の広告配信（Google AdSense）に伴うCookieの利用、免責事項に関する方針です。`}
        path="/privacy"
      />

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
          Privacy Policy
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-zinc-950 sm:text-4xl">
          プライバシーポリシー
        </h1>
        <p className="font-num mt-2 text-xs text-zinc-500">最終改定日：2026年12月30日</p>

        <div className="mt-8 space-y-8 rounded-2xl border border-zinc-200/80 bg-white p-6 text-sm leading-relaxed text-zinc-700 shadow-xs sm:p-8 sm:text-[15px]">
          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              1. 個人情報の取り扱いについて
            </h2>
            <p className="mt-2.5">
              {SITE_CONFIG.siteName}（以下「当サイト」といいます。運営者：{SITE_CONFIG.operatorName}）は、お問い合わせフォーム等を通じて取得する個人情報を適切に管理し、法令に基づく場合を除き第三者へ提供しません。
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              2. アクセス解析ツールについて（GA4）
            </h2>
            <p className="mt-2.5">
              当サイトでは、サイト改善のため Google が提供するアクセス解析ツール「Google Analytics 4（GA4）」を利用する場合があります。Google Analytics はトラフィックデータ収集のために Cookie を使用しますが、データは匿名で収集され、個人を特定するものではありません。
            </p>
            <p className="mt-2">
              Cookie を無効にすることで収集を拒否できます。お使いのブラウザ設定をご確認いただくか、Google アナリティクス オプトアウト アドオンをご利用ください。
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              3. 広告配信と Cookie の利用について（将来の導入を含む）
            </h2>
            <p className="mt-2.5">
              当サイトは、将来的に第三者配信の広告サービス（Google AdSense 等）を利用する予定です。広告配信事業者は、ユーザーの興味に応じた広告を表示するため、当サイトや他サイトへのアクセス情報（Cookie）を使用することがあります。
            </p>
            <p className="mt-2">
              ユーザーは Google の広告設定ページにてパーソナライズ広告を無効にできるほか、第三者配信事業者の Cookie 使用についても aboutads.info 等で無効にできます。
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              4. 外部リンクおよび掲載情報の免責事項
            </h2>
            <p className="mt-2.5">
              当サイトからリンクされた外部サイト（公式サイト、アプリストア、外部レビュー記事等）で提供される情報・サービスについて、当サイトは一切の責任を負いません。
            </p>
            <p className="mt-2">
              各アプリの料金・対応OS・データ出力機能などの情報は更新日時点の確認内容に基づき掲載していますが、正確性や最新性を保証するものではありません。ご利用前には必ず各公式サイトの最新案内をご確認ください。
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-zinc-950 sm:text-xl">
              5. 著作権・修正および削除のご連絡先
            </h2>
            <p className="mt-2.5">
              当サイトに掲載されているオリジナル文章・ミニUIイラスト等の無断転載を禁じます。掲載内容の修正・削除・著作権に関するお問い合わせは、以下のフォームよりご連絡ください。
            </p>
            <a
              href={SITE_CONFIG.forms.correctionRequest}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              修正・削除・お問い合わせフォーム
              <ExternalLink className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
            </a>
          </section>
        </div>
      </div>
    </>
  );
}

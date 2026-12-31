import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title={`ページが見つかりません｜${SITE_CONFIG.siteName}`}
        description="お探しのページは移動または削除された可能性があります。"
        path="/404"
      />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
        <p className="font-num text-5xl font-bold tracking-tight text-zinc-950">404</p>
        <h1 className="font-display mt-3 text-2xl font-bold text-zinc-950">
          お探しのページが見つかりません
        </h1>
        <p className="mt-3 text-sm text-zinc-500">
          URLが変更されたか、掲載が終了したページの可能性があります。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            総合トップへ戻る
          </Link>
          <Link
            to="/diary"
            className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
          >
            日記アプリコンシェルジュへ
          </Link>
        </div>
      </div>
    </>
  );
}

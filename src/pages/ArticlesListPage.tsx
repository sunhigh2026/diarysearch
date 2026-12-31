import { ArrowRight, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { ARTICLES } from '../data/articles';

export function ArticlesListPage() {
  return (
    <>
      <SeoHead
        title={`選び方コラム一覧｜${SITE_CONFIG.siteName}`}
        description="デジタル日記アプリの選び方、続けやすい書き方のコツ、データ出力・バックアップ比較をまとめたコラム一覧です。"
        path="/articles"
      />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="border-b border-zinc-200/80 pb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-blue-600">
            Columns
          </p>
          <h1 className="font-display mt-1 text-3xl font-bold text-zinc-950 sm:text-4xl">
            比較・選び方コラム
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
            日記アプリ選びで迷いやすいポイントや、長く安心して使い続けるためのデータ管理の考え方を整理しています。
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="modern-card group flex flex-col rounded-2xl p-6 focus:outline-none"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-medium text-zinc-700">
                  <BookOpen className="h-3 w-3 text-blue-600" aria-hidden="true" />
                  {article.category}
                </span>
                <span className="font-num text-zinc-500">公開 {article.publishedAt}</span>
                <span className="text-zinc-400">{article.readingTime}</span>
              </div>

              <h2 className="font-display mt-3 text-lg font-bold leading-snug text-zinc-950 transition-colors group-hover:text-blue-600 sm:text-xl">
                {article.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {article.description}
              </p>

              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-zinc-950 group-hover:text-blue-600">
                記事を読む
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

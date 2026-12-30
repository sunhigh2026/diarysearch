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

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="border-b border-[#E6DFD3] pb-6">
          <p className="text-xs font-bold tracking-wider text-[#C85A32]">COLUMNS</p>
          <h1 className="font-display mt-1 text-3xl font-bold text-[#24201B] sm:text-4xl">
            比較・選び方コラム
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5C544B] sm:text-base">
            日記アプリ選びで迷いやすいポイントや、長く安心して使い続けるためのデータ管理の考え方を整理しています。
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {ARTICLES.map((article) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="editorial-card group flex flex-col rounded-3xl p-6 focus:outline-none"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FCEEE8] px-2.5 py-0.5 font-bold text-[#AE4924]">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  {article.category}
                </span>
                <span className="font-num text-[#8A8075]">公開 {article.publishedAt}</span>
                <span className="text-[#8A8075]">{article.readingTime}</span>
              </div>

              <h2 className="font-display mt-3 text-xl font-bold leading-snug text-[#24201B] group-hover:text-[#AE4924]">
                {article.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C544B]">
                {article.description}
              </p>

              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-bold text-[#AE4924]">
                記事を読む
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

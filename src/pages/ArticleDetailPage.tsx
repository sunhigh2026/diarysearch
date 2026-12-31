import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Lightbulb } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../config/site';
import { getArticleBySlug } from '../data/articles';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  const jsonLd = useMemo(() => {
    if (!article) return undefined;
    return {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.description,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: {
        '@type': 'Organization',
        name: SITE_CONFIG.operatorName,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.siteName,
      },
    };
  }, [article]);

  if (!article) {
    return <NotFoundPage />;
  }

  return (
    <>
      <SeoHead
        title={`${article.title}｜${SITE_CONFIG.shortName}`}
        description={article.description}
        path={`/articles/${article.slug}`}
        ogType="article"
        jsonLd={jsonLd}
      />

      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
          <Link to="/articles" className="inline-flex items-center gap-1 transition-colors hover:text-zinc-950">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            選び方コラム一覧
          </Link>
          <span className="text-zinc-300">/</span>
          <span className="truncate font-medium text-zinc-900">{article.category}</span>
        </nav>

        <header className="border-b border-zinc-200/80 pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-medium text-zinc-700">
              {article.category}
            </span>
            <span className="font-num text-zinc-500">公開 {article.publishedAt}</span>
            <span className="font-num text-zinc-500">更新 {article.updatedAt}</span>
            <span className="text-zinc-400">{article.readingTime}</span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-bold leading-tight text-zinc-950 sm:text-3xl">
            {article.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
            {article.lead}
          </p>
        </header>

        {/* Table of contents */}
        <nav
          aria-label="目次"
          className="mt-6 rounded-xl border border-zinc-200/80 bg-[#FAFAFA] p-5"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-400">
            目次
          </p>
          <ol className="mt-2.5 space-y-1.5 text-sm text-zinc-700">
            {article.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-blue-600 hover:decoration-blue-300"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-10 space-y-10">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display border-b border-zinc-100 pb-2 text-xl font-bold text-zinc-950 sm:text-2xl">
                {section.heading}
              </h2>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 rounded-xl border border-zinc-200/80 bg-[#FAFAFA] px-7 py-4 text-sm text-zinc-700">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.tip && (
                <div className="mt-4 flex gap-3 rounded-r-xl border-l-2 border-blue-600 bg-blue-50/40 p-4 text-sm leading-relaxed text-zinc-800">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
                  <p>{section.tip}</p>
                </div>
              )}

              {section.cta && (
                <div className="mt-5">
                  <Link
                    to={section.cta.to}
                    className="group inline-flex items-center gap-1.5 rounded-xl bg-zinc-950 px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 sm:text-sm"
                  >
                    {section.cta.label}
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-zinc-200/80 bg-[#FAFAFA] p-6 text-center sm:p-8">
          <p className="font-display text-lg font-bold text-zinc-950">
            条件を決めて、実際に比べてみましょう
          </p>
          <p className="mt-2 text-sm text-zinc-600">
            入力スタイルやデータ出力条件での絞り込みや、最大3件の横並び比較がすぐ試せます。
          </p>
          <Link
            to="/diary#catalog"
            className="group mt-4 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800"
          >
            日記アプリコンシェルジュで探す
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </>
  );
}

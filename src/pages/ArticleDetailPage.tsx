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

      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#8A8075]">
          <Link to="/articles" className="inline-flex items-center gap-1 hover:text-[#AE4924]">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            選び方コラム一覧
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-[#24201B]">{article.category}</span>
        </nav>

        <header className="border-b border-[#E6DFD3] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[#FCEEE8] px-2.5 py-0.5 font-bold text-[#AE4924]">
              {article.category}
            </span>
            <span className="font-num text-[#8A8075]">公開 {article.publishedAt}</span>
            <span className="font-num text-[#8A8075]">更新 {article.updatedAt}</span>
            <span className="text-[#8A8075]">{article.readingTime}</span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-bold leading-snug text-[#24201B] sm:text-3xl">
            {article.title}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#5C544B] sm:text-base">
            {article.lead}
          </p>
        </header>

        {/* Table of contents */}
        <nav
          aria-label="目次"
          className="mt-6 rounded-2xl border border-[#E6DFD3] bg-[#F3EDE3] p-5"
        >
          <p className="text-xs font-bold tracking-wider text-[#6B6258]">目次</p>
          <ol className="mt-2.5 space-y-1.5 text-sm text-[#453E36]">
            {article.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="underline decoration-[#D4C8B4] underline-offset-4 hover:text-[#AE4924]"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-8 space-y-10">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display border-b border-[#EAE3D7] pb-2 text-xl font-bold text-[#24201B] sm:text-2xl">
                {section.heading}
              </h2>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#453E36] sm:text-base">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 rounded-2xl border border-[#E6DFD3] bg-white px-7 py-4 text-sm text-[#453E36]">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.tip && (
                <div className="mt-4 flex gap-3 rounded-2xl border border-[#D3E5DC] bg-[#F2F8F5] p-4 text-sm leading-relaxed text-[#2F4D42]">
                  <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#2F6F5E]" aria-hidden="true" />
                  <p>{section.tip}</p>
                </div>
              )}

              {section.cta && (
                <div className="mt-5">
                  <Link
                    to={section.cta.to}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#24201B] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C85A32] sm:text-sm"
                  >
                    {section.cta.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-[#E6DFD3] bg-white p-6 text-center shadow-xs">
          <p className="font-display text-lg font-bold text-[#24201B]">
            条件を決めて、実際に比べてみましょう
          </p>
          <p className="mt-2 text-sm text-[#5C544B]">
            入力スタイルやデータ出力条件での絞り込みや、最大3件の横並び比較がすぐ試せます。
          </p>
          <Link
            to="/diary#catalog"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#C85A32] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#AE4924]"
          >
            日記アプリコンシェルジュで探す
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </>
  );
}

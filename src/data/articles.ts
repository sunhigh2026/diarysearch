import articlesJson from './articles.json';
import type { ColumnArticle } from '../types/diary';

export const ARTICLES: ColumnArticle[] = articlesJson as ColumnArticle[];

export function getArticleBySlug(slug: string): ColumnArticle | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export type DiaryMedium = 'digital' | 'general' | 'paper';
export type DiaryStatus = 'published' | 'draft' | 'archived';
export type AppOrigin = '日本発' | '海外製' | '不明';
export type OriginFilter = '' | '日本発' | '海外製';
export type MediumFilter = 'all' | 'digital' | 'general';

export interface DiaryScreenshot {
  src: string;
  caption: string;
  credit: string;
}

export interface EditorialMeta {
  testedOn?: string;
  verdict?: string;
  pros?: string[];
  cons?: string[];
}

export interface DiaryApp {
  id: string;
  status: DiaryStatus;
  medium: DiaryMedium;
  name: string;
  developer: string;
  origin: AppOrigin;
  isIndie: boolean;
  isSelfDev: boolean;
  isFeatured: boolean;
  summary: string;
  mainTypes: string[];
  inputStyles: string[];
  platforms: string[];
  storage: string[];
  exportFormats: string[];
  features: string[];
  pricing: string[];
  priceDetail?: string;
  paidFeatures?: string;
  accountRequired: string;
  urlOfficial?: string;
  urlIos?: string;
  urlAndroid?: string;
  urlWeb?: string;
  lastVerified: string;
  // 拡張フィールド（公式アイコン・埋め込み・バッジ・QR・実機レビュー本文・スクリーンショット）
  appStoreId?: string;
  iconUrl?: string;
  appleEmbedUrl?: string;
  appleBadgeImgUrl?: string;
  qrImageUrl?: string;
  hideFallbackMock?: boolean;
  reviewMarkdown?: string;
  screenshots?: DiaryScreenshot[];
  editorialMeta?: EditorialMeta;
}

export interface ReviewLink {
  appId: string;
  title: string;
  media: string;
  url: string;
  comment: string;
  isPaid: boolean;
}

export type GeneralToolName =
  | 'Notion'
  | 'Obsidian'
  | 'Appleメモ'
  | 'Googleスプレッドシート'
  | 'その他';

export interface ToolExample {
  id: string;
  status: DiaryStatus;
  tool: GeneralToolName;
  styles: string[];
  title: string;
  sourceName: string;
  url: string;
  comment: string;
  isPaid: boolean;
  updatedAt: string;
}

export type TipCategory =
  | '続かない対策'
  | '何を書くか・型'
  | '振り返り・AI活用'
  | '心の整理・ジャーナリング'
  | '選び方';

export interface DiaryTipItem {
  id: string;
  status: DiaryStatus;
  category: TipCategory;
  tags: string[];
  title: string;
  sourceName: string;
  url: string;
  comment: string;
  isPaid: boolean;
  updatedAt: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  tip?: string;
  cta?: {
    label: string;
    to: string;
  };
}

export interface ColumnArticle {
  slug: string;
  title: string;
  description: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  lead: string;
  sections: ArticleSection[];
}

export type SortOption = 'updated' | 'name' | 'omikuji';

export interface CatalogFilterState {
  q: string;
  mediumFilter: MediumFilter;
  origin: OriginFilter;
  mainTypes: string[];
  inputStyles: string[];
  platforms: string[];
  storage: string[];
  exportFormats: string[];
  features: string[];
  pricing: string[];
  noAccountOnly: boolean;
  indieOnly: boolean;
  sort: SortOption;
  fromQuiz: boolean;
}

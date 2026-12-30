export const SITE_CONFIG = {
  siteName: 'Hidapia アプリ図鑑',
  subBrand: 'こだわりアプリ図鑑',
  shortName: 'Hidapia アプリ図鑑',
  tagline: 'ジャンル別の日本語UI対応アプリ検索・比較ポータル',
  siteUrl: 'https://zukan.hidapia.com',
  operatorName: 'Hidapia Studio（ひだぴ）',
  selfDevApp: {
    id: 'logpia',
    name: 'Logpia',
    url: 'https://logpia.hidapia.com',
  },
  // 公開前にご自身の Google フォーム URL へ差し替えてください
  forms: {
    requestApp: 'https://docs.google.com/forms/',
    recommendReview: 'https://docs.google.com/forms/',
    correctionRequest: 'https://docs.google.com/forms/',
  },
  gaId: import.meta.env.VITE_GA_ID?.trim() || '',
  adsenseClient: import.meta.env.VITE_ADSENSE_CLIENT?.trim() || '',
} as const;

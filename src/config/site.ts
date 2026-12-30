export const SITE_CONFIG = {
  siteName: '【日記アプリ図鑑~Diary Search~】',
  shortName: '日記アプリ図鑑',
  tagline: 'デジタル日記アプリ・Web日記の検索・比較ポータル',
  siteUrl: 'https://diarysearch.hidapia.com',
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

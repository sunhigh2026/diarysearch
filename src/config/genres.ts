export interface GenreShortcut {
  label: string;
  description: string;
  to: string;
}

export interface GenreDefinition {
  id: string;
  status: 'live' | 'coming_soon';
  badge: string;
  path: string;
  name: string;
  shortName: string;
  description: string;
  shortcuts?: GenreShortcut[];
}

export const GENRES: GenreDefinition[] = [
  {
    id: 'diary',
    status: 'live',
    badge: '公開中 v1.0',
    path: '/diary',
    name: '日記アプリコンシェルジュ',
    shortName: '日記アプリコンシェルジュ',
    description:
      '汎用ノート（Notion・Obsidian等）や手書きPDF手帳を除いた、日本語UI対応のデジタル日記・Web日記サービス専用の比較・案内コーナー。入力スタイルやデータ保存先・出力DLまで横断比較できます。',
    shortcuts: [
      {
        label: '音声入力で書ける',
        description: '話して記録を残したい人向け',
        to: '/diary?input=音声入力・文字起こし#catalog',
      },
      {
        label: '買い切り・完全無料',
        description: '毎月の固定費を抑えて続ける',
        to: '/diary?price=完全無料&price=買い切り#catalog',
      },
      {
        label: 'データDL可能',
        description: 'Markdown / CSV / PDF / 製本',
        to: '/diary?export=テキスト・Markdown&export=CSV・JSON&export=PDF・HTML&export=紙印刷・製本#catalog',
      },
      {
        label: '日本発の個人開発',
        description: '国内の個人開発アプリを応援',
        to: '/diary?origin=日本発&indie=1#catalog',
      },
      {
        label: '登録不要ですぐ試せる',
        description: 'アカウント作成なしで開始',
        to: '/diary?noAccount=1#catalog',
      },
    ],
  },
  {
    id: 'study',
    status: 'coming_soon',
    badge: 'Coming Soon',
    path: '/study',
    name: '学習・暗記アプリ図鑑',
    shortName: '学習・暗記',
    description:
      '間隔反復・単語帳・勉強記録など、日本語UIで快適に使える学習・暗記特化アプリの比較シリーズを準備中です。',
  },
  {
    id: 'paper-diary',
    status: 'coming_soon',
    badge: '拡張予定',
    path: '/diary',
    name: '紙日記・連用日記カテゴリー',
    shortName: '紙日記（paper）',
    description:
      '将来の「形式=paper」データ拡張により、デジタル日記と同じ図鑑内で3年・5年連用日記などの紙手帳も比較できるようになります。',
  },
];

export const LIVE_DIARY_GENRE = GENRES[0];
export const UPCOMING_GENRES = GENRES.filter((g) => g.status === 'coming_soon');

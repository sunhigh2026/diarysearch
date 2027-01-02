import type { CatalogFilterState, OriginFilter } from '../types/diary';

export const ORIGIN_FILTER_OPTIONS: ReadonlyArray<{ value: OriginFilter; label: string }> = [
  { value: '', label: 'すべて' },
  { value: '日本発', label: '日本発のみ' },
  { value: '海外製', label: '海外製のみ' },
] as const;

export const MAIN_TYPES = [
  '一言・つぶやき',
  'じっくり長文',
  'ライフログ',
  '継続・習慣',
  '感情・メンタル',
  '日記＋ToDo',
  '音声・写真',
  'AI分析・連携',
] as const;

export const INPUT_STYLES = [
  'テキスト',
  '音声入力・文字起こし',
  'AI対話・チャット',
  '写真・動画',
  '気分・スタンプ',
  'メール返信',
] as const;

export const PLATFORMS = ['iOS', 'Android', 'Web', 'PWA', 'Mac', 'Windows'] as const;

export const STORAGE_OPTIONS = [
  '端末ローカル',
  '独自クラウド',
  'iCloud',
  'Googleドライブ・シート',
  'セルフホスト',
] as const;

export const EXPORT_FORMATS = [
  'テキスト・Markdown',
  'CSV・JSON',
  'PDF・HTML',
  '紙印刷・製本',
  '有料のみ可',
  '不可',
  '不明',
] as const;

// 掲載対象自体を「日本語UI対応のみ」としているため、9項目を正とする
export const FEATURES = [
  'オフライン対応',
  'パスコード・生体ロック',
  'E2E暗号化',
  '過去振り返り',
  'AI要約・分析',
  '共有・交換日記',
  'ウィジェット',
  '地図・歩数連携',
  '広告なし',
] as const;

export const PRICING_OPTIONS = [
  '完全無料',
  '無料＋広告',
  '買い切り',
  'サブスク',
  'OSS',
  '不明',
] as const;

export interface QuizOption {
  id: string;
  label: string;
  hint: string;
  patch: Partial<CatalogFilterState>;
}

export interface QuizQuestion {
  id: 'q1' | 'q2' | 'q3';
  stepLabel: string;
  question: string;
  options: QuizOption[];
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    stepLabel: 'Q1 / 3',
    question: 'どうやって残したい？',
    options: [
      {
        id: 'short',
        label: '一言サッと',
        hint: 'SNS感覚で短く続けたい',
        patch: { mainTypes: ['一言・つぶやき'] },
      },
      {
        id: 'voice-ai',
        label: '音声・AIとおしゃべり',
        hint: '話したり対話で整理したい',
        patch: { inputStyles: ['音声入力・文字起こし', 'AI対話・チャット'] },
      },
      {
        id: 'long',
        label: 'じっくり長文',
        hint: 'しっかり思考を書き残したい',
        patch: { mainTypes: ['じっくり長文'] },
      },
      {
        id: 'task-mood',
        label: 'タスクや気分も一緒',
        hint: 'ToDoや感情アイコンで管理したい',
        patch: { mainTypes: ['日記＋ToDo', '感情・メンタル'] },
      },
    ],
  },
  {
    id: 'q2',
    stepLabel: 'Q2 / 3',
    question: 'データはどう残したい？',
    options: [
      {
        id: 'export',
        label: '手元にDL・バックアップしたい',
        hint: 'Markdown / CSV / PDF / 製本など',
        patch: {
          exportFormats: ['テキスト・Markdown', 'CSV・JSON', 'PDF・HTML', '紙印刷・製本'],
        },
      },
      {
        id: 'local-drive',
        label: 'Googleドライブやローカル重視',
        hint: '自分のストレージに保存したい',
        patch: { storage: ['端末ローカル', 'Googleドライブ・シート'] },
      },
      {
        id: 'any-storage',
        label: 'こだわらない',
        hint: 'まずは使い勝手で探したい',
        patch: {},
      },
    ],
  },
  {
    id: 'q3',
    stepLabel: 'Q3 / 3',
    question: '始めやすさは？',
    options: [
      {
        id: 'free-buyout',
        label: '完全無料・買い切り',
        hint: '毎月の固定費を抑えたい',
        patch: { pricing: ['完全無料', '買い切り'] },
      },
      {
        id: 'no-account',
        label: '登録不要ですぐ試せる',
        hint: 'アカウント作成なしで始めたい',
        patch: { noAccountOnly: true },
      },
      {
        id: 'desktop-web',
        label: 'ブラウザ・PCでも使いたい',
        hint: 'Web / PWA / Mac / Windows 対応',
        patch: { platforms: ['Web', 'PWA', 'Mac', 'Windows'] },
      },
      {
        id: 'any-start',
        label: 'こだわらない',
        hint: '条件に合う候補を広く見たい',
        patch: {},
      },
    ],
  },
];

export const MEDIUM_FILTER_OPTIONS = [
  { value: 'all', label: 'すべて' },
  { value: 'digital', label: '日記専用アプリ' },
  { value: 'general', label: '汎用ツール' },
] as const;

export const EMPTY_FILTER_STATE: CatalogFilterState = {
  q: '',
  mediumFilter: 'all',
  origin: '',
  mainTypes: [],
  inputStyles: [],
  platforms: [],
  storage: [],
  exportFormats: [],
  features: [],
  pricing: [],
  noAccountOnly: false,
  indieOnly: false,
  sort: 'updated',
  fromQuiz: false,
};

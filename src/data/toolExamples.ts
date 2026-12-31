import toolExamplesJson from './diary/tool-examples.json';
import type { GeneralToolName, ToolExample } from '../types/diary';

const ALL_TOOL_EXAMPLES = toolExamplesJson as ToolExample[];

export type ToolFilterValue = 'すべて' | GeneralToolName | 'quick-tools';

export const GENERAL_TOOL_TABS: ReadonlyArray<'すべて' | GeneralToolName> = [
  'すべて',
  'Notion',
  'Obsidian',
  'Appleメモ',
  'Googleスプレッドシート',
  'その他',
];

export const QUICK_GROUP_TOOLS: ReadonlyArray<GeneralToolName> = [
  'Appleメモ',
  'Googleスプレッドシート',
  'その他',
];

/**
 * 出力対象（publishedのみ / INCLUDE_DRAFT=true時はdraft含む）の制御は build:data 側で行う。
 */
export const PUBLISHED_TOOL_EXAMPLES: ToolExample[] = ALL_TOOL_EXAMPLES.filter(
  (item) => item.status === 'published' || item.status === 'draft'
);

export const ALL_TOOL_STYLES: string[] = (() => {
  const counts = new Map<string, number>();
  for (const item of PUBLISHED_TOOL_EXAMPLES) {
    for (const style of item.styles) {
      counts.set(style, (counts.get(style) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return a[0].localeCompare(b[0], 'ja');
    })
    .map(([style]) => style);
})();

export interface ToolGuideCard {
  id: 'notion' | 'obsidian' | 'quick-tools';
  title: string;
  targetFilter: ToolFilterValue;
  matchingTools: ReadonlyArray<GeneralToolName>;
  subtitle: string;
  pros: string[];
  pitfalls: string[];
}

export const TOOL_GUIDES: ReadonlyArray<ToolGuideCard> = [
  {
    id: 'notion',
    title: 'Notion',
    targetFilter: 'Notion',
    matchingTools: ['Notion'],
    subtitle: 'データベースやテンプレートで仕組み化したい人向け',
    pros: [
      'プロパティやタグ・カレンダー表示で自由に一覧化・振り返りできる',
      '配布テンプレートを活用し、ボタン1つで毎日の入力枠を作れる',
    ],
    pitfalls: [
      '項目の設計やレイアウト改善に凝りすぎて肝心の書く習慣が止まりやすい',
      'スマホでの起動・オフライン利用やデータ移行に少し手間がかかる',
    ],
  },
  {
    id: 'obsidian',
    title: 'Obsidian',
    targetFilter: 'Obsidian',
    matchingTools: ['Obsidian'],
    subtitle: 'Markdown・端末ローカル保存やAI振り返りを重視する人向け',
    pros: [
      'プレーンテキスト（Markdown）として端末ローカルに残り、長期保有に強い',
      'デイリーノートやローカルファイル連携でAI要約・振り返りへつなげやすい',
    ],
    pitfalls: [
      'プラグイン選定や設定・端末間同期の仕組みづくりに初期学習コストがある',
      '最初は素朴な見た目なので、快適に使うまで小さな調整が必要になる',
    ],
  },
  {
    id: 'quick-tools',
    title: '標準メモ・スプレッドシート等',
    targetFilter: 'quick-tools',
    matchingTools: QUICK_GROUP_TOOLS,
    subtitle: 'アプリを増やさず最速で書き始めたい人向け',
    pros: [
      '普段使っているAppleメモやスプレッドシートのまま0分で始められる',
      '余計な機能がなく動作が軽快で、バックアップや検索も慣れた手順で済む',
    ],
    pitfalls: [
      '記録が増えると過去の日記を日付や気分で振り返りにくくなりやすい',
      '写真・位置情報・継続カレンダーなど日記特化の演出は手作業になる',
    ],
  },
];

export function matchesToolFilter(item: ToolExample, filter: ToolFilterValue): boolean {
  if (filter === 'すべて') return true;
  if (filter === 'quick-tools') {
    return QUICK_GROUP_TOOLS.includes(item.tool);
  }
  return item.tool === filter;
}

import toolExamplesJson from './diary/tool-examples.json';
import type { DiaryApp, ToolExample } from '../types/diary';

const ALL_TOOL_EXAMPLES = toolExamplesJson as ToolExample[];

export const TOOL_NAME_TO_APP_ID: Record<string, string> = {
  Notion: 'notion',
  Obsidian: 'obsidian',
  Appleメモ: 'apple-notes',
  Googleスプレッドシート: 'google-sheets',
};

// ビルド時（scripts/csv-to-json.mjs）で INCLUDE_DRAFT に応じて draft の含有を制御する
export const VISIBLE_TOOL_EXAMPLES: ToolExample[] = ALL_TOOL_EXAMPLES.filter(
  (item) => item.status === 'published' || item.status === 'draft'
);

/**
 * tool_examples.csv の `ツール名` 列とアプリIDを完全一致またはエイリアスで紐づける。
 */
export function getToolExamplesByApp(app: Pick<DiaryApp, 'id' | 'name'>): ToolExample[] {
  const targetId = app.id.toLowerCase();
  return VISIBLE_TOOL_EXAMPLES.filter((item) => {
    const rawTool = item.tool.trim();
    const mappedId = TOOL_NAME_TO_APP_ID[rawTool];
    if (mappedId && mappedId === targetId) return true;
    return rawTool.toLowerCase() === targetId;
  });
}

export function getToolExampleCountByAppId(appId: string): number {
  return getToolExamplesByApp({ id: appId, name: '' }).length;
}

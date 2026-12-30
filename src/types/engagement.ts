import type { DiaryMedium } from '../types/diary';

/**
 * 将来 Cloudflare D1（投票・ランキング機能）へ接続する際の共通インターフェース。
 * v1.0 は静的サイト運用（No-op）として動作します。
 */
export interface DiaryEngagementStats {
  appId: string;
  medium: DiaryMedium;
  likes: number;
  updatedAt: string;
}

export interface VoteResult {
  ok: boolean;
  likes: number;
}

export interface EngagementClient {
  fetchStats: (appIds: string[]) => Promise<Record<string, DiaryEngagementStats>>;
  submitVote: (appId: string) => Promise<VoteResult>;
}

import {
  CheckSquare,
  Image as ImageIcon,
  Mail,
  Mic,
  Send,
  Sparkles,
  Square,
} from 'lucide-react';
import type { DiaryApp } from '../types/diary';

export type MockupVariant =
  | 'email'
  | 'ai-chat'
  | 'checklist'
  | 'mood-calendar'
  | 'timeline'
  | 'stationery';

export function resolveMockupVariant(app: DiaryApp): MockupVariant {
  if (app.inputStyles.includes('メール返信')) return 'email';
  if (app.inputStyles.includes('AI対話・チャット')) return 'ai-chat';
  if (app.mainTypes.includes('日記＋ToDo')) return 'checklist';
  if (
    app.inputStyles.includes('気分・スタンプ') &&
    !app.mainTypes.includes('一言・つぶやき')
  ) {
    return 'mood-calendar';
  }
  if (
    app.mainTypes.includes('感情・メンタル') &&
    app.inputStyles.includes('気分・スタンプ')
  ) {
    return 'mood-calendar';
  }
  if (app.mainTypes.includes('一言・つぶやき')) return 'timeline';
  return 'stationery';
}

const VARIANT_LABEL: Record<MockupVariant, string> = {
  email: 'メール返信風',
  'ai-chat': 'AI対話・音声風',
  checklist: '日記＋ToDo風',
  'mood-calendar': '気分＆カレンダー風',
  timeline: 'タイムライン風',
  stationery: 'じっくり便箋風',
};

function EmailMock() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[var(--r-btn)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
          <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span className="truncate">Re: 今日のひとこと</span>
        </div>
        <span className="font-num shrink-0 text-[13px] leading-[1.3] text-[var(--ink-3)]">
          21:00
        </span>
      </div>

      <div className="flex items-stretch gap-3 rounded-[var(--r-btn)] bg-[var(--paper)] px-3 py-3">
        <span className="w-1 shrink-0 rounded-[var(--r-chip)] bg-[var(--accent)]" aria-hidden="true" />
        <p className="truncate text-[13px] leading-[1.3] text-[var(--ink-2)]">
          1年前の今日：雨上がりに散歩した…
        </p>
      </div>

      <div className="space-y-2">
        <div className="h-2 w-11/12 rounded-[var(--r-chip)] bg-[var(--line)]" />
        <div className="h-2 w-3/4 rounded-[var(--r-chip)] bg-[var(--paper)]" />
      </div>

      <div className="flex items-center gap-2 text-[13px] font-semibold leading-[1.3] text-[var(--accent)]">
        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>返信して記録</span>
      </div>
    </div>
  );
}

function AiChatMock() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3">
      <div className="flex items-start gap-2">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--r-chip)] bg-[var(--card)] text-[var(--accent)] shadow-[var(--shadow)]">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        </span>
        <div className="rounded-[var(--r-btn)] bg-[var(--card)] px-4 py-3 text-[13px] font-medium leading-[1.3] text-[var(--ink)] shadow-[var(--shadow)]">
          今日いちばんホッとした瞬間は？
        </div>
      </div>

      <div className="ml-auto flex w-11/12 items-center gap-3 rounded-[var(--r-btn)] bg-[var(--paper)] px-4 py-3 shadow-[var(--shadow)]">
        <svg viewBox="0 0 44 16" className="h-4 w-11 shrink-0" aria-hidden="true">
          <rect x="0" y="6" width="3" height="4" rx="1.5" fill="var(--line)" />
          <rect x="6" y="2" width="3" height="12" rx="1.5" fill="var(--accent)" />
          <rect x="12" y="5" width="3" height="6" rx="1.5" fill="var(--ink-3)" />
          <rect x="18" y="1" width="3" height="14" rx="1.5" fill="var(--accent)" />
          <rect x="24" y="4" width="3" height="8" rx="1.5" fill="var(--accent)" />
          <rect x="30" y="2" width="3" height="12" rx="1.5" fill="var(--ink-3)" />
          <rect x="36" y="5" width="3" height="6" rx="1.5" fill="var(--line)" />
        </svg>
        <span className="truncate text-[13px] font-medium leading-[1.3] text-[var(--ink-2)]">
          温かいお茶を飲んだ時
        </span>
      </div>

      <div className="ml-10 inline-flex w-fit items-center gap-2 rounded-[var(--r-chip)] bg-[var(--ok-bg)] px-3 py-1 text-[13px] font-medium leading-[1.3] text-[var(--ok)]">
        <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>感情まとめ：おだやか</span>
      </div>
    </div>
  );
}

function ChecklistMock() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[var(--r-btn)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
          今日の記録とタスク
        </span>
        <span className="font-num text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
          2 / 3
        </span>
      </div>

      <div className="h-2 w-4/5 rounded-[var(--r-chip)] bg-[var(--paper)]" />

      <div className="space-y-3 text-[13px] leading-[1.3]">
        <div className="flex items-center gap-2 text-[var(--ink-3)]">
          <CheckSquare className="h-4 w-4 shrink-0 text-[var(--ok)]" aria-hidden="true" />
          <span className="truncate line-through">朝のストレッチ</span>
        </div>
        <div className="flex items-center gap-2 text-[var(--ink-3)]">
          <CheckSquare className="h-4 w-4 shrink-0 text-[var(--ok)]" aria-hidden="true" />
          <span className="truncate line-through">読書メモを3行書く</span>
        </div>
        <div className="flex items-center gap-2 font-medium text-[var(--ink-2)]">
          <Square className="h-4 w-4 shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
          <span className="truncate">明日の予定を見直す</span>
        </div>
      </div>
    </div>
  );
}

function MoodCalendarMock() {
  const dots = [
    'var(--line)', 'var(--accent)', 'var(--accent-soft)', 'var(--line)', 'var(--ok)', 'var(--ok-bg)', 'var(--accent-soft)',
    'var(--ok)', 'var(--line)', 'var(--accent)', 'var(--ok-bg)', 'var(--line)', 'var(--accent)', 'var(--ok)',
  ];

  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[var(--r-btn)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-num text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
          12月のきぶん
        </span>
        <div className="flex items-center gap-2">
          {[
            { color: 'var(--accent)', path: 'M6 9.5c.8 1 2.2 1 3 0' },
            { color: 'var(--ok)', path: 'M6 9.8h3' },
            { color: 'var(--ink-3)', path: 'M6 10.5c.8-.9 2.2-.9 3 0' },
          ].map((face, idx) => (
            <svg key={idx} viewBox="0 0 15 15" className="h-5 w-5" aria-hidden="true">
              <circle cx="7.5" cy="7.5" r="6" stroke={face.color} strokeWidth="1.2" fill="var(--paper)" />
              <circle cx="5.4" cy="6.2" r="0.9" fill={face.color} />
              <circle cx="9.6" cy="6.2" r="0.9" fill={face.color} />
              <path d={face.path} stroke={face.color} strokeWidth="1.2" strokeLinecap="round" fill="none" />
            </svg>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 rounded-[var(--r-btn)] bg-[var(--paper)] p-4">
        {dots.map((color, idx) => (
          <span
            key={idx}
            className="aspect-square w-full rounded-[var(--r-chip)]"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineMock() {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-3">
      <div className="flex items-stretch gap-3 rounded-[var(--r-btn)] bg-[var(--card)] p-4 shadow-[var(--shadow)]">
        <span className="w-1 shrink-0 rounded-[var(--r-chip)] bg-[var(--accent)]" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 text-[13px] leading-[1.3]">
            <span className="font-num font-semibold text-[var(--ink)]">08:20</span>
            <span className="text-[var(--ink-3)]">#朝メモ</span>
          </div>
          <p className="mt-2 truncate text-[13px] font-medium leading-[1.3] text-[var(--ink-2)]">
            コーヒーの香りでスッキリ起床
          </p>
        </div>
      </div>

      <div className="flex items-stretch gap-3 rounded-[var(--r-btn)] bg-[var(--card)] p-4 shadow-[var(--shadow)]">
        <span className="w-1 shrink-0 rounded-[var(--r-chip)] bg-[var(--line)]" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2 text-[13px] leading-[1.3]">
            <span className="font-num font-semibold text-[var(--ink-2)]">21:45</span>
            <span className="text-[var(--ink-3)]">#ふり返り</span>
          </div>
          <div className="mt-3 h-2 w-4/5 rounded-[var(--r-chip)] bg-[var(--paper)]" />
        </div>
      </div>
    </div>
  );
}

function StationeryMock({ hasVoice, hasPhoto }: { hasVoice: boolean; hasPhoto: boolean }) {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[var(--r-btn)] bg-[var(--card)] p-5 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-2">
        <span className="font-num text-[16px] font-semibold leading-[1.3] text-[var(--ink)]">
          2026.12.28 MON
        </span>
        <div className="flex items-center gap-2">
          {hasVoice && (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--r-chip)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <Mic className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
          {hasPhoto && (
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[var(--r-chip)] bg-[var(--paper)] text-[var(--ink-2)]">
              <ImageIcon className="h-4 w-4" aria-hidden="true" />
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex-1 space-y-3">
          <div className="h-2 w-full rounded-[var(--r-chip)] bg-[var(--line)]" />
          <div className="h-2 w-11/12 rounded-[var(--r-chip)] bg-[var(--paper)]" />
          <div className="h-2 w-4/5 rounded-[var(--r-chip)] bg-[var(--line)]" />
          <div className="h-2 w-2/3 rounded-[var(--r-chip)] bg-[var(--paper)]" />
        </div>
        {hasPhoto && (
          <div className="flex h-16 w-20 shrink-0 flex-col items-center justify-center gap-2 rounded-[var(--r-btn)] bg-[var(--paper)]">
            <div className="h-3 w-3 rounded-[var(--r-chip)] bg-[var(--accent-soft)]" />
            <div className="h-4 w-12 rounded-[var(--r-btn)] bg-[var(--line)]" />
          </div>
        )}
      </div>

      <div className="h-2 w-2/5 rounded-[var(--r-chip)] bg-[var(--accent-soft)]" />
    </div>
  );
}

interface MiniUiMockupProps {
  app: DiaryApp;
  size?: 'sm' | 'lg';
}

export function MiniUiMockup({ app, size = 'sm' }: MiniUiMockupProps) {
  const variant = resolveMockupVariant(app);
  const label = VARIANT_LABEL[variant];
  const hasVoice = app.inputStyles.includes('音声入力・文字起こし');
  const hasPhoto = app.inputStyles.includes('写真・動画');

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-[var(--accent-soft)] ${
        size === 'lg'
          ? 'rounded-[var(--r-btn)] border border-[var(--line)] p-6 pb-10'
          : 'p-4 pb-10'
      }`}
      role="img"
      aria-label={`${app.name}の画面イメージ（${label}）`}
    >
      <div className="h-full w-full">
        {variant === 'email' && <EmailMock />}
        {variant === 'ai-chat' && <AiChatMock />}
        {variant === 'checklist' && <ChecklistMock />}
        {variant === 'mood-calendar' && <MoodCalendarMock />}
        {variant === 'timeline' && <TimelineMock />}
        {variant === 'stationery' && <StationeryMock hasVoice={hasVoice} hasPhoto={hasPhoto} />}
      </div>

      <span
        className={`absolute bottom-2 text-[13px] font-medium leading-[1.3] text-[var(--ink-3)] ${
          size === 'lg' ? 'left-6' : 'right-4'
        }`}
      >
        {label}
      </span>

      {size === 'lg' && (
        <span className="absolute bottom-2 right-6 text-[13px] font-medium leading-[1.3] text-[var(--ink-3)]">
          ※タイプ別イメージ
        </span>
      )}

      {app.iconUrl && (
        <img
          src={app.iconUrl}
          alt={`${app.name} アイコン`}
          className="absolute left-4 top-4 h-8 w-8 rounded-[var(--r-btn)] border border-[var(--line)] bg-[var(--card)] object-cover"
          loading="lazy"
        />
      )}
    </div>
  );
}

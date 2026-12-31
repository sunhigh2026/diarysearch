import {
  CheckSquare,
  Mail,
  Mic,
  Send,
  Sparkles,
  Square,
  Image as ImageIcon,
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
    <div className="mx-auto flex h-full w-full max-w-[235px] flex-col justify-center">
      <div className="rounded-xl border border-zinc-200/90 bg-white p-2.5 shadow-xs">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-zinc-900">
            <Mail className="h-3 w-3 text-blue-600" aria-hidden="true" />
            <span>Re: 今日のひとこと</span>
          </div>
          <span className="font-num text-[9px] text-zinc-400">21:00</span>
        </div>
        <div className="mt-2 border-l-2 border-zinc-300 bg-zinc-50 px-2 py-1 text-[9px] text-zinc-500">
          1年前の今日：雨上がりに散歩した…
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-1.5 w-11/12 rounded-full bg-zinc-200" />
          <div className="h-1.5 w-4/5 rounded-full bg-zinc-100" />
        </div>
        <div className="mt-1.5 flex justify-start">
          <span className="inline-flex items-center gap-1 rounded-md bg-zinc-950 px-2 py-0.5 text-[8.5px] font-medium text-white">
            <Send className="h-2.5 w-2.5" aria-hidden="true" />
            返信して記録
          </span>
        </div>
      </div>
    </div>
  );
}

function AiChatMock() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[240px] flex-col justify-center gap-1.5">
      <div className="flex items-start gap-1.5">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-white">
          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
        </span>
        <div className="rounded-xl rounded-tl-sm border border-zinc-200/90 bg-white px-2.5 py-1.5 text-[9.5px] font-medium text-zinc-800 shadow-xs">
          今日いちばんホッとした瞬間は？
        </div>
      </div>
      <div className="ml-auto flex max-w-[84%] items-center gap-2 rounded-xl rounded-tr-sm bg-zinc-950 px-2.5 py-1.5 text-[9px] text-white shadow-xs">
        <svg viewBox="0 0 40 14" className="h-3 w-10 shrink-0" aria-hidden="true">
          <rect x="1" y="5" width="2.2" height="4" rx="1.1" fill="#A1A1AA" />
          <rect x="6" y="2" width="2.2" height="10" rx="1.1" fill="#FFFFFF" />
          <rect x="11" y="4" width="2.2" height="6" rx="1.1" fill="#A1A1AA" />
          <rect x="16" y="1" width="2.2" height="12" rx="1.1" fill="#60A5FA" />
          <rect x="21" y="3" width="2.2" height="8" rx="1.1" fill="#FFFFFF" />
          <rect x="26" y="2" width="2.2" height="10" rx="1.1" fill="#A1A1AA" />
          <rect x="31" y="4" width="2.2" height="6" rx="1.1" fill="#FFFFFF" />
        </svg>
        <span className="whitespace-nowrap">温かいお茶を飲んだ時</span>
      </div>
      <div className="ml-6 inline-flex w-fit items-center gap-1 rounded-md border border-blue-200/80 bg-blue-50 px-2 py-0.5 text-[8.5px] font-medium text-blue-700">
        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
        <span>感情まとめ：おだやか</span>
      </div>
    </div>
  );
}

function ChecklistMock() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[238px] items-center">
      <div className="w-full rounded-xl border border-zinc-200/90 bg-white p-2.5 shadow-xs">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-1">
          <span className="text-[9.5px] font-semibold text-zinc-900">今日の記録とタスク</span>
          <span className="font-num text-[8.5px] font-medium text-zinc-400">2 / 3</span>
        </div>
        <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-zinc-100" />
        <div className="mt-2 space-y-1.5 text-[9.5px] text-zinc-700">
          <div className="flex items-center gap-1.5">
            <CheckSquare className="h-3 w-3 shrink-0 text-blue-600" aria-hidden="true" />
            <span className="text-zinc-400 line-through">朝のストレッチ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckSquare className="h-3 w-3 shrink-0 text-blue-600" aria-hidden="true" />
            <span className="text-zinc-400 line-through">読書メモを3行書く</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="h-3 w-3 shrink-0 text-zinc-300" aria-hidden="true" />
            <span>明日の予定を見直す</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MoodCalendarMock() {
  const dots = [
    '#E4E4E7', '#71717A', '#A1A1AA', '#E4E4E7', '#52525B', '#D4D4D8', '#A1A1AA',
    '#71717A', '#E4E4E7', '#2563EB', '#A1A1AA', '#D4D4D8', '#71717A', '#09090B',
  ];

  return (
    <div className="mx-auto flex h-full w-full max-w-[238px] items-center">
      <div className="w-full rounded-xl border border-zinc-200/90 bg-white p-2.5 shadow-xs">
        <div className="flex items-center justify-between pb-1.5">
          <span className="font-num text-[9.5px] font-semibold text-zinc-900">12月のきぶん</span>
          <div className="flex items-center gap-1">
            {[
              { color: '#2563EB', path: 'M6 9.5c.8 1 2.2 1 3 0' },
              { color: '#71717A', path: 'M6 9.8h3' },
              { color: '#A1A1AA', path: 'M6 10.5c.8-.9 2.2-.9 3 0' },
            ].map((face, idx) => (
              <svg key={idx} viewBox="0 0 15 15" className="h-4 w-4" aria-hidden="true">
                <circle cx="7.5" cy="7.5" r="6" stroke={face.color} strokeWidth="1.2" fill="#FAFAFA" />
                <circle cx="5.4" cy="6.2" r="0.9" fill={face.color} />
                <circle cx="9.6" cy="6.2" r="0.9" fill={face.color} />
                <path d={face.path} stroke={face.color} strokeWidth="1.2" strokeLinecap="round" fill="none" />
              </svg>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5 rounded-lg border border-zinc-100 bg-zinc-50 p-2">
          {dots.map((color, idx) => (
            <span
              key={idx}
              className="mx-auto h-3 w-3 rounded-[4px]"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TimelineMock() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[240px] flex-col justify-center">
      <div className="relative space-y-2 pl-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-zinc-200">
        <div className="relative rounded-xl border border-zinc-200/90 bg-white px-2.5 py-1.5 shadow-xs">
          <span className="absolute -left-[15px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-[#FAFAFA] bg-blue-600" />
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-num font-semibold text-zinc-900">08:20</span>
            <span className="rounded bg-zinc-100 px-1.5 py-px text-[8px] font-medium text-zinc-600">
              #朝メモ
            </span>
          </div>
          <p className="mt-0.5 text-[9.5px] text-zinc-600">コーヒーの香りでスッキリ起床</p>
        </div>
        <div className="relative rounded-xl border border-zinc-200/90 bg-white px-2.5 py-1.5 shadow-xs">
          <span className="absolute -left-[15px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-[#FAFAFA] bg-zinc-900" />
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-num font-semibold text-zinc-700">21:45</span>
            <span className="rounded bg-zinc-100 px-1.5 py-px text-[8px] font-medium text-zinc-500">
              #ふり返り
            </span>
          </div>
          <div className="mt-1 h-1.5 w-5/6 rounded-full bg-zinc-200" />
        </div>
      </div>
    </div>
  );
}

function StationeryMock({ hasVoice, hasPhoto }: { hasVoice: boolean; hasPhoto: boolean }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-[238px] items-center">
      <div className="relative w-full rounded-xl border border-zinc-200/90 bg-white p-2.5 shadow-xs">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-1.5">
          <span className="font-num text-[9.5px] font-semibold text-zinc-900">2026.12.28 MON</span>
          <div className="flex items-center gap-1">
            {hasVoice && (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                <Mic className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            )}
            {hasPhoto && (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-md bg-zinc-100 text-zinc-600">
                <ImageIcon className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
        <div className="mt-2 flex gap-2.5">
          <div className="flex-1 space-y-2 py-0.5">
            <div className="h-1.5 w-full rounded-full bg-zinc-300" />
            <div className="h-1.5 w-11/12 rounded-full bg-zinc-200" />
            <div className="h-1.5 w-4/5 rounded-full bg-zinc-200" />
            <div className="h-1.5 w-2/3 rounded-full bg-zinc-100" />
          </div>
          {hasPhoto && (
            <div className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50">
              <div className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <div className="mt-1 h-4 w-10 rounded-sm bg-zinc-200" />
            </div>
          )}
        </div>
      </div>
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
      className={`relative overflow-hidden bg-[#FAFAFA] ${
        size === 'lg'
          ? 'h-52 rounded-2xl border border-zinc-200/80 px-6 py-5 sm:h-60'
          : 'h-28 rounded-t-2xl border-b border-zinc-100 px-3 py-2'
      }`}
      role="img"
      aria-label={`${app.name}の画面イメージ（${label}）`}
    >
      <div
        className={
          size === 'lg'
            ? 'h-full scale-110 transition-transform sm:scale-125'
            : 'h-full origin-center scale-[0.84]'
        }
      >
        {variant === 'email' && <EmailMock />}
        {variant === 'ai-chat' && <AiChatMock />}
        {variant === 'checklist' && <ChecklistMock />}
        {variant === 'mood-calendar' && <MoodCalendarMock />}
        {variant === 'timeline' && <TimelineMock />}
        {variant === 'stationery' && <StationeryMock hasVoice={hasVoice} hasPhoto={hasPhoto} />}
      </div>

      <span
        className={`absolute bottom-2 rounded-md border border-zinc-200/80 bg-white/95 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 backdrop-blur-xs ${
          size === 'lg' ? 'left-3' : 'right-2.5'
        }`}
      >
        {label}
      </span>

      {size === 'lg' && (
        <span className="absolute bottom-2 right-3 rounded-md border border-zinc-200/80 bg-white/95 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500 backdrop-blur-xs">
          ※タイプ別イメージ
        </span>
      )}

      {app.iconUrl && (
        <img
          src={app.iconUrl}
          alt={`${app.name} アイコン`}
          className="absolute left-3 top-3 h-8 w-8 rounded-lg border border-zinc-200 bg-white object-cover shadow-xs"
          loading="lazy"
        />
      )}
    </div>
  );
}

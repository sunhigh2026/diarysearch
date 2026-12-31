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

const VARIANT_META: Record<MockupVariant, { bg: string; label: string; accent: string }> = {
  email: { bg: 'bg-[#FBF0E6]', label: 'メール返信風', accent: 'text-[#B4532A]' },
  'ai-chat': { bg: 'bg-[#EEF2FA]', label: 'AI対話・音声風', accent: 'text-[#3F5C8E]' },
  checklist: { bg: 'bg-[#EBF5F0]', label: '日記＋ToDo風', accent: 'text-[#2F6F5E]' },
  'mood-calendar': { bg: 'bg-[#FCF5E1]', label: '気分＆カレンダー風', accent: 'text-[#9A6B19]' },
  timeline: { bg: 'bg-[#FBEFE9]', label: 'タイムライン風', accent: 'text-[#B84C2C]' },
  stationery: { bg: 'bg-[#F1F0E8]', label: 'じっくり便箋風', accent: 'text-[#5C5A48]' },
};

function EmailMock() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[235px] flex-col justify-center">
      <div className="rounded-xl border border-[#ECD6C5] bg-white p-2.5 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#F3E5D8] pb-1.5">
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#6E4C3B]">
            <Mail className="h-3 w-3 text-[#C85A32]" aria-hidden="true" />
            <span>Re: 今日のひとこと</span>
          </div>
          <span className="font-num text-[9px] text-[#B09786]">21:00</span>
        </div>
        <div className="mt-2 border-l-2 border-[#E6B89C] bg-[#FDF7F2] px-2 py-1 text-[9px] text-[#8E6F5E]">
          1年前の今日：雨上がりに散歩した…
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-1.5 w-11/12 rounded-full bg-[#EAD9CC]" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#F1E5DC]" />
        </div>
        <div className="mt-1.5 flex justify-start">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#C85A32] px-2 py-0.5 text-[8.5px] font-bold text-white">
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
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#3F5C8E] text-white">
          <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
        </span>
        <div className="rounded-2xl rounded-tl-sm border border-[#D7E0F0] bg-white px-2.5 py-1.5 text-[9.5px] font-medium text-[#344A6E] shadow-xs">
          今日いちばんホッとした瞬間は？
        </div>
      </div>
      <div className="ml-auto flex max-w-[82%] items-center gap-2 rounded-2xl rounded-tr-sm bg-[#3F5C8E] px-2.5 py-1.5 text-[9px] text-white shadow-xs">
        <svg viewBox="0 0 44 14" className="h-3 w-11 shrink-0" aria-hidden="true">
          <rect x="1" y="5" width="2.5" height="4" rx="1.2" fill="#DCE6F8" />
          <rect x="6" y="2" width="2.5" height="10" rx="1.2" fill="#FFFFFF" />
          <rect x="11" y="4" width="2.5" height="6" rx="1.2" fill="#DCE6F8" />
          <rect x="16" y="1" width="2.5" height="12" rx="1.2" fill="#FFFFFF" />
          <rect x="21" y="3" width="2.5" height="8" rx="1.2" fill="#DCE6F8" />
          <rect x="26" y="2" width="2.5" height="10" rx="1.2" fill="#FFFFFF" />
          <rect x="31" y="4" width="2.5" height="6" rx="1.2" fill="#DCE6F8" />
          <rect x="36" y="5" width="2.5" height="4" rx="1.2" fill="#FFFFFF" />
        </svg>
        <span className="whitespace-nowrap">温かいお茶を飲んだ時</span>
      </div>
      <div className="ml-6 inline-flex w-fit items-center gap-1 rounded-full border border-[#D7E0F0] bg-white/90 px-2 py-0.5 text-[8.5px] font-medium text-[#4D6692]">
        <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
        <span>感情まとめ：おだやか</span>
      </div>
    </div>
  );
}

function ChecklistMock() {
  return (
    <div className="mx-auto flex h-full w-full max-w-[238px] items-center">
      <div className="w-full rounded-xl border border-[#CBE0D6] bg-white p-2.5 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E3EFE9] pb-1">
          <span className="text-[9.5px] font-bold text-[#2F6F5E]">今日の記録とタスク</span>
          <span className="font-num text-[8.5px] font-bold text-[#6E998B]">2 / 3</span>
        </div>
        <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-[#DCECE5]" />
        <div className="mt-2 space-y-1.5 text-[9.5px] text-[#35564B]">
          <div className="flex items-center gap-1.5">
            <CheckSquare className="h-3 w-3 shrink-0 text-[#2F6F5E]" aria-hidden="true" />
            <span className="line-through opacity-70">朝のストレッチ</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckSquare className="h-3 w-3 shrink-0 text-[#2F6F5E]" aria-hidden="true" />
            <span className="line-through opacity-70">読書メモを3行書く</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="h-3 w-3 shrink-0 text-[#7EA99B]" aria-hidden="true" />
            <span>明日の予定を見直す</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MoodCalendarMock() {
  const dots = [
    '#E89B4C', '#70B08D', '#E89B4C', '#D9A73E', '#70B08D', '#C98A7A', '#E89B4C',
    '#70B08D', '#E89B4C', '#70B08D', '#98A8B8', '#E89B4C', '#70B08D', '#D9A73E',
  ];

  return (
    <div className="mx-auto flex h-full w-full max-w-[238px] items-center">
      <div className="w-full rounded-xl border border-[#EDE0B8] bg-white p-2.5 shadow-sm">
        <div className="flex items-center justify-between pb-1.5">
          <span className="font-num text-[9.5px] font-bold text-[#7A591B]">12月のきぶん</span>
          <div className="flex items-center gap-1">
            {[
              { color: '#6AA887', path: 'M6 9.5c.8 1 2.2 1 3 0' },
              { color: '#E8A54B', path: 'M6 9.8h3' },
              { color: '#C97B67', path: 'M6 10.5c.8-.9 2.2-.9 3 0' },
            ].map((face, idx) => (
              <svg key={idx} viewBox="0 0 15 15" className="h-4 w-4" aria-hidden="true">
                <circle cx="7.5" cy="7.5" r="6.5" fill={face.color} opacity="0.22" />
                <circle cx="7.5" cy="7.5" r="6" stroke={face.color} strokeWidth="1.2" fill="none" />
                <circle cx="5.4" cy="6.2" r="0.9" fill={face.color} />
                <circle cx="9.6" cy="6.2" r="0.9" fill={face.color} />
                <path d={face.path} stroke={face.color} strokeWidth="1.2" strokeLinecap="round" fill="none" />
              </svg>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5 rounded-lg bg-[#FDF9EC] p-2">
          {dots.map((color, idx) => (
            <span
              key={idx}
              className="mx-auto h-3 w-3 rounded-full"
              style={{ backgroundColor: color, opacity: idx === 13 ? 1 : 0.78 }}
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
      <div className="relative space-y-2 pl-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-[#E7C6B6]">
        <div className="relative rounded-xl border border-[#EED8CE] bg-white px-2.5 py-1.5 shadow-xs">
          <span className="absolute -left-[15px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-[#FBEFE9] bg-[#C85A32]" />
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-num font-bold text-[#AE4924]">08:20</span>
            <span className="rounded-full bg-[#FCEEE8] px-1.5 py-0.2 text-[8px] text-[#AE4924]">
              #朝メモ
            </span>
          </div>
          <p className="mt-0.5 text-[9.5px] text-[#453C34]">コーヒーの香りでスッキリ起床</p>
        </div>
        <div className="relative rounded-xl border border-[#EED8CE] bg-white px-2.5 py-1.5 shadow-xs">
          <span className="absolute -left-[15px] top-2.5 h-2.5 w-2.5 rounded-full border-2 border-[#FBEFE9] bg-[#2F6F5E]" />
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-num font-bold text-[#2F6F5E]">21:45</span>
            <span className="rounded-full bg-[#E8F3EE] px-1.5 py-0.2 text-[8px] text-[#2F6F5E]">
              #ふり返り
            </span>
          </div>
          <div className="mt-1 h-1.5 w-5/6 rounded-full bg-[#E9DDD5]" />
        </div>
      </div>
    </div>
  );
}

function StationeryMock({ hasVoice, hasPhoto }: { hasVoice: boolean; hasPhoto: boolean }) {
  return (
    <div className="mx-auto flex h-full w-full max-w-[238px] items-center">
      <div className="relative w-full rounded-xl border border-[#DFDDD0] bg-[#FFFDF8] p-2.5 shadow-sm">
        <div className="flex items-center justify-between border-b border-dashed border-[#DFDDD0] pb-1.5">
          <span className="font-num text-[9.5px] font-bold text-[#5C5A48]">2026.12.28 MON</span>
          <div className="flex items-center gap-1">
            {hasVoice && (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#E8F3EE] text-[#2F6F5E]">
                <Mic className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            )}
            {hasPhoto && (
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#FCEEE8] text-[#C85A32]">
                <ImageIcon className="h-2.5 w-2.5" aria-hidden="true" />
              </span>
            )}
          </div>
        </div>
        <div className="mt-2 flex gap-2.5">
          <div className="flex-1 space-y-2 py-0.5">
            <div className="h-1.5 w-full rounded-full bg-[#DCD8C8]" />
            <div className="h-1.5 w-11/12 rounded-full bg-[#E6E3D6]" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#E6E3D6]" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#EFECE3]" />
          </div>
          {hasPhoto && (
            <div className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-lg border border-[#E5E2D4] bg-[#F2EFE4]">
              <div className="h-2.5 w-2.5 rounded-full bg-[#D9A760]" />
              <div className="mt-1 h-4 w-10 rounded-sm bg-[#9DB3A2]" />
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
  const meta = VARIANT_META[variant];
  const hasVoice = app.inputStyles.includes('音声入力・文字起こし');
  const hasPhoto = app.inputStyles.includes('写真・動画');

  return (
    <div
      className={`relative overflow-hidden ${meta.bg} ${
        size === 'lg' ? 'h-52 rounded-2xl px-6 py-5 sm:h-60' : 'h-28 rounded-t-2xl px-3 py-2'
      }`}
      role="img"
      aria-label={`${app.name}の画面イメージ（${meta.label}）`}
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
        className={`absolute bottom-2 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-medium ${meta.accent} shadow-xs backdrop-blur-xs ${
          size === 'lg' ? 'left-3' : 'right-2.5'
        }`}
      >
        {meta.label}
      </span>

      {size === 'lg' && (
        <span className="absolute bottom-2 right-3 rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-medium text-[#6B6258] backdrop-blur-xs">
          ※タイプ別イメージ
        </span>
      )}

      {app.iconUrl && (
        <img
          src={app.iconUrl}
          alt={`${app.name} アイコン`}
          className="absolute left-3 top-3 h-8 w-8 rounded-lg border border-white/80 bg-white object-cover shadow-sm"
          loading="lazy"
        />
      )}
    </div>
  );
}

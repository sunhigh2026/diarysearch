import { SITE_CONFIG } from '../config/site';

interface AdSlotProps {
  slotId: string;
  className?: string;
}

/**
 * 将来の Google AdSense 導入用スロットコンポーネント。
 * v1.0 は VITE_ADSENSE_CLIENT 未設定時に何も描画せず、UIのノイズを増やしません。
 */
export function AdSlot({ slotId, className = '' }: AdSlotProps) {
  if (!SITE_CONFIG.adsenseClient) {
    return null;
  }

  return (
    <div
      className={`rounded-2xl border border-dashed border-[#D4C8B4] bg-[#F3EDE3]/60 px-4 py-3 text-center text-xs text-[#8A8075] ${className}`}
      data-ad-client={SITE_CONFIG.adsenseClient}
      data-ad-slot={slotId}
      aria-label="スポンサーリンク"
    >
      スポンサーリンク
    </div>
  );
}

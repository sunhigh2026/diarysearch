import { useEffect, useState } from 'react';
import { isSafeMediaUrl } from '../config/embed';

function getInitialMonogram(name: string): string {
  const cleaned = name.trim();
  if (!cleaned) return '日';
  const chars = Array.from(cleaned);
  const firstTwo = chars.slice(0, 2).join('');
  return /^[A-Za-z0-9]{2}$/.test(firstTwo) ? firstTwo.toUpperCase() : chars[0];
}

interface AppIconProps {
  name: string;
  iconUrl?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AppIconProps['size']>, string> = {
  xs: 'h-5 w-5 rounded-md text-[10px]',
  sm: 'h-8 w-8 rounded-lg text-xs',
  md: 'h-10 w-10 rounded-xl text-sm',
  lg: 'h-14 w-14 sm:h-16 sm:w-16 rounded-2xl text-lg',
};

export function AppIcon({ name, iconUrl, size = 'md', className = '' }: AppIconProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [iconUrl]);

  const hasValidIcon = isSafeMediaUrl(iconUrl) && !failed;
  const sizeClass = SIZE_CLASSES[size];

  if (hasValidIcon) {
    return (
      <img
        src={iconUrl}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className={`shrink-0 border border-zinc-200/80 bg-white object-cover ${sizeClass} ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center border border-zinc-200/80 bg-zinc-100 font-semibold tracking-tight text-zinc-700 ${sizeClass} ${className}`}
    >
      {getInitialMonogram(name)}
    </span>
  );
}

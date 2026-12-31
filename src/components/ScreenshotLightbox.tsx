import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { DiaryScreenshot } from '../types/diary';

interface ScreenshotLightboxProps {
  screenshots: DiaryScreenshot[];
  activeIndex: number | null;
  appName: string;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function ScreenshotLightbox({
  screenshots,
  activeIndex,
  appName,
  onClose,
  onChangeIndex,
}: ScreenshotLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null && screenshots[activeIndex] !== undefined;
  const total = screenshots.length;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    closeButtonRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && total > 1) {
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1) {
        onChangeIndex((activeIndex + 1) % total);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, activeIndex, total, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = screenshots[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + total) % total);
  const handleNext = () => onChangeIndex((activeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${appName} のスクリーンショット拡大表示`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="拡大表示を閉じる"
        className="absolute inset-0 cursor-default bg-[var(--ink)]/80 backdrop-blur-xs"
      />

      {/* Close button */}
      <button
        ref={closeButtonRef}
        type="button"
        id="lightbox-close"
        onClick={onClose}
        aria-label="閉じる"
        className="fixed right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Prev / Next buttons */}
      {total > 1 && (
        <>
          <button
            type="button"
            id="lightbox-prev"
            onClick={handlePrev}
            aria-label="前のスクリーンショット"
            className="fixed left-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            id="lightbox-next"
            onClick={handleNext}
            aria-label="次のスクリーンショット"
            className="fixed right-3 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </>
      )}

      {/* Modal image + caption */}
      <figure className="relative z-10 flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3 pointer-events-none">
        <div className="pointer-events-auto overflow-hidden rounded-[22px] border border-white/20 bg-[var(--card)] p-1.5 shadow-2xl">
          <img
            src={current.src}
            alt={current.caption || `${appName} のスクリーンショット ${activeIndex + 1}`}
            className="block max-h-[76vh] w-auto max-w-[84vw] rounded-[16px] object-contain bg-white"
          />
        </div>
        <figcaption className="pointer-events-auto flex max-w-xl flex-wrap items-center justify-center gap-2 rounded-full bg-black/50 px-4 py-1.5 text-center text-[13px] leading-snug text-white backdrop-blur-xs">
          {total > 1 && (
            <span className="font-num text-white/75">
              {activeIndex + 1} / {total}
            </span>
          )}
          {current.caption && <span>{current.caption}</span>}
        </figcaption>
      </figure>
    </div>
  );
}

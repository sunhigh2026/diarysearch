import { useState } from 'react';
import { ExternalLink, Smartphone } from 'lucide-react';
import { isSafeMediaUrl } from '../config/embed';
import { SITE_CONFIG } from '../config/site';

interface AppleStoreButtonProps {
  urlIos: string;
  appName: string;
  appleBadgeImgUrl?: string;
}

export function AppleStoreButton({
  urlIos,
  appName,
  appleBadgeImgUrl,
}: AppleStoreButtonProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const candidateBadge = appleBadgeImgUrl || SITE_CONFIG.appleBadgeDefaultUrl;
  const canShowBadge = isSafeMediaUrl(candidateBadge) && !imgFailed;

  if (canShowBadge) {
    return (
      <a
        href={urlIos}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C85A32]"
        aria-label={`${appName} を App Store で見る`}
      >
        <img
          src={candidateBadge}
          alt={`${appName} を App Store でダウンロード`}
          onError={() => setImgFailed(true)}
          className="h-11 w-auto rounded-lg"
        />
      </a>
    );
  }

  return (
    <a
      href={urlIos}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-xl bg-[#24201B] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#C85A32] sm:text-sm"
    >
      <Smartphone className="h-4 w-4" aria-hidden="true" />
      App Store
      <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
    </a>
  );
}

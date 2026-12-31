import { useMemo, useState } from 'react';
import { QrCode } from 'lucide-react';
import { encode } from 'uqr';
import { extractAppStoreId, isSafeMediaUrl } from '../config/embed';

interface AppStoreQrCardProps {
  urlIos?: string;
  appName: string;
  appStoreId?: string;
  qrImageUrl?: string;
}

function buildQrPath(matrix: boolean[][]): string {
  const parts: string[] = [];
  for (let y = 0; y < matrix.length; y++) {
    const row = matrix[y];
    for (let x = 0; x < row.length; x++) {
      if (row[x]) {
        parts.push(`M${x},${y}h1v1h-1z`);
      }
    }
  }
  return parts.join('');
}

export function AppStoreQrCard({
  urlIos,
  appName,
  appStoreId,
  qrImageUrl,
}: AppStoreQrCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const generatedQr = useMemo(() => {
    if (!urlIos) return null;
    try {
      const encoded = encode(urlIos, { ecc: 'M', border: 1 });
      return {
        size: encoded.size,
        path: buildQrPath(encoded.data),
      };
    } catch {
      return null;
    }
  }, [urlIos]);

  if (!urlIos) return null;

  const showOfficialQr = isSafeMediaUrl(qrImageUrl) && !imgFailed;
  const resolvedAppId = appStoreId || extractAppStoreId(urlIos);

  if (!showOfficialQr && !generatedQr) return null;

  return (
    <div className="mt-4 hidden items-center gap-3.5 rounded-2xl border border-[#EAE3D7] bg-[#FAF7F2] px-4 py-3 md:flex">
      <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-xl border border-[#E6DFD3] bg-white p-1.5">
        {showOfficialQr ? (
          <img
            src={qrImageUrl}
            alt={`${appName} のApp Store QRコード`}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain"
          />
        ) : (
          generatedQr && (
            <svg
              viewBox={`0 0 ${generatedQr.size} ${generatedQr.size}`}
              className="h-full w-full"
              role="img"
              aria-label={`${appName} のApp Store QRコード`}
              shapeRendering="crispEdges"
            >
              <rect width={generatedQr.size} height={generatedQr.size} fill="#FFFFFF" />
              <path d={generatedQr.path} fill="#24201B" />
            </svg>
          )
        )}
      </div>

      <div className="min-w-0">
        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#24201B]">
          <QrCode className="h-3.5 w-3.5 text-[#C85A32]" aria-hidden="true" />
          スマホでApp Storeを開く
        </p>
        <p className="mt-1 text-[11px] leading-relaxed text-[#6B6258]">
          スマホのカメラで読み取るとストアページが直接開きます。
        </p>
        {resolvedAppId && (
          <p className="font-num mt-0.5 text-[10px] text-[#8A8075]">
            App ID: {resolvedAppId}
          </p>
        )}
      </div>
    </div>
  );
}

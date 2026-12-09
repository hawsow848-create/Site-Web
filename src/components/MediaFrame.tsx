import { useState } from 'react';
import { Layers } from 'lucide-react';
import type { MediaAsset } from '../assets/mediaRegistry';

interface MediaFrameProps {
  readonly asset: MediaAsset;
  readonly className?: string;
  readonly imgClassName?: string;
  readonly showCaption?: boolean;
  readonly priority?: boolean;
}

export function MediaFrame({
  asset,
  className = '',
  imgClassName = 'h-full w-full object-cover',
  showCaption = false,
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  const aspectClass =
    asset.aspectRatio === '16/9' ? 'aspect-video' : 'aspect-[4/3]';

  return (
    <figure className={className}>
      <div
        className={`relative overflow-hidden rounded-lg border border-[#D9E2EC] bg-[#F2F5F8] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={asset.src}
            alt={asset.alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setHasError(true)}
            className={imgClassName}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#102A43] p-6 text-center text-white">
            <Layers className="h-8 w-8 text-[#D5A33A]" aria-hidden="true" />
            <p className="mt-3 max-w-xs text-sm font-medium text-slate-200">
              {asset.caption ?? asset.alt}
            </p>
          </div>
        )}
      </div>
      {showCaption && asset.caption && (
        <figcaption className="mt-2.5 text-xs text-[#486581]">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}

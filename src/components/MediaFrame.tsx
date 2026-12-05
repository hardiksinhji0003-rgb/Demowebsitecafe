import { memo, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  fit?: 'cover' | 'contain';
  rotatedCcw?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
}

function getOptimizedStem(src: string): string | null {
  if (!src.startsWith('/assets/aistudio/') && !src.startsWith('/src/assets/images/')) {
    return null;
  }
  const filename = src.split('/').pop();
  if (!filename) return null;
  const dotIdx = filename.lastIndexOf('.');
  if (dotIdx <= 0) return null;
  return `/assets/opt/${filename.slice(0, dotIdx)}`;
}

export const MediaFrame = memo(function MediaFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  fit = 'cover',
  rotatedCcw = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
  width = 1280,
  height = 854,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#16171D] via-[#101116] to-[#09090B] text-zinc-400 border border-white/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 text-[#FACC15]/70 mb-2" aria-hidden="true" />
        <span className="text-xs tracking-wide text-zinc-400 px-4 text-center max-w-xs">
          {alt}
        </span>
      </div>
    );
  }

  const optStem = getOptimizedStem(src);
  const imgClasses = rotatedCcw
    ? `absolute top-1/2 left-1/2 w-[75%] h-[134%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-90 object-cover ${imgClassName}`
    : `w-full h-full ${
        fit === 'contain' ? 'object-contain p-2' : 'object-cover'
      } ${imgClassName}`;

  const imgEl = (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      fetchPriority={eager ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={imgClasses}
    />
  );

  return (
    <div
      className={`relative overflow-hidden ${
        fit === 'contain' ? 'bg-[#09090B]' : 'bg-[#14151A]'
      } ${className}`}
    >
      {optStem ? (
        <picture className="contents">
          <source
            type="image/avif"
            srcSet={`${optStem}-640w.avif 640w, ${optStem}-1280w.avif 1280w`}
            sizes={sizes}
          />
          <source
            type="image/webp"
            srcSet={`${optStem}-640w.webp 640w, ${optStem}-1280w.webp 1280w`}
            sizes={sizes}
          />
          {imgEl}
        </picture>
      ) : (
        imgEl
      )}
    </div>
  );
});

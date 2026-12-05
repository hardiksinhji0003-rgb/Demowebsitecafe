import { memo } from 'react';

export type DividerVariant =
  | 'horizon-crest'
  | 'asymmetric-step'
  | 'turf-arc'
  | 'prism-horizon'
  | 'lounge-ribbon'
  | 'calibrated-grid'
  | 'diagonal-chamfer'
  | 'monolith-rule';

interface SectionDividerProps {
  variant: DividerVariant;
  fromColor?: string;
  toColor?: string;
}

export const SectionDivider = memo(function SectionDivider({
  variant,
  fromColor = '#09090B',
  toColor = '#09090B',
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-full overflow-hidden pointer-events-none select-none"
      style={{
        background:
          fromColor === toColor
            ? fromColor
            : `linear-gradient(to bottom, ${fromColor} 0%, ${toColor} 100%)`,
      }}
    >
      {variant === 'horizon-crest' && (
        <div className="relative h-10 sm:h-12 lg:h-16 w-full flex items-center justify-center">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <defs>
              <linearGradient id="div-gold-fade-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="28%" stopColor="#D4AF37" stopOpacity="0.35" />
                <stop offset="50%" stopColor="#FACC15" stopOpacity="0.72" />
                <stop offset="72%" stopColor="#D4AF37" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="div-white-fade-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 44 Q720 12 1440 44"
              fill="none"
              stroke="url(#div-white-fade-1)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 32 Q720 2 1440 32"
              fill="none"
              stroke="url(#div-gold-fade-1)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="relative z-10 -translate-y-2 sm:-translate-y-2.5 flex items-center gap-3">
            <span className="w-8 sm:w-14 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/60" />
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="shrink-0">
              <polygon
                points="9,1.5 14.3,3.7 16.5,9 14.3,14.3 9,16.5 3.7,14.3 1.5,9 3.7,3.7"
                stroke="#D4AF37"
                strokeWidth="1"
                fill="#09090B"
              />
              <circle cx="9" cy="9" r="2" fill="#FACC15" fillOpacity="0.85" />
            </svg>
            <span className="w-8 sm:w-14 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/60" />
          </div>
        </div>
      )}

      {variant === 'asymmetric-step' && (
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-10 sm:h-12 flex items-center">
          <div className="w-full flex items-center">
            <div className="w-12 sm:w-28 lg:w-44 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-[#D4AF37]/80 shrink-0" />
            <svg
              width="28"
              height="16"
              viewBox="0 0 28 16"
              fill="none"
              className="shrink-0 -mx-px"
            >
              <path
                d="M0 8 L10 8 L18 2 L28 2"
                stroke="#D4AF37"
                strokeOpacity="0.75"
                strokeWidth="1"
              />
              <circle cx="10" cy="8" r="1.5" fill="#FACC15" />
            </svg>
            <div className="flex-1 h-px -translate-y-[6px] bg-gradient-to-r from-[#D4AF37]/60 via-white/15 to-transparent" />
            <div className="hidden sm:flex items-center gap-2 ml-4 -translate-y-[6px] shrink-0">
              <span className="w-1 h-2 bg-white/15" />
              <span className="w-1 h-1 bg-[#D4AF37]/60" />
              <span className="w-8 h-px bg-white/12" />
            </div>
          </div>
        </div>
      )}

      {variant === 'turf-arc' && (
        <div className="relative h-12 sm:h-14 lg:h-16 w-full">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <defs>
              <linearGradient id="div-gold-arc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="35%" stopColor="#D4AF37" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#FACC15" stopOpacity="0.75" />
                <stop offset="65%" stopColor="#D4AF37" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`M0 24 Q720 60 1440 24 L1440 64 L0 64 Z`} fill={toColor} />
            <path
              d="M0 18 Q720 52 1440 18"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 24 Q720 60 1440 24"
              fill="none"
              stroke="url(#div-gold-arc)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      )}

      {variant === 'prism-horizon' && (
        <div className="relative h-10 sm:h-12 lg:h-14 w-full flex items-center justify-center">
          <svg
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <path d="M0 24 L660 24 L720 12 L780 24 L1440 24 L1440 48 L0 48 Z" fill={toColor} />
            <path
              d="M0 24 L660 24 L720 12 L780 24 L1440 24"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="relative z-10 max-w-md w-full px-6 flex items-center justify-center gap-3 -translate-y-1">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#D4AF37]/65" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80" />
            <span className="w-2 h-2 rotate-45 bg-[#FACC15]/90" />
            <span className="w-1.5 h-1.5 rotate-45 border border-[#D4AF37]/80" />
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#D4AF37]/65" />
          </div>
        </div>
      )}

      {variant === 'lounge-ribbon' && (
        <div className="relative h-12 sm:h-14 lg:h-16 w-full">
          <svg
            viewBox="0 0 1440 64"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <defs>
              <linearGradient id="div-ribbon-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="22%" stopColor="#D4AF37" stopOpacity="0.55" />
                <stop offset="50%" stopColor="#FACC15" stopOpacity="0.5" />
                <stop offset="78%" stopColor="#D4AF37" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 38 C360 12, 1080 54, 1440 24 L1440 64 L0 64 Z"
              fill={toColor}
            />
            <path
              d="M0 32 C360 6, 1080 48, 1440 18"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M0 38 C360 12, 1080 54, 1440 24"
              fill="none"
              stroke="url(#div-ribbon-gold)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      )}

      {variant === 'calibrated-grid' && (
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-10 sm:h-12 flex items-center justify-center">
          <div className="w-full flex items-center gap-3 sm:gap-5">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent via-white/15 to-white/25" />
            <div className="flex items-center gap-2 shrink-0">
              <span className="w-px h-2 bg-white/25" />
              <span className="w-6 sm:w-10 h-px bg-[#D4AF37]/60" />
              <span className="w-px h-3.5 bg-[#FACC15]/80" />
              <span className="w-10 sm:w-16 h-px bg-[#FACC15]/70" />
              <span className="w-px h-3.5 bg-[#FACC15]/80" />
              <span className="w-6 sm:w-10 h-px bg-[#D4AF37]/60" />
              <span className="w-px h-2 bg-white/25" />
            </div>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent via-white/15 to-white/25" />
          </div>
        </div>
      )}

      {variant === 'diagonal-chamfer' && (
        <div className="relative h-10 sm:h-12 lg:h-14 w-full">
          <svg
            viewBox="0 0 1440 56"
            preserveAspectRatio="none"
            className="w-full h-full block"
          >
            <defs>
              <linearGradient id="div-chamfer-gold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
                <stop offset="30%" stopColor="#D4AF37" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#FACC15" stopOpacity="0.7" />
                <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
              </linearGradient>
            </defs>
            <polygon points="0,38 1440,14 1440,56 0,56" fill={toColor} />
            <line
              x1="0"
              y1="38"
              x2="1440"
              y2="14"
              stroke="url(#div-chamfer-gold)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="44"
              x2="1440"
              y2="20"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      )}

      {variant === 'monolith-rule' && (
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-9 sm:h-11 flex items-center justify-center">
          <div className="w-full flex items-center">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-white/15" />
            <div className="flex items-center gap-2.5 px-3 shrink-0">
              <span className="w-1 h-1 rotate-45 bg-[#D4AF37]/70" />
              <span className="w-20 sm:w-36 h-px bg-gradient-to-r from-[#D4AF37]/40 via-[#FACC15]/80 to-[#D4AF37]/40" />
              <span className="w-1 h-1 rotate-45 bg-[#D4AF37]/70" />
            </div>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-white/15" />
          </div>
        </div>
      )}
    </div>
  );
});

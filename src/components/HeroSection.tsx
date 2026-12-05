import { memo, useRef } from 'react';
import { m, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { MediaFrame } from './MediaFrame';
import { useLanguage } from '../i18n/LanguageContext';

export const HeroSection = memo(function HeroSection() {
  const { lang, t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Single compositor-only Y translation (avoids costly texture re-scaling on mobile)
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[92svh] lg:min-h-screen flex items-end lg:items-center pt-24 pb-12 sm:pb-16 lg:py-28 overflow-hidden bg-[#09090B]"
    >
      {/* Parallax 3D depth backdrop */}
      <m.div
        style={{ y: bgY }}
        className="absolute inset-0 scale-105 will-change-transform pointer-events-none"
      >
        <div className="w-full h-full animate-float-hero">
          <MediaFrame
            src={VENUE_IMAGES.realCricketNightAerial}
            alt="Real elevated night photograph of Shivaya 360-degree circular artificial turf box cricket arena under floodlights"
            className="w-full h-full"
            sizes="100vw"
            width={1360}
            height={766}
            eager
          />
        </div>
        {/* Measured scrim for WCAG AA contrast across mobile & desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/65 to-[#09090B]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/92 via-[#09090B]/55 to-transparent" />
      </m.div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          {/* Clean unboxed destination metadata */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-medium text-zinc-300 mb-5"
          >
            <a
              href={VENUE_INFO.googleProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${VENUE_INFO.brandName} · ${t.hero.googleProfile}`}
              className="group inline-flex items-center gap-1.5 font-brand text-xs sm:text-sm md:text-base font-bold tracking-[0.1em] text-[#FACC15] hover:text-[#FAFAFA] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>{VENUE_INFO.brandName}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37] group-hover:text-[#FACC15] shrink-0" aria-hidden="true" />
            </a>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span>{t.hero.locationTag}</span>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span>{t.hero.hoursTag}</span>
          </m.div>

          {/* Editorial Sports & Hospitality Display Headline */}
          <m.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className={`font-display font-extrabold tracking-tight text-[#FAFAFA] text-balance break-words ${
              lang === 'en' ? 'leading-[0.95]' : 'leading-[1.16]'
            }`}
            style={{
              fontSize:
                lang === 'en'
                  ? 'clamp(2.6rem, 7.5vw, 6.25rem)'
                  : 'clamp(2.1rem, 6.2vw, 5.25rem)',
            }}
          >
            {t.hero.headlineLine1}{' '}
            <span className="text-[#FACC15]">{t.hero.headlineHighlight}</span>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-base sm:text-xl text-zinc-200 max-w-xl leading-relaxed"
          >
            {t.hero.subheading}
          </m.p>

          {/* Dual CTA Actions */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <a
              href="#cricket-booking"
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wider uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors duration-150 sm:whitespace-nowrap text-center min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>{t.hero.ctaCricket}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm font-bold tracking-wider uppercase border border-white/25 bg-[#14151A]/85 text-[#FAFAFA] rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors duration-150 sm:whitespace-nowrap text-center min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>{t.hero.ctaMenu}</span>
            </a>
          </m.div>

          {/* Verified Destination Strip below Hero CTA */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl"
          >
            <div>
              <div className="text-xs text-zinc-400">{t.hero.statRating}</div>
              <a
                href={VENUE_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-mono-tabular text-lg font-semibold text-[#FAFAFA] hover:text-[#FACC15] transition-colors"
              >
                <span>
                  {VENUE_INFO.googleRating} / {VENUE_INFO.googleRatingMax}
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              </a>
            </div>
            <div>
              <div className="text-xs text-zinc-400">{t.hero.statReviews}</div>
              <a
                href={VENUE_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm sm:text-base font-semibold text-[#FAFAFA] hover:text-[#FACC15] transition-colors"
              >
                <span className="font-mono-tabular text-lg">{VENUE_INFO.googleReviewCount}</span>
                <span className="text-zinc-500" aria-hidden="true">·</span>
                <span className="text-xs font-medium text-[#D4AF37] underline-offset-4 hover:underline">
                  {t.hero.googleProfile}
                </span>
              </a>
            </div>
            <div>
              <div className="text-xs text-zinc-400">{t.hero.statAvailability}</div>
              <div className="mt-1 text-sm sm:text-base font-semibold text-[#FACC15]">
                {t.hero.hoursTag}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">{t.hero.statLocation}</div>
              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#FACC15] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>{t.hero.sargasan}</span>
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
});

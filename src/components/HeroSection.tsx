import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { MediaFrame } from './MediaFrame';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[94vh] lg:min-h-screen flex items-end lg:items-center pt-24 pb-16 lg:py-28 overflow-hidden bg-[#09090B]"
    >
      {/* Parallax 3D depth backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform pointer-events-none"
      >
        <MediaFrame
          src={VENUE_IMAGES.heroDestination}
          alt="Illustrative dusk architectural view of a floodlit 360-degree box cricket turf arena alongside an outdoor cafe terrace"
          className="w-full h-full"
          eager
        />
        {/* Measured scrim for WCAG AA contrast across mobile & desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/65 to-[#09090B]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/92 via-[#09090B]/55 to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-3xl">
          {/* Clean unboxed destination metadata */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-zinc-300 mb-5"
          >
            <span className="text-[#FACC15] font-semibold">{VENUE_INFO.brandName}</span>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span>Sargasan, Gandhinagar</span>
            <span aria-hidden="true" className="text-zinc-500">·</span>
            <span>{VENUE_INFO.hours}</span>
          </motion.div>

          {/* Editorial Sports & Hospitality Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-extrabold tracking-tight text-[#FAFAFA] leading-[0.95] text-balance"
            style={{ fontSize: 'clamp(3.25rem, 7.5vw, 6.25rem)' }}
          >
            PLAY. EAT.{' '}
            <span className="text-[#FACC15]">REPEAT.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-xl text-zinc-200 max-w-xl leading-relaxed"
          >
            Experience 360° Box Cricket &amp; Great Food at Shivaya.
          </motion.p>

          {/* Dual CTA Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <a
              href="#cricket-booking"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wider uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-all duration-150 whitespace-nowrap min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>BOOK BOX CRICKET</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm font-bold tracking-wider uppercase border border-white/25 bg-[#14151A]/75 backdrop-blur-sm text-[#FAFAFA] rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-all duration-150 whitespace-nowrap min-h-[48px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>EXPLORE CAFE MENU</span>
            </a>
          </motion.div>

          {/* Verified Destination Strip below Hero CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl"
          >
            <div>
              <div className="text-xs text-zinc-400">Google Rating</div>
              <div className="mt-1 font-mono-tabular text-lg font-semibold text-[#FAFAFA]">
                {VENUE_INFO.googleRating} / {VENUE_INFO.googleRatingMax}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Google Reviews</div>
              <div className="mt-1 font-mono-tabular text-lg font-semibold text-[#FAFAFA]">
                {VENUE_INFO.googleReviewCount}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Availability</div>
              <div className="mt-1 text-sm sm:text-base font-semibold text-[#FACC15]">
                {VENUE_INFO.hours}
              </div>
            </div>
            <div>
              <div className="text-xs text-zinc-400">Location</div>
              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#FACC15] transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>Sargasan</span>
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

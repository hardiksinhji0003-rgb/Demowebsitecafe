import { memo, useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { m } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { VENUE_IMAGES } from '../data/venueData';
import { MediaFrame } from './MediaFrame';
import { useLanguage } from '../i18n/LanguageContext';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

function InteractiveDepthCard({ children, className = '' }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }
    rectRef.current = e.currentTarget.getBoundingClientRect();
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = rectRef.current;
    const node = cardRef.current;
    if (!rect || !node) return;

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      node.style.transform = `rotateX(${(-y * 3.5).toFixed(2)}deg) rotateY(${(x * 3.5).toFixed(2)}deg)`;
    });
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    if (cardRef.current) {
      cardRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div className="perspective-1000 h-full">
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`transition-transform duration-200 ease-out will-change-transform h-full ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export const DualExperienceSection = memo(function DualExperienceSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 sm:py-20 lg:py-28 bg-[#09090B] overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12 lg:mb-16"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              {t.dual.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAFAFA] text-balance">
              {t.dual.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            {t.dual.description}
          </p>
        </m.div>

        {/* Equal-weight 50/50 Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* SECTION A: 360° BOX CRICKET */}
          <m.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <div className="h-full rounded-xl overflow-hidden border border-white/10 bg-[#14151A] card-luxury-lift">
              <InteractiveDepthCard className="group relative flex flex-col justify-between h-full">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <div className="w-full h-full animate-float-card">
                    <MediaFrame
                      src={VENUE_IMAGES.realCricketNightMatch}
                      alt="Real night match gameplay on artificial turf under floodlights at Shivaya 360 Box Cricket"
                      className="w-full h-full"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14151A] via-[#14151A]/30 to-transparent" />
                </div>

              <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium tracking-wide text-[#FACC15]">
                    {t.dual.cricketKicker}
                  </div>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                    {t.dual.cricketTitle}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {t.dual.cricketDesc}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-x-3 gap-y-2 text-xs text-zinc-400">
                    {t.dual.cricketTags.map((tag, i) => (
                      <span key={tag} className="inline-flex items-center gap-3">
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#box-cricket"
                    className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 text-xs font-bold tracking-wider uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors sm:whitespace-nowrap text-center w-full sm:w-auto max-w-full min-h-[44px]"
                  >
                    <span>{t.dual.cricketCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
              </InteractiveDepthCard>
            </div>
          </m.article>

          {/* SECTION B: SHIVAYA CAFE */}
          <m.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <div className="h-full rounded-xl overflow-hidden border border-white/10 bg-[#14151A] card-luxury-lift">
              <InteractiveDepthCard className="group relative flex flex-col justify-between h-full">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <div
                    className="w-full h-full animate-float-card-alt"
                    style={{ animationDelay: '-1.8s' }}
                  >
                    <MediaFrame
                      src={VENUE_IMAGES.foodArtisanPizza}
                      alt="Stone-baked cheese pizza served on dark slate at Shivaya Cafe"
                      className="w-full h-full"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14151A] via-[#14151A]/30 to-transparent" />
                </div>

              <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium tracking-wide text-[#D4AF37]">
                    {t.dual.cafeKicker}
                  </div>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                    {t.dual.cafeTitle}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {t.dual.cafeDesc}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-x-3 gap-y-2 text-xs text-zinc-400">
                    {t.dual.cafeTags.map((tag, i) => (
                      <span key={tag} className="inline-flex items-center gap-3">
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#menu"
                    className="inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 text-xs font-bold tracking-wider uppercase border border-[#FACC15]/70 text-[#FACC15] rounded-md hover:bg-[#FACC15] hover:text-[#09090B] transition-colors sm:whitespace-nowrap text-center w-full sm:w-auto max-w-full min-h-[44px]"
                  >
                    <span>{t.dual.cafeCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
                </div>
              </InteractiveDepthCard>
            </div>
          </m.article>
        </div>
      </div>
    </section>
  );
});

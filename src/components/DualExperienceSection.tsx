import { useState, type MouseEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { VENUE_IMAGES } from '../data/venueData';
import { MediaFrame } from './MediaFrame';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

function InteractiveDepthCard({ children, className = '' }: TiltCardProps) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTransform(`rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`);
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div className="perspective-1000 h-full">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform }}
        className={`transition-transform duration-200 ease-out will-change-transform h-full ${className}`}
      >
        {children}
      </div>
    </div>
  );
}

export function DualExperienceSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#09090B] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-16"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
              Two Experiences · One Destination
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAFAFA] text-balance">
              Built equally for high-energy cricket and unhurried dining.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            Whether your squad arrives for a midnight box cricket battle or stops by for
            freshly prepared cafe classics, both experiences anchor Shivaya side by side.
          </p>
        </motion.div>

        {/* Equal-weight 50/50 Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* SECTION A: 360° BOX CRICKET */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <InteractiveDepthCard className="group relative flex flex-col justify-between rounded-xl overflow-hidden border border-white/10 bg-[#14151A]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <MediaFrame
                  src={VENUE_IMAGES.cricketAction}
                  alt="Illustrative evening match gameplay inside a 360-degree artificial turf box cricket ground"
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14151A] via-[#14151A]/30 to-transparent" />
              </div>

              <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium tracking-wide text-[#FACC15]">
                    01. 360° Box Cricket
                  </div>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                    Step Into The Game.
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    Designed for fast-paced team matches, friendly rivalries, and group
                    cricket sessions under bright floodlights on artificial turf.
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-x-3 gap-y-2 text-xs text-zinc-400">
                    <span>Cricket Ground</span>
                    <span aria-hidden="true">·</span>
                    <span>Artificial Turf</span>
                    <span aria-hidden="true">·</span>
                    <span>Team Matches</span>
                    <span aria-hidden="true">·</span>
                    <span>Friends &amp; Group Activities</span>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#box-cricket"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-bold tracking-wider uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <span>Explore Box Cricket</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </InteractiveDepthCard>
          </motion.article>

          {/* SECTION B: SHIVAYA CAFE */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="h-full"
          >
            <InteractiveDepthCard className="group relative flex flex-col justify-between rounded-xl overflow-hidden border border-white/10 bg-[#14151A]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <MediaFrame
                  src={VENUE_IMAGES.foodPizzaBurger}
                  alt="Illustrative cafe spread of freshly baked pizza, stacked burger, and golden fries"
                  className="w-full h-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14151A] via-[#14151A]/30 to-transparent" />
              </div>

              <div className="flex-1 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-medium tracking-wide text-[#D4AF37]">
                    02. Shivaya Cafe
                  </div>
                  <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                    Good Food. Great Moments.
                  </h3>
                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    Refuel after an intense innings or gather for round-the-clock dining
                    with dine-in, takeaway, and delivery options across our cafe menu.
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-x-3 gap-y-2 text-xs text-zinc-400">
                    <span>Pizza &amp; Burgers</span>
                    <span aria-hidden="true">·</span>
                    <span>Sandwiches &amp; Pasta</span>
                    <span aria-hidden="true">·</span>
                    <span>Maggi &amp; Desi</span>
                    <span aria-hidden="true">·</span>
                    <span>Tea &amp; Snacks</span>
                  </div>
                </div>

                <div className="mt-8">
                  <a
                    href="#menu"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-bold tracking-wider uppercase border border-[#FACC15]/70 text-[#FACC15] rounded-md hover:bg-[#FACC15] hover:text-[#09090B] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <span>Explore Our Menu</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </InteractiveDepthCard>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

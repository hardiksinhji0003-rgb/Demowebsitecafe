import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, VENUE_IMAGES, type GalleryItem } from '../data/venueData';
import { MediaFrame } from './MediaFrame';

type GalleryFilter = 'all' | 'cricket' | 'cafe';

export function GalleriesSection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filteredItems.length]);

  const activeItem: GalleryItem | null =
    activeIndex !== null && filteredItems[activeIndex]
      ? filteredItems[activeIndex]
      : null;

  return (
    <section
      id="cafe"
      className="py-20 lg:py-28 bg-[#0D0E12] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Cafe Dining Atmosphere Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-xl overflow-hidden border border-white/10 bg-[#14151A]"
          >
            <div className="aspect-[16/10] lg:h-full">
              <MediaFrame
                src={VENUE_IMAGES.cafeAmbience}
                alt="Illustrative warm charcoal cafe lounge dining atmosphere at night"
                className="w-full h-full"
                imgClassName="transition-transform duration-500 hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-xl border border-white/10 bg-[#14151A] p-7 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                Shivaya Cafe Experience
              </p>
              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#FAFAFA] text-balance">
                Crafted Food. Open Around The Clock.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                From steaming tea and Maggi between overs to full pizza, pasta, sandwich,
                and burger spreads with friends, Shivaya Cafe serves dine-in, takeaway, and
                delivery 24 hours a day.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-zinc-500 block">Dine-in</span>
                <span className="mt-1 font-semibold text-[#FAFAFA] block">24 Hours</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Takeaway</span>
                <span className="mt-1 font-semibold text-[#FAFAFA] block">Available</span>
              </div>
              <div>
                <span className="text-zinc-500 block">Delivery</span>
                <span className="mt-1 font-semibold text-[#FAFAFA] block">Available</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Dual Food & Box Cricket Visual Gallery */}
        <div id="gallery" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
                Food &amp; Box Cricket Gallery
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                Atmosphere Across Turf &amp; Table
              </h3>
              <p className="mt-2 text-xs text-zinc-400">
                Illustrative concept visuals representing 360° box cricket gameplay and cafe
                food service.
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Gallery category filter"
              className="inline-flex items-center p-1 rounded-lg bg-[#14151A] border border-white/10 self-start md:self-auto"
            >
              {(
                [
                  { id: 'all', label: 'All Visuals' },
                  { id: 'cricket', label: '360° Box Cricket' },
                  { id: 'cafe', label: 'Food & Dining' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setFilter(tab.id);
                      setActiveIndex(null);
                    }}
                    className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap min-h-[38px] cursor-pointer ${
                      active
                        ? 'bg-[#FACC15] text-[#09090B]'
                        : 'text-zinc-300 hover:text-[#FAFAFA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative text-left rounded-xl overflow-hidden border border-white/10 bg-[#14151A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] cursor-pointer ${
                  item.aspect === 'wide' ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={
                    item.aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3] lg:aspect-[4/3]'
                  }
                >
                  <MediaFrame
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full"
                    imgClassName="transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/25 to-transparent" />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-md bg-[#09090B]/70 border border-white/15 flex items-center justify-center text-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <div className="text-xs text-[#FACC15] font-medium">{item.subtitle}</div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#FAFAFA]">
                    {item.title}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/92 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close image preview"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveIndex(
                (activeIndex - 1 + filteredItems.length) % filteredItems.length
              )
            }
            aria-label="Previous image"
            className="hidden sm:flex absolute left-6 w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-5xl w-full">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#09090B]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                referrerPolicy="no-referrer"
                className="w-full max-h-[75vh] object-contain"
              />
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
              <div>
                <div className="font-display text-2xl font-bold text-[#FAFAFA]">
                  {activeItem.title}
                </div>
                <div className="text-xs text-zinc-400">{activeItem.subtitle}</div>
              </div>
              <div className="font-mono-tabular text-xs text-zinc-400">
                {activeIndex + 1} / {filteredItems.length} · Illustrative concept image
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
            aria-label="Next image"
            className="hidden sm:flex absolute right-6 w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}

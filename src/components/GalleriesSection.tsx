import { memo, useEffect, useMemo, useState } from 'react';
import { m } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, VENUE_IMAGES, type GalleryItem } from '../data/venueData';
import { MediaFrame } from './MediaFrame';
import { useLanguage } from '../i18n/LanguageContext';

type GalleryFilter = 'all' | 'cricket' | 'cafe' | 'food';

export const GalleriesSection = memo(function GalleriesSection() {
  const { t } = useLanguage();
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

  const activeItemText = activeItem
    ? t.cafeAndGallery.items[activeItem.id] ?? {
        title: activeItem.title,
        subtitle: activeItem.subtitle,
      }
    : null;

  return (
    <section
      id="cafe"
      className="py-16 sm:py-20 lg:py-28 bg-[#0D0E12] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Cafe Dining Atmosphere Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="sm:col-span-2 rounded-xl overflow-hidden border border-white/10 bg-[#14151A] aspect-[16/9] card-luxury-lift">
              <MediaFrame
                src={VENUE_IMAGES.realCafeTerraceTwo}
                alt="Real evening view of Shivaya Cafe rooftop terrace seating with warm pendant lamps and woven yellow chairs"
                className="w-full h-full"
                sizes="(max-width: 1024px) 100vw, 58vw"
                imgClassName="transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#14151A] aspect-[4/3] card-luxury-lift">
              <div
                className="w-full h-full animate-float-card"
                style={{ animationDelay: '-0.5s' }}
              >
                <MediaFrame
                  src={VENUE_IMAGES.realCafeTerraceOne}
                  alt="Real open-air terrace cafe lounge with wooden tables and golden lighting"
                  className="w-full h-full"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                  imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#14151A] aspect-[4/3] card-luxury-lift">
              <div
                className="w-full h-full animate-float-card-alt"
                style={{ animationDelay: '-2.1s' }}
              >
                <MediaFrame
                  src={VENUE_IMAGES.realCafeEspressoCup}
                  alt="Freshly brewed coffee cup held in front of the cafe espresso counter"
                  className="w-full h-full"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 29vw"
                  imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-xl border border-white/10 bg-[#14151A] p-7 sm:p-10 flex flex-col justify-between card-luxury-lift">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#D4AF37]">
                {t.cafeAndGallery.cafeKicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#FAFAFA] text-balance">
                {t.cafeAndGallery.cafeHeading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t.cafeAndGallery.cafeDesc}
              </p>

              <div className="mt-6 rounded-lg overflow-hidden border border-white/10 aspect-[16/9]">
                <div
                  className="w-full h-full animate-float-card"
                  style={{ animationDelay: '-1.5s' }}
                >
                  <MediaFrame
                    src={VENUE_IMAGES.foodBurgerFries}
                    alt="Gourmet double crispy burger and seasoned fries served on dark slate"
                    className="w-full h-full"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    imgClassName="transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 min-[360px]:grid-cols-3 gap-3 sm:gap-4 text-xs">
              <div>
                <span className="text-zinc-500 block">{t.cafeAndGallery.dineIn}</span>
                <span className="mt-1 font-semibold text-[#FAFAFA] block">
                  {t.cafeAndGallery.hours24}
                </span>
              </div>
              <div>
                <span className="text-zinc-500 block">{t.cafeAndGallery.takeaway}</span>
                <span className="mt-1 font-semibold text-[#FAFAFA] block">
                  {t.cafeAndGallery.available}
                </span>
              </div>
              <div>
                <span className="text-zinc-500 block">{t.cafeAndGallery.delivery}</span>
                <span className="mt-1 font-semibold text-[#FAFAFA] block">
                  {t.cafeAndGallery.available}
                </span>
              </div>
            </div>
            </div>
          </m.div>
        </div>

        {/* Dual Venue, Cafe & Food Photography Gallery */}
        <div id="gallery" className="scroll-mt-24">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
                {t.cafeAndGallery.galleryKicker}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAFAFA]">
                {t.cafeAndGallery.galleryHeading}
              </h3>
              <p className="mt-2 text-xs text-zinc-400">
                {t.cafeAndGallery.gallerySub}
              </p>
            </div>

            {/* Segmented Filter Control */}
            <div
              role="tablist"
              aria-label={t.cafeAndGallery.galleryKicker}
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#14151A] border border-white/10 self-start lg:self-auto"
            >
              {(
                [
                  { id: 'all', label: `${t.cafeAndGallery.tabAll} (${GALLERY_ITEMS.length})` },
                  { id: 'cricket', label: t.cafeAndGallery.tabCricket },
                  { id: 'cafe', label: t.cafeAndGallery.tabCafe },
                  { id: 'food', label: t.cafeAndGallery.tabFood },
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
          </m.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => {
              const itemText = t.cafeAndGallery.items[item.id] ?? {
                title: item.title,
                subtitle: item.subtitle,
              };

              return (
                <m.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.65,
                    delay: Math.min((idx % 3) * 0.07, 0.14),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] cursor-pointer ${
                    item.aspect === 'wide' ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative h-full rounded-xl overflow-hidden border border-white/10 bg-[#14151A] card-luxury-lift">
                    <div
                      className={
                        item.aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }
                    >
                      <MediaFrame
                        src={item.image}
                        alt={item.alt}
                        fit={item.fit ?? 'cover'}
                        rotatedCcw={item.rotatedCcw}
                        sizes={
                          item.aspect === 'wide'
                            ? '(max-width: 768px) 100vw, 66vw'
                            : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
                        }
                        className="w-full h-full"
                        imgClassName={
                          item.rotatedCcw
                            ? ''
                            : 'transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                        }
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/20 to-transparent pointer-events-none" />
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-9 h-9 rounded-md bg-[#09090B]/75 border border-white/15 flex items-center justify-center text-zinc-200 opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                      <div className="text-xs text-[#FACC15] font-medium">
                        {itemText.subtitle}
                      </div>
                      <div className="mt-1 font-display text-2xl font-bold text-[#FAFAFA]">
                        {itemText.title}
                      </div>
                    </div>
                  </div>
                </m.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeItem && activeItemText && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8 bg-black/92 backdrop-blur-md overscroll-contain"
          role="dialog"
          aria-modal="true"
          aria-label={activeItemText.title}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t.cafeAndGallery.closePreviewAria}
            className="absolute top-3 right-3 sm:top-6 sm:right-6 w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] flex items-center justify-center cursor-pointer z-10"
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
            aria-label={t.cafeAndGallery.prevImageAria}
            className="hidden sm:flex absolute left-6 w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] items-center justify-center cursor-pointer z-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="max-w-5xl w-full pt-12 sm:pt-0">
            <div className="rounded-xl overflow-hidden border border-white/15 bg-[#09090B] flex items-center justify-center h-[58dvh] sm:h-auto sm:max-h-[75dvh]">
              <picture className="contents">
                <source
                  type="image/avif"
                  srcSet={`/assets/opt/${activeItem.image.split('/').pop()?.replace(/\.[^.]+$/, '')}-1280w.avif`}
                />
                <source
                  type="image/webp"
                  srcSet={`/assets/opt/${activeItem.image.split('/').pop()?.replace(/\.[^.]+$/, '')}-1280w.webp`}
                />
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  className={
                    activeItem.rotatedCcw
                      ? '-rotate-90 max-h-[82vw] sm:max-h-[48vw] lg:max-h-[60vh] w-auto object-contain'
                      : 'max-h-[58dvh] sm:max-h-[75dvh] w-full object-contain'
                  }
                />
              </picture>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
              <div className="min-w-0">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#FAFAFA]">
                  {activeItemText.title}
                </div>
                <div className="text-xs text-zinc-400">{activeItemText.subtitle}</div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <div className="font-mono-tabular text-xs text-zinc-400">
                  {activeIndex + 1} / {filteredItems.length}
                </div>
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label={t.cafeAndGallery.prevImageAria}
                    className="w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                    aria-label={t.cafeAndGallery.nextImageAria}
                    className="w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
            aria-label={t.cafeAndGallery.nextImageAria}
            className="hidden sm:flex absolute right-6 w-11 h-11 rounded-md border border-white/20 bg-[#14151A] text-[#FAFAFA] hover:border-[#FACC15] items-center justify-center cursor-pointer z-10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
});

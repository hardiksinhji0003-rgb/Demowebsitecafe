import { memo } from 'react';
import { m } from 'motion/react';
import { ArrowUpRight, Clock, MapPin, Star, Utensils } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { MediaFrame } from './MediaFrame';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutSection = memo(function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-28 bg-[#09090B] overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-stretch">
          {/* Left Split: Dual Photography Grid */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch"
          >
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#14151A] aspect-[4/3] lg:aspect-auto lg:min-h-[340px] card-luxury-lift">
              <div
                className="w-full h-full animate-float-card"
                style={{ animationDelay: '-0.7s' }}
              >
                <MediaFrame
                  src={VENUE_IMAGES.realDualTurfAndCafe}
                  alt="Real daytime photograph showing the cricket pitch and yellow stumps alongside the cafe lounge"
                  className="w-full h-full"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#14151A] aspect-[4/3] lg:aspect-auto lg:min-h-[340px] card-luxury-lift">
              <div
                className="w-full h-full animate-float-card-alt"
                style={{ animationDelay: '-2.4s' }}
              >
                <MediaFrame
                  src={VENUE_IMAGES.realCafeIndoorLounge}
                  alt="Real indoor cafe seating area with yellow chairs, warm ring lighting, and freshly brewed beverage"
                  className="w-full h-full"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  imgClassName="transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>
          </m.div>

          {/* Right Split: Brand Story */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
              {t.about.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFA] text-balance">
              {t.about.heading}
            </h2>

            <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t.about.para1}
            </p>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              {t.about.para2}
            </p>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <Utensils className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#FAFAFA]">
                    {t.about.cafeServicesTitle}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">
                    {t.about.cafeServicesDesc}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#FAFAFA]">
                    {t.about.alwaysOpenTitle}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{t.hero.hoursTag}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#FAFAFA]">
                    {t.about.gandhinagarTitle}
                  </div>
                  <div className="mt-1 text-xs text-zinc-400">{t.about.gandhinagarDesc}</div>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
});

export const ReviewsSection = memo(function ReviewsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="reviews"
      className="py-16 sm:py-20 lg:py-28 bg-[#09090B] overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Verified Google Rating Hero Card */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="h-full rounded-xl border border-[#D4AF37]/30 bg-[#14151A] p-7 sm:p-10 flex flex-col justify-between card-luxury-lift">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
                {t.reviews.kicker}
              </p>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-6xl sm:text-7xl font-extrabold text-[#FAFAFA] font-mono-tabular">
                  {VENUE_INFO.googleRating}
                </span>
                <span className="font-mono-tabular text-xl text-zinc-400">
                  / {VENUE_INFO.googleRatingMax}
                </span>
              </div>

              {/* 5-star visual bar */}
              <div className="mt-4 flex items-center gap-1.5" aria-label="4.7 out of 5 stars">
                {[0, 1, 2, 3].map((idx) => (
                  <Star
                    key={idx}
                    className="w-5 h-5 fill-[#FACC15] text-[#FACC15]"
                    aria-hidden="true"
                  />
                ))}
                <div className="relative w-5 h-5">
                  <Star className="w-5 h-5 text-zinc-600" aria-hidden="true" />
                  <div className="absolute inset-0 overflow-hidden w-[70%]">
                    <Star className="w-5 h-5 fill-[#FACC15] text-[#FACC15]" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t.reviews.basedOnPrefix}{' '}
                <strong className="font-mono-tabular text-[#FAFAFA]">
                  {VENUE_INFO.googleReviewCount} {t.reviews.reviewsWord}
                </strong>{' '}
                {t.reviews.basedOnSuffix} {VENUE_INFO.brandName}.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={VENUE_INFO.googleProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors sm:whitespace-nowrap text-center w-full sm:w-auto max-w-full min-h-[46px]"
              >
                <span>{t.reviews.viewReviewsBtn}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
            </div>
          </m.div>

          {/* Verified Profile Summary Cards */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-7 flex flex-col justify-between card-luxury-lift">
              <div>
                <div className="text-xs font-medium text-[#FACC15]">
                  {t.reviews.card1Kicker}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAFAFA]">
                  {t.reviews.card1Title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {t.reviews.card1Desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-zinc-500">
                {t.reviews.card1Foot}
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-7 flex flex-col justify-between card-luxury-lift">
              <div>
                <div className="text-xs font-medium text-[#D4AF37]">
                  {t.reviews.card2Kicker}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAFAFA]">
                  {t.reviews.card2Title}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {t.reviews.card2Desc}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-zinc-500">
                {t.reviews.card2Foot}
              </div>
            </div>

            <div className="sm:col-span-2 rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 card-luxury-lift">
              <div>
                <div className="text-sm font-semibold text-[#FAFAFA]">
                  {t.reviews.exploreTitle}
                </div>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {t.reviews.exploreDesc}
                </p>
              </div>
              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-white/20 text-[#FAFAFA] rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors sm:whitespace-nowrap text-center w-full sm:w-auto shrink-0 min-h-[44px]"
              >
                <span>{t.reviews.openMapsBtn}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
});

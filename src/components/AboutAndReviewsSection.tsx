import { motion } from 'motion/react';
import { ArrowUpRight, Clock, MapPin, Star, Utensils } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { MediaFrame } from './MediaFrame';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#09090B] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Split: Dual Photography Grid */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch"
          >
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#14151A] min-h-[260px]">
              <MediaFrame
                src={VENUE_IMAGES.cricketAction}
                alt="Illustrative evening 360-degree box cricket gameplay on artificial turf"
                className="w-full h-full"
                imgClassName="transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-white/10 bg-[#14151A] min-h-[260px]">
              <MediaFrame
                src={VENUE_IMAGES.foodPastaTea}
                alt="Illustrative cafe spread of creamy pasta, toasted sandwiches, noodles, and spiced tea"
                className="w-full h-full"
                imgClassName="transition-transform duration-500 hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right Split: Brand Story */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
              About {VENUE_INFO.shortBrand}
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFA] text-balance">
              Where Sports Meet Great Food.
            </h2>

            <p className="mt-6 text-sm sm:text-base text-zinc-300 leading-relaxed">
              {VENUE_INFO.brandName} brings together a 360° Box Cricket ground and a
              24-hour cafe in Sargasan, Gandhinagar. Instead of choosing between a match night
              and a memorable meal, players and diners share one cohesive destination.
            </p>
            <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
              Whether you step onto the artificial turf for competitive team cricket or drop
              by for dine-in, takeaway, or delivery from our cafe kitchen, both sides of
              Shivaya are built to welcome friends, families, and groups at any hour.
            </p>

            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <Utensils className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#FAFAFA]">Cafe Services</div>
                  <div className="mt-1 text-xs text-zinc-400">
                    Dine-in · Takeaway · Delivery
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#FAFAFA]">Always Open</div>
                  <div className="mt-1 text-xs text-zinc-400">{VENUE_INFO.hours}</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#FACC15] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-[#FAFAFA]">Gandhinagar</div>
                  <div className="mt-1 text-xs text-zinc-400">Sargasan, 382421</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-20 lg:py-28 bg-[#09090B] border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Verified Google Rating Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-xl border border-[#D4AF37]/30 bg-[#14151A] p-7 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
                Verified Google Profile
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
                Based on{' '}
                <strong className="font-mono-tabular text-[#FAFAFA]">
                  {VENUE_INFO.googleReviewCount} Google Reviews
                </strong>{' '}
                on our verified Google Maps listing for {VENUE_INFO.brandName}.
              </p>
            </div>

            <div className="mt-8">
              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors whitespace-nowrap min-h-[46px]"
              >
                <span>View Google Reviews</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Verified Profile Summary Cards (No fabricated names or fake quotes) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-[#FACC15]">
                  Google Maps Profile · Cafe &amp; Cricket Ground
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAFAFA]">
                  Dual Sports &amp; Dining Rating
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Rated {VENUE_INFO.googleRating} / {VENUE_INFO.googleRatingMax} across{' '}
                  {VENUE_INFO.googleReviewCount} public Google reviews from visitors in
                  Sargasan and Gandhinagar.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-zinc-500">
                Read authentic guest feedback directly on Google Maps.
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="text-xs font-medium text-[#D4AF37]">
                  Listed Services · Google Business Profile
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#FAFAFA]">
                  24-Hour Convenience
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  Verified listing for 360° Box Cricket alongside Dine-in, Takeaway, and
                  Delivery options open 24 hours daily.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs text-zinc-500">
                Tarapur Service Road · Sargasan, Gandhinagar
              </div>
            </div>

            <div className="sm:col-span-2 rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-[#FAFAFA]">
                  Explore All {VENUE_INFO.googleReviewCount} Public Reviews
                </div>
                <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                  We never fabricate customer names or testimonials. View verified guest photos
                  and ratings directly on Google Maps.
                </p>
              </div>
              <a
                href={VENUE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-white/20 text-[#FAFAFA] rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

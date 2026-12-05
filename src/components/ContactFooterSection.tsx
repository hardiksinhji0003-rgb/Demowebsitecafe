import { memo, useEffect, useRef, useState } from 'react';
import { m } from 'motion/react';
import {
  Clock,
  ExternalLink,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionDivider } from './SectionDivider';

export const ContactFooterSection = memo(function ContactFooterSection() {
  const { t } = useLanguage();
  const mapWrapperRef = useRef<HTMLDivElement>(null);
  const [mapReady, setMapReady] = useState(false);
  const [footerLogoFailed, setFooterLogoFailed] = useState(false);

  // Defer Google Maps iframe scripts/tiles until user scrolls near Contact
  useEffect(() => {
    const el = mapWrapperRef.current;
    if (!el || mapReady) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMapReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mapReady]);

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-20 lg:py-28 bg-[#0D0E12] overflow-x-clip"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <m.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-10 sm:mb-12"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
              {t.contact.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFA] text-balance">
              {t.contact.heading}
            </h2>
          </m.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Contact Details */}
            <m.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 rounded-xl border border-white/10 bg-[#14151A] p-7 sm:p-9 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">
                    {t.contact.destinationLabel}
                  </div>
                  <h3 className="mt-1.5 font-brand text-lg sm:text-xl font-bold tracking-[0.06em] text-[#FAFAFA] leading-snug">
                    SHIVAYA CAFE <span className="text-[#D4AF37]">&amp; 360°</span> BOXCRICKET
                  </h3>
                  <p className="mt-1 text-xs text-[#D4AF37]">
                    {t.contact.categoryValue}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">{t.contact.addressLabel}</div>
                    <p className="mt-1 text-sm text-zinc-200 leading-relaxed">
                      {VENUE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">{t.contact.phoneLabel}</div>
                    <a
                      href={VENUE_INFO.phoneHref}
                      className="mt-1 inline-block font-mono-tabular text-base font-semibold text-[#FAFAFA] hover:text-[#FACC15] transition-colors"
                    >
                      {VENUE_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">{t.contact.hoursLabel}</div>
                    <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                      {t.contact.hoursListingNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">
                      {t.contact.instagramLabel}
                    </div>
                    <a
                      href={VENUE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#FACC15] transition-colors"
                    >
                      <span>{VENUE_INFO.instagramHandle}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Globe
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">
                      {t.contact.googleProfile}
                    </div>
                    <a
                      href={VENUE_INFO.googleProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#FACC15] transition-colors"
                    >
                      <span>{VENUE_INFO.brandName}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={VENUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors min-h-[46px]"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact.getDirections}</span>
                </a>

                <a
                  href={VENUE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider border border-white/20 text-[#FAFAFA] rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors min-h-[46px]"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.contact.callNow}</span>
                </a>

                <a
                  href={VENUE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider border border-white/15 bg-[#09090B]/60 text-zinc-200 rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>

                <a
                  href={VENUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider border border-white/15 bg-[#09090B]/60 text-zinc-200 rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors min-h-[46px]"
                >
                  <Instagram className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                  <span>{t.contact.instagramBtn}</span>
                </a>
              </div>
            </m.div>

            {/* Right Interactive Google Map */}
            <m.div
              ref={mapWrapperRef}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 rounded-xl overflow-hidden border border-white/10 bg-[#14151A] min-h-[320px] sm:min-h-[380px] lg:min-h-[480px] flex flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#14151A] text-xs">
                <span className="text-zinc-300 font-medium">
                  {t.contact.mapHeaderText}
                </span>
                <a
                  href={VENUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FACC15] font-semibold hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <span>{t.contact.openMapsApp}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
              {mapReady ? (
                <iframe
                  title="SHIVAYA CAFE & 360° BOXCRICKET Location Map"
                  src={VENUE_INFO.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full flex-1 min-h-[340px] border-0 grayscale-[20%] contrast-[1.05]"
                  allowFullScreen
                />
              ) : (
                <div className="w-full flex-1 min-h-[340px] flex flex-col items-center justify-center p-6 text-center bg-[#09090B]">
                  <MapPin className="w-7 h-7 text-[#FACC15] mb-3" aria-hidden="true" />
                  <p className="text-sm font-medium text-[#FAFAFA]">{VENUE_INFO.brandName}</p>
                  <p className="mt-1 text-xs text-zinc-400 max-w-sm">
                    {VENUE_INFO.address}
                  </p>
                </div>
              )}
            </m.div>
          </div>
        </div>
      </section>

      <SectionDivider variant="monolith-rule" fromColor="#0D0E12" toColor="#09090B" />

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#09090B] py-10 overflow-x-clip">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 min-w-0">
            {!footerLogoFailed && (
              <span className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white ring-1 ring-[#D4AF37]/65 shrink-0">
                <picture className="contents">
                  <source type="image/avif" srcSet="/assets/opt/image_ddfbb8c9-256w.avif" />
                  <source type="image/webp" srcSet="/assets/opt/image_ddfbb8c9-256w.webp" />
                  <img
                    src={VENUE_IMAGES.brandLogo}
                    alt="SHIVAYA CAFE official logo"
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setFooterLogoFailed(true)}
                    className="w-full h-full object-cover scale-[1.02]"
                  />
                </picture>
              </span>
            )}
            <div className="min-w-0">
              <div className="font-brand text-base sm:text-lg lg:text-xl font-bold tracking-[0.07em] text-[#FAFAFA] break-words">
                SHIVAYA CAFE <span className="text-[#D4AF37]">&amp; 360°</span> BOXCRICKET
              </div>
              <p className="mt-1 text-xs text-zinc-500">
                {t.contact.footerTagline}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400"
          >
            <a href="#home" className="hover:text-[#FACC15] transition-colors">
              {t.nav.home}
            </a>
            <a href="#about" className="hover:text-[#FACC15] transition-colors">
              {t.nav.about}
            </a>
            <a href="#box-cricket" className="hover:text-[#FACC15] transition-colors">
              {t.nav.boxCricket}
            </a>
            <a href="#cafe" className="hover:text-[#FACC15] transition-colors">
              {t.nav.cafe}
            </a>
            <a href="#menu" className="hover:text-[#FACC15] transition-colors">
              {t.nav.menu}
            </a>
            <a href="#gallery" className="hover:text-[#FACC15] transition-colors">
              {t.nav.gallery}
            </a>
            <a href="#reviews" className="hover:text-[#FACC15] transition-colors">
              {t.nav.reviews}
            </a>
            <a href="#contact" className="hover:text-[#FACC15] transition-colors">
              {t.nav.contact}
            </a>
          </nav>

          <div className="text-xs text-zinc-500 font-mono-tabular">
            © {new Date().getFullYear()} {VENUE_INFO.shortBrand}
          </div>
        </div>
      </footer>
    </>
  );
});

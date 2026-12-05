import { motion } from 'motion/react';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';

export function ContactFooterSection() {
  return (
    <>
      <section
        id="contact"
        className="py-20 lg:py-28 bg-[#0D0E12] border-t border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
              Visit &amp; Connect
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFA] text-balance">
              Find Shivaya in Sargasan, Gandhinagar.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Contact Details */}
            <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#14151A] p-7 sm:p-9 flex flex-col justify-between">
              <div className="space-y-6">
                <div>
                  <div className="text-xs text-zinc-500 uppercase tracking-wider">
                    Destination
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#FAFAFA]">
                    {VENUE_INFO.brandName}
                  </h3>
                  <p className="mt-1 text-xs text-[#D4AF37]">{VENUE_INFO.category}</p>
                </div>

                <div className="pt-5 border-t border-white/10 flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">Address</div>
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
                    <div className="text-xs text-zinc-500">Phone &amp; Inquiries</div>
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
                    <div className="text-xs text-zinc-500">Operating Hours</div>
                    <p className="mt-1 text-sm font-medium text-[#FAFAFA]">
                      {VENUE_INFO.hours} (Google Maps listing)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Instagram
                    className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-xs text-zinc-500">Instagram</div>
                    <a
                      href={VENUE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 hover:text-[#FACC15] transition-colors"
                    >
                      <span>{VENUE_INFO.instagramHandle}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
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
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={VENUE_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-bold uppercase tracking-wider border border-white/20 text-[#FAFAFA] rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors min-h-[46px]"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>

                <a
                  href={VENUE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider border border-white/15 bg-[#09090B]/60 text-zinc-200 rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={VENUE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider border border-white/15 bg-[#09090B]/60 text-zinc-200 rounded-md hover:border-[#FACC15] hover:text-[#FACC15] transition-colors min-h-[46px]"
                >
                  <Instagram className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Google Map */}
            <div className="lg:col-span-7 rounded-xl overflow-hidden border border-white/10 bg-[#14151A] min-h-[380px] lg:min-h-[480px] flex flex-col">
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#14151A] text-xs">
                <span className="text-zinc-300 font-medium">
                  Tarapur Service Road · Sargasan, Gandhinagar
                </span>
                <a
                  href={VENUE_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FACC15] font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Open Maps App</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <iframe
                title="SHIVAYA CAFE & 360° BOXCRICKET Location Map"
                src={VENUE_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full flex-1 min-h-[340px] border-0 grayscale-[20%] contrast-[1.05]"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#09090B] border-t border-white/10 py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-2xl font-extrabold tracking-tight text-[#FAFAFA]">
              {VENUE_INFO.brandName}
            </div>
            <p className="mt-1 text-xs text-zinc-500">
              {VENUE_INFO.category} · {VENUE_INFO.hours} · Sargasan, Gandhinagar, Gujarat 382421
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-400"
          >
            <a href="#home" className="hover:text-[#FACC15] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#FACC15] transition-colors">
              About
            </a>
            <a href="#box-cricket" className="hover:text-[#FACC15] transition-colors">
              Box Cricket
            </a>
            <a href="#cafe" className="hover:text-[#FACC15] transition-colors">
              Cafe
            </a>
            <a href="#menu" className="hover:text-[#FACC15] transition-colors">
              Menu
            </a>
            <a href="#gallery" className="hover:text-[#FACC15] transition-colors">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-[#FACC15] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#FACC15] transition-colors">
              Contact
            </a>
          </nav>

          <div className="text-xs text-zinc-500 font-mono-tabular">
            © {new Date().getFullYear()} {VENUE_INFO.shortBrand}
          </div>
        </div>
      </footer>
    </>
  );
}

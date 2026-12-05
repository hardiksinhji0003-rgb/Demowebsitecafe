import { memo, useState, type FormEvent } from 'react';
import { m } from 'motion/react';
import { Calendar, CheckCircle2, MessageCircle, Phone, Users } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { MediaFrame } from './MediaFrame';
import { useLanguage } from '../i18n/LanguageContext';

interface BookingFormState {
  customerName: string;
  mobileNumber: string;
  bookingDate: string;
  preferredSlotIndex: number;
  numberOfPlayers: string;
  additionalMessage: string;
}

const INITIAL_FORM: BookingFormState = {
  customerName: '',
  mobileNumber: '',
  bookingDate: '',
  preferredSlotIndex: 4,
  numberOfPlayers: '12',
  additionalMessage: '',
};

export const BoxCricketSection = memo(function BoxCricketSection() {
  const { t } = useLanguage();
  const [form, setForm] = useState<BookingFormState>(INITIAL_FORM);
  const [error, setError] = useState<string>('');
  const [submittedRequest, setSubmittedRequest] = useState<BookingFormState | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const trimmedName = form.customerName.trim();
    const digitsOnly = form.mobileNumber.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError(t.cricket.errName);
      return;
    }
    if (digitsOnly.length < 10) {
      setError(t.cricket.errMobile);
      return;
    }
    if (!form.bookingDate) {
      setError(t.cricket.errDate);
      return;
    }
    const playerCount = Number(form.numberOfPlayers);
    if (!Number.isFinite(playerCount) || playerCount < 2 || playerCount > 40) {
      setError(t.cricket.errPlayers);
      return;
    }

    setSubmittedRequest({ ...form, customerName: trimmedName });
  };

  const buildWhatsappBookingHref = (req: BookingFormState) => {
    const slotLabel = t.cricket.timeSlots[req.preferredSlotIndex] ?? t.cricket.timeSlots[4];
    const lines = [
      `Hello ${VENUE_INFO.brandName},`,
      `I would like to request a 360° Box Cricket booking:`,
      `• Name: ${req.customerName}`,
      `• Mobile: ${req.mobileNumber}`,
      `• Preferred Date: ${req.bookingDate}`,
      `• Preferred Time Window: ${slotLabel}`,
      `• Players: ${req.numberOfPlayers}`,
      req.additionalMessage.trim() ? `• Message: ${req.additionalMessage.trim()}` : '',
      `Please confirm availability directly.`,
    ]
      .filter(Boolean)
      .join('\n');

    return `${VENUE_INFO.whatsappHref}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <section
      id="box-cricket"
      className="py-16 sm:py-20 lg:py-28 bg-[#0B0C10] bg-architectural-grid overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <m.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
              {t.cricket.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#FAFAFA] text-balance">
              {t.cricket.heading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
            {t.cricket.description}
          </p>
        </m.div>

        {/* Full-Width Turf Banner + Asymmetric Gameplay Feature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 lg:mb-16">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8"
          >
            <div className="relative h-full rounded-xl overflow-hidden border border-white/10 bg-[#14151A] group card-luxury-lift">
              <div className="aspect-[4/3] sm:aspect-[16/9]">
                <MediaFrame
                  src={VENUE_IMAGES.realCricketNightAerial}
                  alt="Real elevated night photograph of Shivaya 360-degree circular artificial turf box cricket arena"
                  className="w-full h-full"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/92 via-[#09090B]/20 to-transparent pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 p-4 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-4">
              <div className="min-w-0">
                <div className="text-[11px] sm:text-xs font-medium text-[#FACC15]">
                  {t.cricket.bannerSub}
                </div>
                <h3 className="mt-0.5 sm:mt-1 font-display text-xl sm:text-3xl font-bold text-[#FAFAFA] leading-tight">
                  {t.cricket.bannerTitle}
                </h3>
              </div>
              <span className="text-[11px] sm:text-xs text-zinc-400 sm:whitespace-nowrap">
                {t.cricket.bannerBadge}
              </span>
            </div>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <div className="h-full flex flex-col justify-between rounded-xl border border-white/10 bg-[#14151A] overflow-hidden card-luxury-lift">
              <div className="aspect-[16/10] lg:aspect-[4/3] overflow-hidden">
                <div
                  className="w-full h-full animate-float-card"
                  style={{ animationDelay: '-1.2s' }}
                >
                  <MediaFrame
                    src={VENUE_IMAGES.realCricketDayWide}
                    alt="Real daytime photograph of the green turf and red center pitch at Shivaya 360 Box Cricket"
                    className="w-full h-full"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    imgClassName="transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
              </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-[#FAFAFA]">
                  {t.cricket.cardTitle}
                </h3>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">
                  {t.cricket.cardDesc}
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-zinc-500 block">{t.cricket.hoursLabel}</span>
                  <span className="mt-1 font-semibold text-[#FAFAFA] block">
                    {t.hero.hoursTag}
                  </span>
                </div>
                <div>
                  <span className="text-zinc-500 block">{t.cricket.inquiryLabel}</span>
                  <a
                    href={VENUE_INFO.phoneHref}
                    className="mt-1 font-mono-tabular font-semibold text-[#FACC15] hover:underline block"
                  >
                    {VENUE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
            </div>
          </m.div>
        </div>

        {/* Dedicated Cricket Booking Request Interface */}
        <m.div
          id="cricket-booking"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-24 rounded-xl border border-white/10 bg-[#14151A] p-6 sm:p-8 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Info Column */}
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#FACC15]">
                {t.cricket.bookingKicker}
              </p>
              <h3 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#FAFAFA] text-balance">
                {t.cricket.bookingTitle}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {t.cricket.bookingSub}
              </p>

              {/* Honest Demonstration Disclaimer */}
              <div className="mt-6 p-4 rounded-lg border border-[#D4AF37]/30 bg-[#09090B]/70">
                <p className="text-xs font-semibold text-[#FACC15] uppercase tracking-wider">
                  {t.cricket.disclaimerTitle}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {t.cricket.disclaimerText}
                </p>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={VENUE_INFO.phoneHref}
                  className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 rounded-lg border border-white/15 bg-[#09090B]/60 hover:border-[#FACC15] transition-colors min-h-[48px]"
                >
                  <span className="flex items-center gap-2.5 sm:gap-3 text-sm font-medium text-[#FAFAFA]">
                    <Phone className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                    <span>{t.cricket.callForSlot}</span>
                  </span>
                  <span className="font-mono-tabular text-xs sm:text-sm text-[#FACC15] shrink-0">
                    {VENUE_INFO.phoneDisplay}
                  </span>
                </a>

                <a
                  href={VENUE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3.5 rounded-lg border border-white/15 bg-[#09090B]/60 hover:border-[#FACC15] transition-colors min-h-[48px]"
                >
                  <span className="flex items-center gap-2.5 sm:gap-3 text-sm font-medium text-[#FAFAFA]">
                    <MessageCircle className="w-4 h-4 text-[#FACC15] shrink-0" aria-hidden="true" />
                    <span>{t.cricket.messageWhatsapp}</span>
                  </span>
                  <span className="text-xs text-zinc-400 shrink-0">
                    {t.cricket.openChat}
                  </span>
                </a>
              </div>
            </div>

            {/* Right Interactive Booking Form */}
            <div className="lg:col-span-7">
              {submittedRequest ? (
                <div className="rounded-xl border border-[#FACC15]/40 bg-[#09090B] p-6 sm:p-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-display text-2xl font-bold text-[#FAFAFA]">
                        {t.cricket.prepTitle}
                      </h4>
                      <p className="mt-1 text-sm text-zinc-400">
                        {t.cricket.prepSubtitle}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-6 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-zinc-500">{t.cricket.formNameLabel}</dt>
                      <dd className="mt-1 font-medium text-[#FAFAFA]">
                        {submittedRequest.customerName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">{t.cricket.formMobileLabel}</dt>
                      <dd className="mt-1 font-mono-tabular text-[#FAFAFA]">
                        {submittedRequest.mobileNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">{t.cricket.prepDate}</dt>
                      <dd className="mt-1 font-mono-tabular text-[#FAFAFA]">
                        {submittedRequest.bookingDate}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">{t.cricket.prepWindow}</dt>
                      <dd className="mt-1 text-[#FAFAFA]">
                        {t.cricket.timeSlots[submittedRequest.preferredSlotIndex]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">{t.cricket.prepPlayers}</dt>
                      <dd className="mt-1 font-mono-tabular text-[#FAFAFA]">
                        {submittedRequest.numberOfPlayers}
                      </dd>
                    </div>
                    {submittedRequest.additionalMessage && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-zinc-500">{t.cricket.prepMessage}</dt>
                        <dd className="mt-1 text-zinc-300">
                          {submittedRequest.additionalMessage}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsappBookingHref(submittedRequest)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors min-h-[46px]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.cricket.sendWhatsapp}</span>
                    </a>
                    <a
                      href={VENUE_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider border border-white/20 text-[#FAFAFA] rounded-md hover:border-[#FACC15] transition-colors min-h-[46px]"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.cricket.callVenue}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRequest(null)}
                      className="inline-flex items-center justify-center px-5 py-3.5 text-xs font-medium text-zinc-300 hover:text-[#FAFAFA] border border-white/10 rounded-md min-h-[46px] cursor-pointer"
                    >
                      {t.cricket.editDetails}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
                >
                  <div className="min-w-0">
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {t.cricket.formNameLabel}
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder={t.cricket.formNamePlaceholder}
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#FACC15] min-h-[46px]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="booking-mobile"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {t.cricket.formMobileLabel}
                    </label>
                    <input
                      id="booking-mobile"
                      type="tel"
                      required
                      placeholder={t.cricket.formMobilePlaceholder}
                      value={form.mobileNumber}
                      onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
                      className="w-full min-w-0 max-w-full px-4 py-3 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#FACC15] font-mono-tabular min-h-[46px]"
                    />
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {t.cricket.formDateLabel}
                    </label>
                    <div className="relative min-w-0">
                      <Calendar
                        className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={form.bookingDate}
                        onChange={(e) => setForm({ ...form, bookingDate: e.target.value })}
                        className="w-full min-w-0 max-w-full appearance-none pl-10 pr-4 py-3 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] focus:outline-none focus:border-[#FACC15] font-mono-tabular min-h-[46px] [color-scheme:dark]"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="booking-players"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {t.cricket.formPlayersLabel}
                    </label>
                    <div className="relative min-w-0">
                      <Users
                        className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="booking-players"
                        type="number"
                        min={2}
                        max={40}
                        required
                        value={form.numberOfPlayers}
                        onChange={(e) => setForm({ ...form, numberOfPlayers: e.target.value })}
                        className="w-full min-w-0 max-w-full pl-10 pr-4 py-3 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] focus:outline-none focus:border-[#FACC15] font-mono-tabular min-h-[46px]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-slot"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {t.cricket.formSlotLabel}
                    </label>
                    <select
                      id="booking-slot"
                      value={form.preferredSlotIndex}
                      onChange={(e) =>
                        setForm({ ...form, preferredSlotIndex: Number(e.target.value) })
                      }
                      className="w-full px-4 py-3 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] focus:outline-none focus:border-[#FACC15] min-h-[46px]"
                    >
                      {t.cricket.timeSlots.map((slot, idx) => (
                        <option key={idx} value={idx}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-medium text-zinc-300 mb-2"
                    >
                      {t.cricket.formMessageLabel}
                    </label>
                    <textarea
                      id="booking-message"
                      rows={3}
                      placeholder={t.cricket.formMessagePlaceholder}
                      value={form.additionalMessage}
                      onChange={(e) => setForm({ ...form, additionalMessage: e.target.value })}
                      className="w-full px-4 py-3 text-sm bg-[#09090B] border border-white/15 rounded-md text-[#FAFAFA] placeholder:text-zinc-500 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="sm:col-span-2 px-4 py-3 rounded-md border border-red-500/40 bg-red-950/30 text-xs sm:text-sm text-red-200"
                    >
                      {error}
                    </div>
                  )}

                  <div className="sm:col-span-2 pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-xs sm:text-sm font-bold tracking-wider uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors min-h-[48px] cursor-pointer"
                    >
                      {t.cricket.submitBtn}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </m.div>
      </div>
    </section>
  );
});

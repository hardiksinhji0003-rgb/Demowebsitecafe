import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, m, useScroll } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, Phone, X } from 'lucide-react';
import { VENUE_IMAGES, VENUE_INFO } from '../data/venueData';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';

export const Navbar = memo(function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const navLinks = useMemo(
    () => [
      { id: 'home', label: t.nav.home, href: '#home', index: '01' },
      { id: 'about', label: t.nav.about, href: '#about', index: '02' },
      { id: 'box-cricket', label: t.nav.boxCricket, href: '#box-cricket', index: '03' },
      { id: 'cafe', label: t.nav.cafe, href: '#cafe', index: '04' },
      { id: 'menu', label: t.nav.menu, href: '#menu', index: '05' },
      { id: 'gallery', label: t.nav.gallery, href: '#gallery', index: '06' },
      { id: 'reviews', label: t.nav.reviews, href: '#reviews', index: '07' },
      { id: 'contact', label: t.nav.contact, href: '#contact', index: '08' },
    ],
    [t.nav]
  );

  const currentLangOption = useMemo(
    () => LANGUAGE_OPTIONS.find((opt) => opt.code === lang) ?? LANGUAGE_OPTIONS[0],
    [lang]
  );

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev !== next ? next : prev));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'box-cricket', 'cafe', 'menu', 'gallery', 'reviews', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            const nextId = entries[i].target.id;
            setActiveId((prev) => (prev === nextId ? prev : nextId));
            break;
          }
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen && !langMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        langMenuOpen &&
        langDropdownRef.current &&
        !langDropdownRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
    };
  }, [mobileOpen, langMenuOpen]);

  const handleLinkClick = useCallback((id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    setLangMenuOpen(false);
  }, []);

  const handleSelectLanguage = useCallback(
    (code: LanguageCode) => {
      setLang(code);
      setLangMenuOpen(false);
    },
    [setLang]
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#09090B]/92 backdrop-blur-md border-b border-white/12 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.85)]'
          : 'bg-gradient-to-b from-[#09090B]/90 via-[#09090B]/55 to-transparent border-b border-white/[0.06]'
      }`}
    >
      {/* Subtle metallic gold top hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent"
      />

      <div className="w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 xl:px-10 h-16 lg:h-[72px] flex items-center justify-between gap-2 sm:gap-4 xl:gap-6">
        {/* Zone 1: Official Circular Brand Logo + Single-line Wordmark */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="group inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
        >
          {logoFailed ? (
            <span
              aria-hidden="true"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#14151A] border border-[#D4AF37]/70 flex items-center justify-center font-display text-sm font-extrabold text-[#FACC15] shrink-0"
            >
              S
            </span>
          ) : (
            <span className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden bg-white ring-1 ring-[#D4AF37]/75 shadow-[0_0_18px_rgba(212,175,55,0.2)] shrink-0 transition-transform duration-200 group-hover:scale-105">
              <picture className="contents">
                <source type="image/avif" srcSet="/assets/opt/image_ddfbb8c9-256w.avif" />
                <source type="image/webp" srcSet="/assets/opt/image_ddfbb8c9-256w.webp" />
                <img
                  src={VENUE_IMAGES.brandLogo}
                  alt="SHIVAYA CAFE official logo"
                  width={40}
                  height={40}
                  decoding="sync"
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoFailed(true)}
                  className="w-full h-full object-cover scale-[1.02]"
                />
              </picture>
            </span>
          )}
          <span className="font-brand text-sm min-[480px]:text-[13.5px] md:text-sm xl:text-[13px] 2xl:text-[16px] font-bold tracking-[0.07em] text-[#FAFAFA] group-hover:text-[#FACC15] transition-colors duration-150">
            SHIVAYA
            <span className="hidden min-[480px]:inline"> CAFE</span>
            <span className="hidden md:inline">
              {' '}
              <span className="text-[#D4AF37]">&amp; 360°</span> BOXCRICKET
            </span>
          </span>
        </a>

        {/* Zone 2: Sculpted Single-line Navigation Rail (visible at xl to prevent tablet/localized crowding) */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-0.5 2xl:gap-1 px-1 py-1 rounded-lg bg-[#121318]/90 border border-white/[0.08] min-w-0"
        >
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.id)}
                className={`relative px-1.5 2xl:px-3 py-1.5 text-[11.5px] 2xl:text-[13px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                  isActive ? 'text-[#FAFAFA]' : 'text-zinc-400 hover:text-[#FAFAFA]'
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-md bg-white/[0.08] border border-white/10"
                  >
                    <span className="absolute bottom-0 inset-x-2.5 h-[2px] rounded-full bg-[#FACC15]" />
                  </m.span>
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector Dropdown + Primary Book Now CTA + Mobile Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Accessible Language Dropdown */}
          <div ref={langDropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={t.nav.languageAria}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 text-xs font-semibold rounded-md border border-white/15 bg-[#121318]/90 text-[#FAFAFA] hover:border-[#FACC15]/60 transition-colors whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
              <span className="tracking-wide">{currentLangOption.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-400 transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <m.div
                  role="listbox"
                  aria-label={t.nav.languageAria}
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 mt-2 w-44 sm:w-48 max-w-[calc(100vw-1.5rem)] rounded-lg border border-white/15 bg-[#111216] shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-1.5 z-50"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const selected = option.code === lang;
                    return (
                      <button
                        key={option.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => handleSelectLanguage(option.code)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-left text-xs transition-colors cursor-pointer min-h-[40px] ${
                          selected
                            ? 'bg-[#FACC15]/15 text-[#FACC15] font-semibold'
                            : 'text-zinc-200 hover:bg-white/[0.06] hover:text-[#FAFAFA]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm">{option.nativeName}</span>
                          {option.code !== 'en' && (
                            <span className="text-[11px] text-zinc-400">
                              {option.englishName}
                            </span>
                          )}
                        </span>
                        {selected && (
                          <Check className="w-3.5 h-3.5 text-[#FACC15] shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#cricket-booking"
            className="group hidden min-[390px]:inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-bold tracking-[0.05em] sm:tracking-[0.06em] uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] hover:shadow-[0_0_24px_rgba(250,204,21,0.28)] transition-all duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            <span>{t.nav.bookNow}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 hidden sm:block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 bg-[#14151A]/90 text-[#FAFAFA] hover:border-[#FACC15]/70 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked reading progress hairline */}
      <m.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="h-[2px] w-full origin-left bg-gradient-to-r from-[#D4AF37] via-[#FACC15] to-[#FACC15] pointer-events-none"
      />

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden bg-[#09090B]/98 backdrop-blur-md border-b border-white/12 px-3 sm:px-6 pb-6 pt-3 max-h-[calc(100dvh-68px)] overflow-y-auto overscroll-contain"
          >
            <div className="mb-3 pb-2.5 border-b border-white/10 font-brand text-xs sm:text-sm font-bold tracking-[0.08em] text-[#FAFAFA] md:hidden">
              SHIVAYA CAFE <span className="text-[#D4AF37]">&amp; 360°</span> BOXCRICKET
            </div>
            <nav aria-label="Mobile navigation" className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 gap-2">
              {navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleLinkClick(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-3 text-sm font-medium rounded-md border transition-colors min-h-[44px] min-w-0 ${
                      isActive
                        ? 'bg-[#14151A] border-[#FACC15]/50 text-[#FACC15]'
                        : 'border-white/[0.06] bg-[#14151A]/40 text-zinc-200 hover:text-[#FACC15] hover:border-white/15'
                    }`}
                  >
                    <span className="leading-snug">{item.label}</span>
                    <span className="font-mono-tabular text-[11px] text-zinc-500 shrink-0">
                      {item.index}
                    </span>
                  </a>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href="#cricket-booking"
                onClick={() => handleLinkClick('box-cricket')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-bold tracking-wider uppercase bg-[#FACC15] text-[#09090B] rounded-md min-h-[44px]"
              >
                <span>{t.nav.bookBoxCricket}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={VENUE_INFO.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold border border-white/20 text-[#FAFAFA] rounded-md min-h-[44px]"
              >
                <Phone className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                <span>
                  {t.nav.callPrefix}{' '}
                  <span className="font-mono-tabular">{VENUE_INFO.phoneDisplay}</span>
                </span>
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
});

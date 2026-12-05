import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { VENUE_INFO } from '../data/venueData';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Box Cricket', href: '#box-cricket' },
  { label: 'Cafe', href: '#cafe' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#09090B]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#09090B]/85 via-[#09090B]/45 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-extrabold tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
        >
          {VENUE_INFO.shortBrand}
        </a>

        {/* Zone 2: Single-line desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13px] font-medium text-zinc-300"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#FACC15] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Highlighted primary action & mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#cricket-booking"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-bold tracking-wide uppercase bg-[#FACC15] text-[#09090B] rounded-md hover:bg-[#EAB308] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            Book Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-[#14151A]/80 text-[#FAFAFA] hover:border-[#FACC15]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#09090B]/98 backdrop-blur-lg border-b border-white/10 px-4 sm:px-6 pb-6 pt-2"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="flex items-center px-3 py-3 text-sm font-medium text-zinc-200 hover:text-[#FACC15] hover:bg-white/5 rounded-md transition-colors min-h-[44px]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
            <a
              href="#cricket-booking"
              onClick={handleLinkClick}
              className="flex-1 inline-flex items-center justify-center px-4 py-3 text-xs font-bold tracking-wide uppercase bg-[#FACC15] text-[#09090B] rounded-md min-h-[44px]"
            >
              Book Box Cricket
            </a>
            <a
              href={VENUE_INFO.phoneHref}
              className="flex-1 inline-flex items-center justify-center px-4 py-3 text-xs font-semibold border border-white/20 text-[#FAFAFA] rounded-md min-h-[44px]"
            >
              Call {VENUE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

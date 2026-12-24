import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HOTEL_INFO, NAV_LINKS } from '../data/hotelData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onBookClick: () => void;
}

export function Navbar({ onBookClick }: NavbarProps) {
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
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 h-[68px] md:h-[72px] bg-[#F9F7F2]/96 backdrop-blur-sm border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#D9D2C2] shadow-[0_6px_24px_-16px_rgba(24,44,35,0.22)]'
            : 'border-[#E7E2D6]'
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-6">
          {/* Zone 1: Custom RJ Monogram & Stacked Luxury Wordmark */}
          <a
            href="#home"
            aria-label={`${HOTEL_INFO.name} Home`}
            className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
            onClick={handleLinkClick}
          >
            <BrandMark tone="dark" compact />
          </a>

          {/* Zone 2: Clean Single-Line Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8 text-[12px] font-medium tracking-[0.14em] uppercase"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[#2A332E] hover:text-[#182C23] whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:bg-[#9B7F48] after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Refined Action + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#182C23] text-[#F9F7F2] text-[11.5px] font-medium tracking-[0.15em] uppercase whitespace-nowrap shrink-0 border border-[#182C23] hover:bg-[#233E32] hover:border-[#233E32] transition-colors duration-200 cursor-pointer"
            >
              Book Your Stay
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#182C23] hover:bg-[#E7E2D6]/60 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-30 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#182C23]/40"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute top-[68px] inset-x-0 bg-[#F9F7F2] border-b border-[#DCD6C8] px-6 py-7 transition-transform duration-300 ${
            mobileOpen ? 'translate-y-0' : '-translate-y-3'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E7E2D6]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3.5 text-[13px] font-medium tracking-[0.14em] uppercase text-[#182C23] hover:text-[#876E3E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full py-3.5 px-5 bg-[#182C23] text-[#F9F7F2] text-[12px] font-medium tracking-[0.16em] uppercase hover:bg-[#233E32] transition-colors cursor-pointer"
            >
              Book Your Stay
            </button>
            <div className="flex items-center justify-between pt-2 text-[12.5px] text-[#525650]">
              <a href={HOTEL_INFO.phoneHref} className="hover:text-[#182C23] tabular-nums">
                {HOTEL_INFO.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <span>{HOTEL_INFO.neighborhood}, Lahore</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

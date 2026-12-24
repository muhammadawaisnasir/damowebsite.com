import { ArrowRight, Phone, Star } from 'lucide-react';
import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onBookClick: () => void;
}

/**
 * One-screen asymmetrical editorial hero engineered to fit completely above
 * the fold at 1366×768, 1440×900, and 1920×1080 without scrolling.
 */
export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#F9F7F2] text-[#1F211E] pt-[68px] md:pt-[72px] border-b border-[#E5E0D5]"
    >
      {/* Subtle full-height asymmetrical editorial canvas */}
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 lg:h-[calc(100svh-72px)] lg:min-h-[560px] lg:max-h-[920px] py-8 lg:py-6 xl:py-9 flex items-stretch">
        <div className="w-full h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-stretch">
          {/* LEFT COLUMN: Editorial Brand Storytelling */}
          <div className="lg:col-span-6 flex flex-col justify-between min-h-0 py-1 lg:py-4">
            {/* Subtle top spacer for poised vertical balance on desktop */}
            <div className="hidden lg:block h-2 shrink-0" aria-hidden="true" />

            {/* Core Headline & Actions */}
            <div className="my-auto max-w-[540px]">
              {/* Location Eyebrow */}
              <div className="flex items-center gap-3.5 mb-4 xl:mb-5">
                <span className="w-9 h-px bg-[#9B7F48] shrink-0" aria-hidden="true" />
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#876E3E]">
                  Lahore, Pakistan
                </p>
              </div>

              {/* Sculptural Two-Line Headline */}
              <h1 className="font-serif text-[clamp(2.5rem,4.5vw,4.5rem)] leading-[1.03] font-normal tracking-[-0.015em] text-[#182C23]">
                A Stay Beyond
                <br />
                The Ordinary.
              </h1>

              {/* Custom Jasmine Botanical Hairline Divider */}
              <div className="my-5 xl:my-6 flex items-center gap-3" aria-hidden="true">
                <span className="w-16 h-px bg-[#B89B65]/75" />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-[#9B7F48] shrink-0"
                >
                  <path
                    d="M12 3.5C13.3 6 13.7 8 12 10C10.3 8 10.7 6 12 3.5Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M20 9.6C17.8 11.4 15.8 12.2 13.4 11C14.7 8.5 16.9 8.4 20 9.6Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M16.9 19C14.6 17.6 13.2 16 13 13.3C15.9 13.6 16.9 15.5 16.9 19Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M7.1 19C7.1 15.5 8.1 13.6 11 13.3C10.8 16 9.4 17.6 7.1 19Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M4 9.6C7.1 8.4 9.3 8.5 10.6 11C8.2 12.2 6.2 11.4 4 9.6Z"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                </svg>
                <span className="w-6 h-px bg-[#B89B65]/55" />
              </div>

              {/* Supporting Copy */}
              <p className="text-[clamp(0.95rem,1.06vw,1.0625rem)] leading-[1.68] text-[#4C514B] max-w-[445px]">
                Discover Royal Jasmine Hotel — a welcoming destination in Lahore,
                where thoughtful hospitality meets effortless comfort.
              </p>

              {/* Action Pair */}
              <div className="mt-7 xl:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="#about"
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#182C23] text-[#F9F7F2] text-[11.5px] font-medium tracking-[0.16em] uppercase whitespace-nowrap border border-[#182C23] hover:bg-[#223B30] hover:border-[#223B30] transition-colors duration-200"
                >
                  <span>Discover Your Stay</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-transparent text-[#182C23] text-[11.5px] font-medium tracking-[0.16em] uppercase whitespace-nowrap border border-[#182C23]/35 hover:border-[#9B7F48] hover:bg-[#EFEBE2] transition-colors duration-200 cursor-pointer"
                >
                  Book Your Stay
                </button>
              </div>
            </div>

            {/* Quiet Verified Grounding Strip */}
            <div className="mt-8 lg:mt-4 pt-4 border-t border-[#E2DDD0] flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-[12.5px] text-[#4C514B]">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#182C23] tabular-nums">
                  <Star
                    className="w-3.5 h-3.5 fill-[#B89B65] text-[#B89B65]"
                    aria-hidden="true"
                  />
                  {HOTEL_INFO.googleRating} / 5
                </span>
                <span className="text-[#B89B65]" aria-hidden="true">·</span>
                <a
                  href="#reviews"
                  className="tabular-nums hover:text-[#182C23] underline-offset-4 hover:underline transition-colors"
                >
                  {HOTEL_INFO.googleReviewCount} Google reviews
                </a>
              </div>

              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#182C23] font-medium hover:text-[#876E3E] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#9B7F48]" aria-hidden="true" />
                <span>{HOTEL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Framed Vertical Luxury Suite Photograph */}
          <div className="lg:col-span-6 relative flex items-stretch min-h-0">
            {/* Subtle deep forest-green architectural backdrop offset */}
            <div
              className="hidden sm:block absolute top-3 -right-2.5 bottom-0 left-6 bg-[#182C23]"
              aria-hidden="true"
            />

            {/* Main Constrained Editorial Frame */}
            <figure className="relative z-10 w-full h-[380px] sm:h-[480px] lg:h-full lg:max-h-full min-h-0 overflow-hidden bg-[#E5E0D5] lg:mb-3 lg:mr-2.5 border border-[#DCD6C8]">
              <SafeImage
                src={HOTEL_IMAGES.heroRoyalSuite}
                alt="Illustrative boutique luxury hotel suite with warm ivory walls, dark walnut headboard, forest green throw, brass sconce, and white jasmine blossoms"
                loading="eager"
                fallbackLabel={HOTEL_INFO.name}
                className="w-full h-full object-cover object-[50%_46%]"
              />

              {/* Subtle decorative inner champagne hairline border */}
              <div
                className="pointer-events-none absolute inset-3 border border-[#F9F7F2]/35"
                aria-hidden="true"
              />

              {/* Restrained museum-style lower caption */}
              <figcaption className="absolute bottom-0 inset-x-0 px-5 py-3.5 bg-gradient-to-t from-[#121F19]/80 via-[#121F19]/40 to-transparent flex items-center justify-between gap-4 text-[11px] tracking-[0.12em] text-[#F9F7F2]/92">
                <span className="uppercase">{HOTEL_INFO.neighborhood} · Lahore</span>
                <span className="font-serif italic text-[12px] tracking-[0.02em] text-[#F9F7F2]/85">
                  Illustrative suite photography
                </span>
              </figcaption>
            </figure>

            {/* Subtle editorial side coordinate label on wide screens */}
            <div
              className="hidden xl:flex flex-col items-center justify-center absolute -right-7 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              <span className="text-[10px] tracking-[0.26em] uppercase text-[#876E3E]/85 whitespace-nowrap [writing-mode:vertical-rl]">
                LOS RD · LAHORE 54000
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

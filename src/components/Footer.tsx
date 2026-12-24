import { HOTEL_INFO, NAV_LINKS } from '../data/hotelData';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#182C23] text-[#F9F7F2] border-t border-[#274034]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" aria-label={HOTEL_INFO.name}>
              <BrandMark tone="light" />
            </a>
            <p className="mt-5 text-[14.5px] leading-[1.72] text-[#F9F7F2]/75 max-w-sm">
              A welcoming stay on LOS Road in Samanabad Town, Lahore, Pakistan.
              Contact us directly for verified availability, current rates, and stay
              details.
            </p>
            <p className="mt-4 text-[13px] text-[#D6C092] tabular-nums">
              Rated {HOTEL_INFO.googleRating} / 5 · {HOTEL_INFO.googleReviewCount} Google
              reviews
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[12px] tracking-[0.06em] uppercase text-[#D6C092] font-medium mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#F9F7F2]/82 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Location Column */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[12px] tracking-[0.06em] uppercase text-[#D6C092] font-medium mb-4">
              Location &amp; Contact
            </h3>
            <address className="not-italic space-y-3 text-[14px] text-[#F9F7F2]/82 leading-[1.6]">
              <p>{HOTEL_INFO.address}</p>
              <p className="tabular-nums text-[#F9F7F2]/65">
                Plus Code: {HOTEL_INFO.plusCode}
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums w-fit"
                >
                  Call: {HOTEL_INFO.phoneDisplay}
                </a>
                <a
                  href={HOTEL_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums w-fit"
                >
                  WhatsApp: {HOTEL_INFO.phoneDisplay}
                </a>
                <a
                  href={HOTEL_INFO.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#D6C092] hover:text-[#E8D5AC] transition-colors w-fit"
                >
                  Get Directions on Google Maps
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-14 pt-6 border-t border-[#F9F7F2]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#F9F7F2]/60">
          <p>© {year} {HOTEL_INFO.name}, Lahore, Pakistan. All rights reserved.</p>
          <p>Rates, availability &amp; cancellation terms subject to direct confirmation.</p>
        </div>
      </div>
    </footer>
  );
}

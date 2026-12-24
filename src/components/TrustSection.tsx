import { ArrowUpRight, Star } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotelData';
import { useReveal } from './useReveal';

export function TrustSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="reviews"
      ref={ref}
      className={`py-20 lg:py-24 bg-[#F9F7F2] border-y border-[#E5E0D5] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#876E3E] mb-4">
          Verified Guest Feedback
        </p>

        <div className="flex items-center justify-center gap-1.5 mb-5" aria-label="4.4 out of 5 stars">
          {[1, 2, 3, 4, 5].map((index) => {
            const isFull = index <= 4;
            return (
              <Star
                key={index}
                className={`w-5 h-5 ${
                  isFull
                    ? 'fill-[#B89B65] text-[#B89B65]'
                    : 'fill-[#B89B65]/40 text-[#B89B65]'
                }`}
                aria-hidden="true"
              />
            );
          })}
        </div>

        <p className="font-serif text-[clamp(3.25rem,6vw,4.75rem)] leading-none font-normal text-[#182C23] tabular-nums">
          {HOTEL_INFO.googleRating}
          <span className="text-[#876E3E] text-[0.55em] align-baseline ml-1">/ 5</span>
        </p>

        <h2 className="mt-4 font-serif text-[26px] sm:text-[30px] leading-[1.2] font-normal text-[#182C23]">
          Based on {HOTEL_INFO.googleReviewCount} Google reviews
        </h2>

        <p className="mt-4 text-[15px] leading-[1.7] text-[#525650] max-w-xl mx-auto">
          We prefer to let verified public ratings speak directly. Individual guest
          reviews and recent feedback can be read on Google Maps without edited
          excerpts or unverified quotes.
        </p>

        <div className="mt-8">
          <a
            href={HOTEL_INFO.googleMapsListingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 border border-[#182C23]/35 text-[#182C23] text-[13.5px] font-medium hover:bg-[#182C23] hover:text-[#F9F7F2] hover:border-[#182C23] transition-colors duration-200"
          >
            <span>View Reviews on Google Maps</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

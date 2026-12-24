import { HOTEL_IMAGES, HOTEL_INFO } from '../data/hotelData';
import { SafeImage } from './SafeImage';
import { useReveal } from './useReveal';

export function IntroSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`py-24 lg:py-32 bg-[#F9F7F2] reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Asymmetric editorial photography */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative overflow-hidden bg-[#E8E3D8] aspect-[4/3] lg:flex-1 lg:min-h-[420px]">
              <SafeImage
                src={HOTEL_IMAGES.courtyard}
                alt="Illustrative warm ivory archway and quiet sitting area with blooming white jasmine stems"
                fallbackLabel="Royal Jasmine Atmosphere"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <p className="mt-3 text-[12px] text-[#525650] italic font-serif">
              Illustrative hospitality mood — replace with verified property photography.
            </p>
          </div>

          {/* Right: Editorial story & verified fact ledger */}
          <div className="lg:col-span-6 flex flex-col justify-center lg:pl-4">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#876E3E] mb-4">
              Welcome to Lahore
            </p>

            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.15rem)] leading-[1.12] font-normal text-[#182C23]">
              A Stay Designed Around Comfort.
            </h2>

            <div className="w-14 h-px bg-[#B89B65] my-7" aria-hidden="true" />

            <p className="text-[15.5px] sm:text-[16px] leading-[1.78] text-[#1F211E]/90 max-w-prose">
              Situated on LOS Road in Samanabad Town, Royal Jasmine Hotel offers a
              calm base for travelers visiting Lahore. Thoughtful hospitality starts
              with straightforward communication, transparent stay details, and an
              inviting place to rest after navigating the city.
            </p>

            <p className="mt-5 text-[15.5px] sm:text-[16px] leading-[1.78] text-[#525650] max-w-prose">
              Because room availability, rates, and individual stay terms vary by
              date, our team encourages guests to reach out directly by phone or
              WhatsApp before arrival so every detail is confirmed with clarity.
            </p>

            {/* Hairline ledger of verified listing facts */}
            <dl className="mt-10 border-t border-[#DCD6C8] divide-y divide-[#DCD6C8]">
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                <dt className="sm:col-span-4 text-[12.5px] tracking-[0.03em] text-[#525650]">
                  Address
                </dt>
                <dd className="sm:col-span-8 text-[14px] text-[#182C23] font-medium">
                  {HOTEL_INFO.streetAddress}, {HOTEL_INFO.locality}
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                <dt className="sm:col-span-4 text-[12.5px] tracking-[0.03em] text-[#525650]">
                  Google Plus Code
                </dt>
                <dd className="sm:col-span-8 text-[14px] text-[#182C23] font-medium tabular-nums">
                  {HOTEL_INFO.plusCode}
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                <dt className="sm:col-span-4 text-[12.5px] tracking-[0.03em] text-[#525650]">
                  Guest Rating
                </dt>
                <dd className="sm:col-span-8 text-[14px] text-[#182C23] font-medium tabular-nums">
                  {HOTEL_INFO.googleRating} / 5 based on {HOTEL_INFO.googleReviewCount} Google reviews
                </dd>
              </div>
              <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 items-baseline">
                <dt className="sm:col-span-4 text-[12.5px] tracking-[0.03em] text-[#525650]">
                  Reference Offer
                </dt>
                <dd className="sm:col-span-8 text-[14px] text-[#1F211E]">
                  <span className="font-medium text-[#182C23] tabular-nums">
                    {HOTEL_INFO.referenceOffer.priceDisplay}
                  </span>{' '}
                  shown on {HOTEL_INFO.referenceOffer.source} for{' '}
                  {HOTEL_INFO.referenceOffer.dates} ({HOTEL_INFO.referenceOffer.guests})
                  <span className="block text-[12.5px] text-[#525650] mt-0.5">
                    Reference listing only — subject to date availability &amp; confirmation.
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

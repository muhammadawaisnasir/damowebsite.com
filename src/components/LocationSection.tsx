import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { HOTEL_INFO } from '../data/hotelData';
import { useReveal } from './useReveal';

export function LocationSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(HOTEL_INFO.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="location"
      ref={ref}
      className={`py-24 lg:py-32 bg-[#F2EFE7] border-t border-[#E5E0D5] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left: Location Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#876E3E] mb-4">
                Location &amp; Directions
              </p>
              <h2 className="font-serif text-[clamp(2.05rem,3.4vw,3rem)] leading-[1.12] font-normal text-[#182C23]">
                Find Your Way to Royal Jasmine Hotel.
              </h2>

              <p className="mt-5 text-[15.5px] leading-[1.72] text-[#525650]">
                Located on LOS Road near Happy Happy Shop in Samanabad Town, the hotel
                offers convenient access within Lahore for both local and visiting guests.
              </p>

              <dl className="mt-9 border-t border-[#DCD6C8] divide-y divide-[#DCD6C8] text-[14px]">
                <div className="py-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#876E3E] shrink-0 mt-1" />
                  <div>
                    <dt className="text-[12px] text-[#525650] mb-1">Street Address</dt>
                    <dd className="text-[#182C23] font-medium leading-[1.55]">
                      {HOTEL_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <span
                    className="w-4 text-center text-[#876E3E] font-serif text-[16px] leading-none shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    +
                  </span>
                  <div>
                    <dt className="text-[12px] text-[#525650] mb-1">Google Maps Plus Code</dt>
                    <dd className="text-[#182C23] font-medium tabular-nums">
                      {HOTEL_INFO.plusCode}
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#876E3E] shrink-0 mt-1" />
                  <div>
                    <dt className="text-[12px] text-[#525650] mb-1">Telephone &amp; WhatsApp</dt>
                    <dd>
                      <a
                        href={HOTEL_INFO.phoneHref}
                        className="text-[#182C23] font-medium hover:text-[#876E3E] transition-colors tabular-nums"
                      >
                        {HOTEL_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={HOTEL_INFO.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#182C23] text-[#F9F7F2] text-[13.5px] font-medium hover:bg-[#223B30] transition-colors"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#182C23]/30 text-[#182C23] text-[13.5px] font-medium hover:bg-[#E5E0D5]/70 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#182C23]" />
                    <span>Address Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Address</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Interactive Google Maps Embed */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full flex-1 min-h-[380px] lg:min-h-[460px] bg-[#E5E0D5] border border-[#DCD6C8] overflow-hidden">
              <iframe
                title="Royal Jasmine Hotel Location Map — LOS Rd, Samanabad Town, Lahore"
                src={HOTEL_INFO.googleMapsEmbedUrl}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-[12px] text-[#525650]">
              Map pin resolved for {HOTEL_INFO.address} · Plus Code {HOTEL_INFO.plusCode}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

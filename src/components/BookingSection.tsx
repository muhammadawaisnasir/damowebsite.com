import { CalendarDays, CheckCircle2, MessageCircle, Phone, Users } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { buildWhatsAppUrl, HOTEL_INFO } from '../data/hotelData';
import { useReveal } from './useReveal';

interface BookingSectionProps {
  preferredRoom: string;
}

export function BookingSection({ preferredRoom }: BookingSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  // Defaults to the reference listing date window so users immediately see relevant context
  const [checkIn, setCheckIn] = useState('2027-01-09');
  const [checkOut, setCheckOut] = useState('2027-01-10');
  const [guests, setGuests] = useState('2');
  const [roomNote, setRoomNote] = useState(preferredRoom);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preferredRoom) {
      setRoomNote(preferredRoom);
      setSubmitted(false);
    }
  }, [preferredRoom]);

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const nights = calculateNights();

  const validateDates = (): string | null => {
    if (!checkIn || !checkOut) {
      return 'Please select both a check-in and check-out date.';
    }
    const start = new Date(`${checkIn}T00:00:00`);
    const end = new Date(`${checkOut}T00:00:00`);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return 'Please enter valid check-in and check-out dates.';
    }
    if (end <= start) {
      return 'Check-out date must be after your check-in date.';
    }
    return null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationError = validateDates();
    if (validationError) {
      setError(validationError);
      setSubmitted(false);
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const inquiryMessage = [
    `Hello ${HOTEL_INFO.name}, I would like to check room availability and current rates.`,
    `Check-in: ${checkIn}`,
    `Check-out: ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
    `Guests: ${guests}`,
    roomNote ? `Inquiry preference: ${roomNote}` : '',
    'Please share available room options and confirmation details.',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section
      id="booking"
      ref={ref}
      className={`py-24 lg:py-28 bg-[#182C23] text-[#F9F7F2] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Context, direct contact, and transparent reference offer */}
          <div className="lg:col-span-5">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#D6C092] mb-4">
              Reservation Inquiry
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3rem)] leading-[1.12] font-normal text-[#F9F7F2]">
              Plan Your Stay With Direct Confirmation.
            </h2>
            <p className="mt-5 text-[15px] leading-[1.72] text-[#F9F7F2]/80">
              Select your preferred dates and guest count to prepare an availability
              inquiry. This website does not process automated reservations — our team
              confirms live availability and rates directly.
            </p>

            {/* Reference Offer Snapshot */}
            <div className="mt-9 pt-7 border-t border-[#F9F7F2]/18">
              <p className="text-[12px] tracking-[0.05em] text-[#D6C092] mb-3">
                Reference Listing Snapshot · {HOTEL_INFO.referenceOffer.source}
              </p>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-serif text-[32px] leading-none text-[#F9F7F2] tabular-nums">
                  {HOTEL_INFO.referenceOffer.priceDisplay}
                </span>
                <span className="text-[13.5px] text-[#F9F7F2]/75 tabular-nums">
                  {HOTEL_INFO.referenceOffer.dates} · {HOTEL_INFO.referenceOffer.guests}
                </span>
              </div>
              <p className="mt-3 text-[13.5px] leading-[1.6] text-[#F9F7F2]/82">
                {HOTEL_INFO.referenceOffer.shownTerms}
              </p>
              <p className="mt-2 text-[12.5px] leading-[1.55] text-[#F9F7F2]/62">
                {HOTEL_INFO.referenceOffer.disclaimer}
              </p>
            </div>

            {/* Direct Contact Channels */}
            <div className="mt-8 pt-7 border-t border-[#F9F7F2]/18 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4">
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-3 px-5 py-3 border border-[#F9F7F2]/28 text-[#F9F7F2] text-[13.5px] hover:bg-[#F9F7F2]/10 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D6C092] shrink-0" />
                <span className="tabular-nums">Call: {HOTEL_INFO.phoneDisplay}</span>
              </a>
              <a
                href={HOTEL_INFO.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 border border-[#F9F7F2]/28 text-[#F9F7F2] text-[13.5px] hover:bg-[#F9F7F2]/10 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#D6C092] shrink-0" />
                <span className="tabular-nums">WhatsApp: {HOTEL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Validated Booking Inquiry Panel */}
          <div className="lg:col-span-7 bg-[#F9F7F2] text-[#1F211E] p-7 sm:p-10">
            <h3 className="font-serif text-[28px] leading-[1.2] text-[#182C23] mb-2">
              Check Availability
            </h3>
            <p className="text-[13.5px] text-[#525650] mb-7">
              Rates and availability are subject to confirmation.
            </p>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="flex items-center gap-2 text-[12.5px] font-medium text-[#182C23] mb-2"
                  >
                    <CalendarDays className="w-3.5 h-3.5 text-[#876E3E]" />
                    <span>Check-in Date</span>
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      setError(null);
                      setSubmitted(false);
                    }}
                    className="w-full px-4 py-3 bg-white border border-[#D4CEBF] text-[14.5px] text-[#182C23] tabular-nums focus:border-[#182C23] focus:outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="flex items-center gap-2 text-[12.5px] font-medium text-[#182C23] mb-2"
                  >
                    <CalendarDays className="w-3.5 h-3.5 text-[#876E3E]" />
                    <span>Check-out Date</span>
                  </label>
                  <input
                    id="booking-checkout"
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      setError(null);
                      setSubmitted(false);
                    }}
                    className="w-full px-4 py-3 bg-white border border-[#D4CEBF] text-[14.5px] text-[#182C23] tabular-nums focus:border-[#182C23] focus:outline-none transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="flex items-center gap-2 text-[12.5px] font-medium text-[#182C23] mb-2"
                  >
                    <Users className="w-3.5 h-3.5 text-[#876E3E]" />
                    <span>Number of Guests</span>
                  </label>
                  <select
                    id="booking-guests"
                    value={guests}
                    onChange={(e) => {
                      setGuests(e.target.value);
                      setSubmitted(false);
                    }}
                    className="w-full px-4 py-3 bg-white border border-[#D4CEBF] text-[14.5px] text-[#182C23] focus:border-[#182C23] focus:outline-none transition-colors"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests (Group Inquiry)</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-room-note"
                    className="block text-[12.5px] font-medium text-[#182C23] mb-2"
                  >
                    Inquiry Note (Optional)
                  </label>
                  <input
                    id="booking-room-note"
                    type="text"
                    value={roomNote}
                    onChange={(e) => {
                      setRoomNote(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="e.g. Late arrival, family stay"
                    className="w-full px-4 py-3 bg-white border border-[#D4CEBF] text-[14.5px] text-[#182C23] placeholder:text-[#7A7E77] focus:border-[#182C23] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-[13.5px] text-[#8B261D] bg-[#F8ECEA] border border-[#E6C8C4] px-4 py-3"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <div className="text-[13px] text-[#525650] tabular-nums">
                  {nights > 0 ? (
                    <span>
                      Selected stay: <strong className="text-[#182C23]">{nights}</strong>{' '}
                      {nights === 1 ? 'night' : 'nights'} · {guests}{' '}
                      {guests === '1' ? 'guest' : 'guests'}
                    </span>
                  ) : (
                    <span>Select valid check-in and check-out dates.</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-8 py-3.5 bg-[#182C23] text-[#F9F7F2] text-[13.5px] font-medium tracking-[0.02em] whitespace-nowrap hover:bg-[#223B30] transition-colors cursor-pointer"
                >
                  Check Availability
                </button>
              </div>
            </form>

            {/* Inquiry Confirmation & Direct Contact Handoff */}
            {submitted && (
              <div
                role="status"
                aria-live="polite"
                className="mt-7 pt-7 border-t border-[#DCD6C8]"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#182C23] shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-serif text-[22px] text-[#182C23] leading-snug">
                      Inquiry Details Prepared
                    </h4>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#525650]">
                      To confirm room availability and live pricing for{' '}
                      <span className="text-[#182C23] font-medium tabular-nums">
                        {checkIn} to {checkOut}
                      </span>{' '}
                      ({guests} {guests === '1' ? 'guest' : 'guests'}), please contact Royal
                      Jasmine Hotel directly below.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(inquiryMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 bg-[#182C23] text-[#F9F7F2] text-[13px] font-medium hover:bg-[#223B30] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={HOTEL_INFO.phoneHref}
                        className="inline-flex items-center gap-2 px-5 py-3 border border-[#182C23]/30 text-[#182C23] text-[13px] font-medium hover:bg-[#ECE8DD] transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call {HOTEL_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

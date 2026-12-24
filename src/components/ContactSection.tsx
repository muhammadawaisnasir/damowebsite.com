import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { buildWhatsAppUrl, HOTEL_INFO } from '../data/hotelData';
import { useReveal } from './useReveal';

export function ContactSection() {
  const { ref, isVisible } = useReveal<HTMLElement>();

  const [fullName, setFullName] = useState('');
  const [contactDetail, setContactDetail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!contactDetail.trim()) {
      setError('Please provide a phone number or email address so we can reply.');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please include a brief message about your inquiry.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const whatsappContactText = [
    `Hello ${HOTEL_INFO.name}, my name is ${fullName.trim() || 'Guest'}.`,
    contactDetail.trim() ? `Reply contact: ${contactDetail.trim()}` : '',
    `Message: ${message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 lg:py-32 bg-[#F9F7F2] reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#876E3E] mb-4">
              Contact Royal Jasmine Hotel
            </p>
            <h2 className="font-serif text-[clamp(2.1rem,3.4vw,3rem)] leading-[1.12] font-normal text-[#182C23]">
              We Are Here to Assist With Your Stay.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.72] text-[#525650]">
              Reach out directly for current room availability, exact directions,
              pricing confirmations, or general inquiries.
            </p>

            <div className="mt-10 border-t border-[#DCD6C8] divide-y divide-[#DCD6C8]">
              <div className="py-5">
                <p className="text-[12px] text-[#525650] mb-1">Property</p>
                <p className="font-serif text-[22px] text-[#182C23]">{HOTEL_INFO.name}</p>
                <p className="mt-1 text-[14px] text-[#1F211E]/85 leading-[1.6] flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#876E3E] shrink-0 mt-1" />
                  <span>{HOTEL_INFO.address}</span>
                </p>
              </div>

              <div className="py-5 flex flex-col gap-3">
                <a
                  href={HOTEL_INFO.phoneHref}
                  className="inline-flex items-center gap-3 text-[15px] text-[#182C23] font-medium hover:text-[#876E3E] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#876E3E] shrink-0" />
                  <span>{HOTEL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={HOTEL_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[15px] text-[#182C23] font-medium hover:text-[#876E3E] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#876E3E] shrink-0" />
                  <span>WhatsApp: {HOTEL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={HOTEL_INFO.googleDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-[14.5px] text-[#4E6256] hover:text-[#182C23] transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#876E3E] shrink-0" />
                  <span>Open Directions on Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 bg-[#F2EFE7] border border-[#E2DDD0] p-7 sm:p-10">
            <h3 className="font-serif text-[28px] leading-[1.2] text-[#182C23] mb-2">
              Send an Inquiry
            </h3>
            <p className="text-[14px] text-[#525650] mb-7">
              Prepare your message below, then forward directly via WhatsApp or call us
              for the fastest response.
            </p>

            {submitted ? (
              <div role="status" aria-live="polite" className="py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#182C23] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-[24px] text-[#182C23]">
                      Thank you, {fullName.trim()}.
                    </h4>
                    <p className="mt-2 text-[14.5px] leading-[1.68] text-[#525650]">
                      Your inquiry is ready to share with the Royal Jasmine Hotel team.
                      Because this site does not store backend messages, please tap below
                      to send it directly via WhatsApp or speak with us by phone.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(whatsappContactText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#182C23] text-[#F9F7F2] text-[13.5px] font-medium hover:bg-[#223B30] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Message via WhatsApp</span>
                      </a>
                      <a
                        href={HOTEL_INFO.phoneHref}
                        className="inline-flex items-center gap-2 px-6 py-3 border border-[#182C23]/30 text-[#182C23] text-[13.5px] font-medium hover:bg-[#E5E0D5]/80 transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Call Now</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setContactDetail('');
                        setMessage('');
                      }}
                      className="mt-6 text-[13px] text-[#525650] underline underline-offset-4 hover:text-[#182C23] cursor-pointer"
                    >
                      Edit or send another inquiry
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-medium text-[#182C23] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        setError(null);
                      }}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-[#F9F7F2] border border-[#D4CEBF] text-[14.5px] text-[#182C23] placeholder:text-[#7A7E77] focus:border-[#182C23] focus:outline-none transition-colors"
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-reply"
                      className="block text-[12.5px] font-medium text-[#182C23] mb-2"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="contact-reply"
                      type="text"
                      value={contactDetail}
                      onChange={(e) => {
                        setContactDetail(e.target.value);
                        setError(null);
                      }}
                      placeholder="+92 3XX XXXXXXX or email"
                      className="w-full px-4 py-3 bg-[#F9F7F2] border border-[#D4CEBF] text-[14.5px] text-[#182C23] placeholder:text-[#7A7E77] focus:border-[#182C23] focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-medium text-[#182C23] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setError(null);
                    }}
                    placeholder="Share your intended dates, guest count, or question..."
                    className="w-full px-4 py-3 bg-[#F9F7F2] border border-[#D4CEBF] text-[14.5px] text-[#182C23] placeholder:text-[#7A7E77] focus:border-[#182C23] focus:outline-none transition-colors resize-y"
                    required
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-[13.5px] text-[#8B261D] bg-[#F8ECEA] border border-[#E6C8C4] px-4 py-3"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12.5px] text-[#525650]">
                    No automated payment or reservation is taken here.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-8 py-3.5 bg-[#182C23] text-[#F9F7F2] text-[13.5px] font-medium tracking-[0.02em] whitespace-nowrap hover:bg-[#223B30] transition-colors cursor-pointer"
                  >
                    Prepare Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
import { ROOM_SLOTS, RoomPlaceholder } from '../data/hotelData';
import { SafeImage } from './SafeImage';
import { useReveal } from './useReveal';

interface RoomsSectionProps {
  onSelectRoomInquiry: (roomTitle: string) => void;
}

export function RoomsSection({ onSelectRoomInquiry }: RoomsSectionProps) {
  const { ref, isVisible } = useReveal<HTMLElement>();

  return (
    <section
      id="rooms"
      ref={ref}
      className={`py-24 lg:py-32 bg-[#F2EFE7] border-y border-[#E5E0D5] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#DCD6C8]">
          <div className="max-w-2xl">
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#876E3E] mb-3.5">
              Rooms &amp; Accommodation
            </p>
            <h2 className="font-serif text-[clamp(2.05rem,3.4vw,3rem)] leading-[1.12] font-normal text-[#182C23]">
              Thoughtful Spaces, Prepared for Rest.
            </h2>
          </div>

          <p className="text-[14.5px] leading-[1.65] text-[#525650] max-w-md">
            Exact room categories, bed layouts, dimensions, and rates are awaiting
            owner verification. The cards below are structured editable templates —
            please inquire directly for current room options.
          </p>
        </div>

        {/* Reusable Editorial Room Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {ROOM_SLOTS.map((room: RoomPlaceholder) => (
            <article key={room.id} className="group flex flex-col bg-[#F9F7F2] border border-[#E2DDD0]">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#E8E3D8]">
                <SafeImage
                  src={room.image}
                  alt={room.imageAlt}
                  fallbackLabel={room.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <p className="text-[12px] text-[#876E3E] tracking-[0.02em]">
                  {room.slotLabel}
                </p>

                <h3 className="mt-2 font-serif text-[26px] leading-[1.2] font-medium text-[#182C23]">
                  {room.title}
                </h3>

                <p className="mt-1 text-[13px] text-[#525650] italic">
                  {room.subtitle}
                </p>

                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#1F211E]/85">
                  {room.description}
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E5E0D5] space-y-2.5 text-[13px]">
                  {room.verifiedDetails.map((detail) => (
                    <div key={detail.label} className="flex flex-col gap-0.5">
                      <dt className="text-[#525650]">{detail.label}</dt>
                      <dd className="text-[#182C23] font-medium">{detail.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-auto pt-6">
                  <p className="text-[12px] text-[#525650] mb-4 leading-[1.5]">
                    {room.imageNote}. {room.ownerNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectRoomInquiry(room.title)}
                    className="inline-flex items-center justify-between w-full px-5 py-3 border border-[#182C23]/30 text-[#182C23] text-[13px] font-medium hover:bg-[#182C23] hover:text-[#F9F7F2] hover:border-[#182C23] transition-colors duration-200 cursor-pointer"
                  >
                    <span>Inquire About Availability</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Primary CTA */}
        <div className="mt-14 pt-8 border-t border-[#DCD6C8] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-[14.5px] text-[#525650]">
            Looking for specific dates, group stays, or confirmed room amenities?
          </p>
          <button
            type="button"
            onClick={() => onSelectRoomInquiry('General Room Availability')}
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#182C23] text-[#F9F7F2] text-[13.5px] font-medium tracking-[0.02em] whitespace-nowrap hover:bg-[#223B30] transition-colors duration-200 cursor-pointer"
          >
            <span>Contact Us for Room Availability</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

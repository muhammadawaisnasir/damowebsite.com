/**
 * Editable Property Configuration for Royal Jasmine Hotel
 * ---------------------------------------------------------------------------
 * Update the fields below whenever verified room categories, official hotel
 * photographs, confirmed amenities, or updated Google Maps links are ready.
 * Avoid publishing unverified facilities, prices, or room sizes as facts.
 */

import heroRoyalSuiteImg from '../assets/images/hero_royal_suite_1798102717982.jpg';
import heroLobbyImg from '../assets/images/hero_hotel_interior_1798102335795.jpg';
import courtyardImg from '../assets/images/intro_jasmine_courtyard_1798102337010.jpg';
import roomPrimaryImg from '../assets/images/room_suite_primary_1798102338251.jpg';
import roomTwinImg from '../assets/images/room_twin_calm_1798102337953.jpg';
import corridorImg from '../assets/images/interior_corridor_light_1798102336743.jpg';
import exteriorEveningImg from '../assets/images/exterior_facade_evening_1798102340268.jpg';

export const HOTEL_IMAGES = {
  heroRoyalSuite: heroRoyalSuiteImg,
  heroLobby: heroLobbyImg,
  courtyard: courtyardImg,
  roomPrimary: roomPrimaryImg,
  roomTwin: roomTwinImg,
  corridor: corridorImg,
  exteriorEvening: exteriorEveningImg,
} as const;

export const HOTEL_INFO = {
  name: 'Royal Jasmine Hotel',
  shortName: 'Royal Jasmine',
  category: 'Hotel',
  city: 'Lahore, Pakistan',
  neighborhood: 'Samanabad Town',
  address: 'LOS Rd, near Happy Happy Shop, Samanabad Town, Lahore, 54000, Pakistan',
  streetAddress: 'LOS Rd, near Happy Happy Shop',
  locality: 'Samanabad Town, Lahore 54000, Pakistan',
  phoneDisplay: '+92 328 4202300',
  phoneHref: 'tel:+923284202300',
  whatsappNumber: '923284202300',
  whatsappBaseUrl: 'https://wa.me/923284202300',
  plusCode: 'G8V5+59 Lahore, Pakistan',
  googleRating: '4.4',
  googleReviewCount: 51,
  // Replace with the exact verified Google Maps place / review URL when available
  googleMapsListingUrl:
    'https://www.google.com/maps/search/?api=1&query=Royal+Jasmine+Hotel+LOS+Rd+Samanabad+Town+Lahore+Pakistan',
  googleDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=G8V5%2B59+Lahore,+Pakistan',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Royal+Jasmine+Hotel,+LOS+Rd,+Samanabad+Town,+Lahore,+54000,+Pakistan&t=&z=16&ie=UTF8&iwloc=&output=embed',
  referenceOffer: {
    priceDisplay: 'PKR 3,225',
    dates: 'January 9–10, 2027',
    guests: '2 guests',
    source: 'Agoda',
    shownTerms: 'Free cancellation and free Wi-Fi were shown for the displayed offer.',
    disclaimer:
      'Reference listing only — not a permanent or guaranteed rate. Availability, rates, and cancellation terms vary by selected dates and must be confirmed directly.',
  },
} as const;

export interface RoomPlaceholder {
  id: string;
  slotLabel: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  imageNote: string;
  verifiedDetails: {
    label: string;
    value: string;
  }[];
  ownerNote: string;
}

/**
 * Editable Room Slots
 * Actual room categories, bed counts, room sizes, and rates have not been
 * supplied yet. These entries are structured templates ready for the owner
 * to replace with verified property details.
 */
export const ROOM_SLOTS: RoomPlaceholder[] = [
  {
    id: 'room-slot-01',
    slotLabel: 'Room Entry 01 · Editable Template',
    title: 'Primary Room Category',
    subtitle: 'Title to be confirmed by property owner',
    description:
      'A calm, well-proportioned room listing ready to be updated with your official room name, exact bed setup, floor area, and confirmed in-room essentials.',
    image: HOTEL_IMAGES.roomPrimary,
    imageAlt: 'Illustrative serene double guest room interior with crisp white linens and walnut bed frame',
    imageNote: 'Illustrative interior — replace with actual room photograph',
    verifiedDetails: [
      { label: 'Capacity & Beds', value: 'Add verified guest count & bedding' },
      { label: 'Room Size & View', value: 'Add confirmed dimensions if available' },
      { label: 'Rate & Terms', value: 'Confirm directly for selected dates' },
    ],
    ownerNote: 'Owner update pending: exact room category, amenities, and seasonal pricing.',
  },
  {
    id: 'room-slot-02',
    slotLabel: 'Room Entry 02 · Editable Template',
    title: 'Secondary Room Category',
    subtitle: 'Title to be confirmed by property owner',
    description:
      'Reserved slot for an additional verified accommodation option, such as a twin or alternate guest layout. Update copy and photos once confirmed.',
    image: HOTEL_IMAGES.roomTwin,
    imageAlt: 'Illustrative twin guest room interior with two neatly dressed single beds and timber paneling',
    imageNote: 'Illustrative interior — replace with actual room photograph',
    verifiedDetails: [
      { label: 'Capacity & Beds', value: 'Add verified guest count & bedding' },
      { label: 'Room Size & View', value: 'Add confirmed dimensions if available' },
      { label: 'Rate & Terms', value: 'Confirm directly for selected dates' },
    ],
    ownerNote: 'Owner update pending: confirm whether twin or alternate configuration is offered.',
  },
  {
    id: 'room-slot-03',
    slotLabel: 'Room Entry 03 · Editable Template',
    title: 'Additional Room Option',
    subtitle: 'Optional listing for owner expansion',
    description:
      'An optional third showcase entry designed to hold verified details for any additional room category, extended-stay option, or family configuration if offered.',
    image: HOTEL_IMAGES.corridor,
    imageAlt: 'Illustrative calm boutique hotel corridor with warm plaster walls and walnut doors',
    imageNote: 'Illustrative view — replace with actual room photograph',
    verifiedDetails: [
      { label: 'Capacity & Beds', value: 'Add verified guest count & bedding' },
      { label: 'Room Size & View', value: 'Add confirmed dimensions if available' },
      { label: 'Rate & Terms', value: 'Confirm directly for selected dates' },
    ],
    ownerNote: 'Owner update pending: hide or populate with confirmed room category.',
  },
];

export type GalleryCategory = 'All' | 'Exterior' | 'Rooms' | 'Interiors' | 'Hotel Views';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  caption: string;
  src: string;
  alt: string;
  aspectClass: string;
  spanClass: string;
  figureCode: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Exterior',
  'Rooms',
  'Interiors',
  'Hotel Views',
];

/**
 * Editable Photo Gallery
 * Replace src paths with verified Royal Jasmine Hotel photographs prior to launch.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-exterior-1',
    category: 'Exterior',
    title: 'Evening Entrance Mood',
    caption: 'Illustrative exterior placeholder — replace with verified facade photography of Royal Jasmine Hotel.',
    src: HOTEL_IMAGES.exteriorEvening,
    alt: 'Illustrative boutique hotel exterior entrance at dusk with warm interior light',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-7',
    figureCode: 'Fig. 01',
  },
  {
    id: 'gal-interiors-1',
    category: 'Interiors',
    title: 'Arrival Lounge Palette',
    caption: 'Illustrative interior placeholder — replace with verified reception or lounge photographs.',
    src: HOTEL_IMAGES.heroLobby,
    alt: 'Illustrative sunlit boutique hotel lobby lounge with linen sofa and jasmine stems',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-5',
    figureCode: 'Fig. 02',
  },
  {
    id: 'gal-rooms-1',
    category: 'Rooms',
    title: 'Primary Guest Room Slot',
    caption: 'Illustrative bedroom placeholder — replace with official room photography.',
    src: HOTEL_IMAGES.roomPrimary,
    alt: 'Illustrative double bedroom with crisp white cotton linens and sage wool throw',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
    figureCode: 'Fig. 03',
  },
  {
    id: 'gal-rooms-2',
    category: 'Rooms',
    title: 'Twin Guest Room Slot',
    caption: 'Illustrative bedroom placeholder — replace with verified twin or alternate room photo.',
    src: HOTEL_IMAGES.roomTwin,
    alt: 'Illustrative twin bedroom with warm dark timber headboard and natural daylight',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
    figureCode: 'Fig. 04',
  },
  {
    id: 'gal-views-1',
    category: 'Hotel Views',
    title: 'Courtyard & Jasmine Detail',
    caption: 'Illustrative hospitality mood — replace with verified property views when available.',
    src: HOTEL_IMAGES.courtyard,
    alt: 'Illustrative stone archway and sunlit sitting corner with white jasmine stems',
    aspectClass: 'aspect-[4/3]',
    spanClass: 'md:col-span-4',
    figureCode: 'Fig. 05',
  },
  {
    id: 'gal-interiors-2',
    category: 'Interiors',
    title: 'Corridor & Timber Details',
    caption: 'Illustrative hallway placeholder — replace with verified interior corridor photography.',
    src: HOTEL_IMAGES.corridor,
    alt: 'Illustrative calm hotel corridor with forest green trim and walnut doors',
    aspectClass: 'aspect-[16/9]',
    spanClass: 'md:col-span-12',
    figureCode: 'Fig. 06',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
] as const;

export function buildWhatsAppUrl(message: string): string {
  return `${HOTEL_INFO.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

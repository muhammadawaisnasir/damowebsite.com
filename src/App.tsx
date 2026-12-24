import { useCallback, useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { RoomsSection } from './components/RoomsSection';
import { TrustSection } from './components/TrustSection';

export default function App() {
  const [preferredRoom, setPreferredRoom] = useState('');

  const scrollToBooking = useCallback((roomPreference?: string) => {
    if (roomPreference) {
      setPreferredRoom(roomPreference);
    }
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F9F7F2] text-[#1F211E] flex flex-col">
      <Navbar onBookClick={() => scrollToBooking()} />

      <main className="flex-1">
        <HeroSection onBookClick={() => scrollToBooking()} />
        <IntroSection />
        <RoomsSection onSelectRoomInquiry={(title) => scrollToBooking(title)} />
        <BookingSection preferredRoom={preferredRoom} />
        <GallerySection />
        <LocationSection />
        <TrustSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

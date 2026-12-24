import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategory,
  GalleryItem,
} from '../data/hotelData';
import { SafeImage } from './SafeImage';
import { useReveal } from './useReveal';

export function GallerySection() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((current) => {
      if (current === null) return null;
      return (current + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      ref={ref}
      className={`py-24 lg:py-32 bg-[#F9F7F2] reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCD6C8]">
          <div>
            <p className="text-[12.5px] font-medium tracking-[0.06em] text-[#876E3E] mb-3.5">
              Photo Gallery
            </p>
            <h2 className="font-serif text-[clamp(2.05rem,3.4vw,3rem)] leading-[1.12] font-normal text-[#182C23]">
              A Glimpse Into the Atmosphere.
            </h2>
            <p className="mt-3 text-[13.5px] text-[#525650] max-w-xl">
              Illustrative hospitality placeholders are shown below. Replace these slots
              in <code className="text-[12.5px] text-[#182C23]">hotelData.ts</code> with
              verified photographs of Royal Jasmine Hotel prior to launch.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative pb-1.5 text-[13.5px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#182C23] after:content-[\'\'] after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#876E3E]'
                      : 'text-[#525650] hover:text-[#182C23]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {filteredItems.map((item, idx) => (
            <figure
              key={item.id}
              className={`group flex flex-col ${
                activeCategory === 'All' ? item.spanClass : 'md:col-span-6'
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`View ${item.title} in fullscreen gallery`}
                className={`relative w-full overflow-hidden bg-[#E8E3D8] text-left cursor-pointer ${
                  activeCategory === 'All' ? item.aspectClass : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[#101C16]/0 group-hover:bg-[#101C16]/25 transition-colors duration-300 flex items-end justify-end p-4">
                  <span className="inline-flex items-center justify-center w-9 h-9 bg-[#F9F7F2]/92 text-[#182C23] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <Expand className="w-4 h-4" />
                  </span>
                </div>
              </button>

              <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-[13px]">
                <span className="font-serif text-[19px] text-[#182C23]">
                  {item.title}
                </span>
                <span className="text-[12px] text-[#525650] tabular-nums">
                  {item.figureCode} · {item.category}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Smooth Keyboard-Accessible Lightbox */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.title}
          className="fixed inset-0 z-50 bg-[#0E1813]/94 flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top controls */}
            <div className="flex items-center justify-between text-[#F9F7F2] mb-4">
              <div className="text-[13px] text-[#F9F7F2]/75 tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length} · {currentItem.category}
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="inline-flex items-center justify-center w-10 h-10 text-[#F9F7F2]/90 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Image */}
            <div className="relative bg-[#182C23] overflow-hidden flex items-center justify-center">
              <SafeImage
                src={currentItem.src}
                alt={currentItem.alt}
                fallbackLabel={currentItem.title}
                className="w-full max-h-[68vh] object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#101C16]/75 text-[#F9F7F2] hover:bg-[#101C16] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#101C16]/75 text-[#F9F7F2] hover:bg-[#101C16] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="mt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[#F9F7F2]">
              <h3 className="font-serif text-[24px] font-normal">{currentItem.title}</h3>
              <p className="text-[13px] text-[#F9F7F2]/75 sm:max-w-lg sm:text-right">
                {currentItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

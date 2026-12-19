import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  GALLERY_TABS,
  type GalleryCategory,
} from '../data/salonData';
import { SalonImage } from './SalonImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || visibleItems.length === 0) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <section id="gallery" className="py-section-sm md:py-section-lg border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              Craftsmanship in Focus
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              Our Gallery
            </h2>
          </div>

          <div role="tablist" aria-label="Gallery categories" className="flex flex-wrap items-center gap-gutter-sm">
            {GALLERY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={
                    isActive
                      ? 'px-gutter-md py-gutter-xs rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0'
                      : 'px-gutter-md py-gutter-xs rounded-sm border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface-variant font-label text-label-md uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:border-gold-accent hover:text-pure-white cursor-pointer whitespace-nowrap shrink-0'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              className="group relative rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low transition-colors duration-state-change ease-state-change hover:border-gold-accent"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent cursor-pointer"
                aria-label={`View ${item.title} in full screen`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-dark-surface-container-high">
                  <SalonImage
                    src={item.image}
                    alt={item.alt}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                </div>
                <figcaption className="p-gutter-md flex items-center justify-between gap-gutter-sm border-t border-dark-outline-variant">
                  <span className="font-title text-title-md text-pure-white truncate">
                    {item.title}
                  </span>
                  <span className="font-label text-label-md text-dark-primary uppercase shrink-0">
                    {item.label}
                  </span>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-surface-container-lowest/95 backdrop-blur-sm p-gutter-md md:p-gutter-xl"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low flex flex-col"
          >
            <div className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-dark-outline-variant">
              <div className="flex items-center gap-gutter-md min-w-0">
                <h3 className="font-headline text-title-lg text-pure-white truncate">
                  {activeItem.title}
                </h3>
                <span className="font-label text-label-md text-dark-primary uppercase shrink-0">
                  {activeItem.label}
                </span>
              </div>
              <div className="flex items-center gap-gutter-md shrink-0">
                <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-dark-outline-variant text-dark-on-surface hover:border-gold-accent hover:text-dark-primary transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative bg-dark-surface-container-lowest flex items-center justify-center max-h-[72vh] overflow-hidden">
              <SalonImage
                src={activeItem.image}
                alt={activeItem.alt}
                loading="eager"
                fallbackLabel={activeItem.title}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous photo"
                    className="absolute left-gutter-md top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-sm border border-dark-outline-variant bg-dark-surface-container-lowest/85 text-pure-white hover:border-gold-accent hover:text-dark-primary transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-gutter-md top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-sm border border-dark-outline-variant bg-dark-surface-container-lowest/85 text-pure-white hover:border-gold-accent hover:text-dark-primary transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-gutter-lg py-gutter-md border-t border-dark-outline-variant">
              <p className="font-body text-body-sm text-dark-on-surface-variant">{activeItem.alt}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

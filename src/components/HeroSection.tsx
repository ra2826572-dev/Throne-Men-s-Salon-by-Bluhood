import { Clock, Star } from 'lucide-react';
import { HERO_MEDIA, SALON_INFO } from '../data/salonData';
import { SalonImage } from './SalonImage';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-dark-surface-container-lowest border-b border-dark-outline-variant"
    >
      <div className="absolute inset-0">
        <SalonImage
          src={HERO_MEDIA.image}
          alt={HERO_MEDIA.alt}
          loading="eager"
          fallbackLabel="Throne Men's Salon"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-surface-container-lowest via-dark-surface/90 to-dark-surface/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface-container-lowest/60" />
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-lg py-section-lg md:py-28 lg:py-36">
        <div className="max-w-2xl flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-md">
            <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-low/90 border border-gold-accent">
              <Star className="w-4 h-4 text-dark-primary fill-dark-primary shrink-0" aria-hidden="true" />
              <span className="font-mono text-mono-md text-pure-white tabular-nums">
                {SALON_INFO.rating}/5
              </span>
              <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
                ({SALON_INFO.reviewCount} Reviews)
              </span>
            </div>

            <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-low/90 border border-dark-outline-variant">
              <Clock className="w-4 h-4 text-success shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm text-pure-white">{SALON_INFO.hoursStatus}</span>
            </div>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-pure-white tracking-tight text-balance">
            YOUR STYLE. YOUR IDENTITY.
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
            Experience Premium Men&apos;s Grooming at Throne. Precision haircuts, bespoke beard
            architecture, and restorative care in the heart of Faisalabad.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent whitespace-nowrap shrink-0"
            >
              Book Appointment
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm border border-gold-accent bg-dark-surface-container-lowest/70 text-dark-primary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-dark-secondary-container active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent whitespace-nowrap shrink-0"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

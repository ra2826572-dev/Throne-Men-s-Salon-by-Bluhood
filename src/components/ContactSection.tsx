import { ArrowRight, MapPin, MessageCircle, Navigation, Phone, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export function ContactSection() {
  return (
    <section id="contact" className="py-section-sm md:py-section-lg bg-dark-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              Visit The Salon
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              {SALON_INFO.name}
            </h2>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <div className="inline-flex items-center gap-gutter-xs">
                <span className="font-mono text-mono-md text-pure-white tabular-nums">
                  {SALON_INFO.rating}
                </span>
                <Star className="w-4 h-4 text-dark-primary fill-dark-primary" aria-hidden="true" />
                <span className="font-body text-body-sm text-dark-on-surface-variant tabular-nums">
                  ({SALON_INFO.reviewCount} Reviews)
                </span>
              </div>
              <span className="text-dark-outline" aria-hidden="true">
                ·
              </span>
              <span className="font-body text-body-sm text-success">{SALON_INFO.hoursStatus}</span>
            </div>

            <div className="flex flex-col gap-gutter-md pt-gutter-sm">
              <div className="flex items-start gap-gutter-md">
                <MapPin className="w-5 h-5 text-dark-primary shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-body text-body-md text-dark-on-surface">{SALON_INFO.address}</p>
              </div>

              <div className="flex items-center gap-gutter-md">
                <Phone className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
                <a
                  href={SALON_INFO.phoneHref}
                  className="font-mono text-mono-md text-pure-white hover:text-dark-primary tabular-nums transition-colors"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
            <a
              href={SALON_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <a
              href={SALON_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm border border-gold-accent text-dark-primary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-dark-secondary-container whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm border border-dark-outline-variant bg-dark-surface-container-lowest text-dark-on-surface font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:border-gold-accent hover:text-dark-primary whitespace-nowrap shrink-0"
            >
              <Navigation className="w-4 h-4 text-dark-primary" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low flex flex-col justify-between min-h-[340px]">
          <svg
            className="absolute inset-0 w-full h-full opacity-40"
            viewBox="0 0 600 400"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <path d="M0 110H600M0 220H600M0 320H600" stroke="#4D4635" strokeWidth="2" />
            <path d="M120 0V400M280 0V400M450 0V400" stroke="#4D4635" strokeWidth="2" />
            <path d="M40 380L560 40" stroke="#D4AF37" strokeWidth="3.5" strokeOpacity="0.7" />
            <rect
              x="295"
              y="135"
              width="130"
              height="70"
              rx="4"
              stroke="#99907C"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>

          <div className="relative p-gutter-lg flex items-center justify-between gap-gutter-md">
            <span className="px-gutter-md py-gutter-xs rounded-sm bg-dark-surface-container-lowest/90 border border-dark-outline-variant font-label text-label-md uppercase tracking-wider text-pure-white">
              Google Maps · {SALON_INFO.city}
            </span>
            <span className="font-mono text-mono-md text-dark-primary tabular-nums">
              {SALON_INFO.postalCode}
            </span>
          </div>

          <div className="relative self-center flex flex-col items-center gap-gutter-xs my-auto px-gutter-md">
            <div className="w-12 h-12 rounded-full bg-dark-primary text-dark-on-primary flex items-center justify-center border-2 border-pure-white">
              <MapPin className="w-6 h-6" aria-hidden="true" />
            </div>
            <span className="px-gutter-md py-gutter-xs rounded-sm bg-dark-surface-container-lowest/95 border border-gold-accent font-title text-title-md text-pure-white text-center">
              {SALON_INFO.name}
            </span>
          </div>

          <div className="relative p-gutter-lg bg-dark-surface-container-lowest/90 border-t border-dark-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
            <span className="font-body text-body-sm text-dark-on-surface-variant">
              {SALON_INFO.shortAddress}
            </span>
            <a
              href={SALON_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase tracking-wider text-dark-primary hover:underline whitespace-nowrap shrink-0"
            >
              <span>Open in Maps</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Award, Baby, Scissors, Smile, Sparkles } from 'lucide-react';
import { ABOUT_MEDIA, ABOUT_PILLARS, type PillarItem } from '../data/salonData';
import { SalonImage } from './SalonImage';

function PillarIcon({ icon }: { icon: PillarItem['icon'] }) {
  const iconClass = 'w-5 h-5 text-dark-primary shrink-0 mt-0.5';
  switch (icon) {
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={iconClass} aria-hidden="true" />;
    case 'smile':
      return <Smile className={iconClass} aria-hidden="true" />;
    case 'baby':
      return <Baby className={iconClass} aria-hidden="true" />;
    case 'award':
      return <Award className={iconClass} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="py-section-sm md:py-section-lg border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <div className="relative rounded-md overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low aspect-[4/3]">
            <SalonImage
              src={ABOUT_MEDIA.image}
              alt={ABOUT_MEDIA.alt}
              fallbackLabel="Main Grooming Hall"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              About Our Salon
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Welcome to Throne Men&apos;s Salon
            </h2>
            <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
              Throne Men&apos;s Salon by Bluhood is dedicated to providing premium men&apos;s grooming
              services with professional artists, skilled barbers and exceptional customer care.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
            {ABOUT_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex items-start gap-gutter-md p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-gold-accent/60"
              >
                <PillarIcon icon={pillar.icon} />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-pure-white">{pillar.title}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

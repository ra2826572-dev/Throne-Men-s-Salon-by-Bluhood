import { SALON_SERVICES } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const regularServices = SALON_SERVICES.filter((service) => !service.featured);
  const featuredServices = SALON_SERVICES.filter((service) => service.featured);

  return (
    <section
      id="services"
      className="py-section-sm md:py-section-lg bg-dark-surface-container-lowest border-b border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              Tailored Grooming Menu
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              Our Services
            </h2>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-md">
            Select any service below to pre-fill your appointment request with our Faisalabad
            grooming team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {regularServices.map((service) => (
            <article
              key={service.id}
              className="group h-full flex flex-col justify-between rounded-md overflow-hidden bg-dark-surface-container-low border border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-gold-accent"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-dark-surface-container-high">
                <SalonImage
                  src={service.image}
                  alt={service.alt}
                  fallbackLabel={service.title}
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-1 justify-between gap-gutter-md p-gutter-lg">
                <header className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-pure-white">{service.title}</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </header>
                <footer className="pt-gutter-sm">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-sm border border-gold-accent bg-transparent text-dark-primary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-dark-primary hover:text-dark-on-primary cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent"
                  >
                    Book Now
                  </button>
                </footer>
              </div>
            </article>
          ))}

          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="group md:col-span-2 lg:col-span-3 grid grid-cols-1 md:grid-cols-12 rounded-md overflow-hidden bg-dark-surface-container-low border border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-gold-accent"
            >
              <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:min-h-[280px] overflow-hidden bg-dark-surface-container-high">
                <SalonImage
                  src={service.image}
                  alt={service.alt}
                  fallbackLabel={service.title}
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="md:col-span-7 flex flex-col justify-center gap-gutter-md p-gutter-lg md:p-gutter-xl">
                <header className="flex flex-col gap-gutter-xs">
                  {service.kicker && (
                    <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
                      {service.kicker}
                    </span>
                  )}
                  <h3 className="font-headline text-headline-md text-pure-white">{service.title}</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                    {service.description}
                  </p>
                </header>
                <footer className="pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-sm rounded-sm border border-gold-accent bg-transparent text-dark-primary font-label text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-dark-primary hover:text-dark-on-primary cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent whitespace-nowrap shrink-0"
                  >
                    Book Now
                  </button>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

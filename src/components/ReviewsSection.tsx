import {
  Award,
  Baby,
  BadgeCheck,
  Scissors,
  Smile,
  Sparkles,
  Star,
  StarHalf,
} from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  SALON_INFO,
  WHY_CHOOSE_US,
  type PillarItem,
} from '../data/salonData';

function FeatureIcon({ icon }: { icon: PillarItem['icon'] }) {
  const iconClass = 'w-6 h-6 text-dark-primary shrink-0';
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

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="py-section-sm md:py-section-lg bg-dark-surface-container-lowest border-b border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg p-gutter-lg md:p-gutter-xl rounded-md bg-dark-surface-container-low border border-gold-accent">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              Client Testimonials
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white">
              Customer Reviews
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg">
            <div className="flex flex-col">
              <div className="flex items-center gap-gutter-sm">
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white tabular-nums">
                  {SALON_INFO.rating}/5
                </span>
                <div
                  className="flex items-center gap-gutter-xs text-dark-primary"
                  aria-label={`${SALON_INFO.rating} out of 5 stars`}
                >
                  <Star className="w-5 h-5 fill-dark-primary" aria-hidden="true" />
                  <Star className="w-5 h-5 fill-dark-primary" aria-hidden="true" />
                  <Star className="w-5 h-5 fill-dark-primary" aria-hidden="true" />
                  <Star className="w-5 h-5 fill-dark-primary" aria-hidden="true" />
                  <StarHalf className="w-5 h-5 fill-dark-primary" aria-hidden="true" />
                </div>
              </div>
              <span className="font-mono text-mono-md text-dark-on-surface-variant tabular-nums">
                Based on {SALON_INFO.reviewCount} Reviews
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className={`h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container-low border ${
                review.featured ? 'border-gold-accent' : 'border-dark-outline-variant'
              }`}
            >
              <div className="flex flex-col gap-gutter-md">
                <div
                  className="flex items-center gap-gutter-xs text-dark-primary"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-dark-primary" aria-hidden="true" />
                  ))}
                </div>
                <p
                  className={`font-body ${
                    review.featured ? 'text-body-lg text-pure-white' : 'text-body-md text-dark-on-surface'
                  }`}
                >
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <header className="flex items-center justify-between gap-gutter-sm pt-gutter-md border-t border-dark-outline-variant">
                <div>
                  <h3 className="font-title text-title-md text-pure-white">{review.author}</h3>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {review.source}
                  </p>
                </div>
                <BadgeCheck className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
              </header>
            </article>
          ))}
        </div>

        <div className="pt-gutter-lg border-t border-dark-outline-variant flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              The Throne Standard
            </span>
            <h2 className="font-headline text-headline-md text-pure-white">Why Choose Us</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md">
            {WHY_CHOOSE_US.map((item, index) => (
              <div
                key={item.id}
                className={`flex flex-col gap-gutter-sm p-gutter-md rounded-md bg-dark-surface-container-low border border-dark-outline-variant transition-colors duration-state-change ease-state-change hover:border-gold-accent/60 ${
                  index === WHY_CHOOSE_US.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <FeatureIcon icon={item.icon} />
                <h3 className="font-title text-title-md text-pure-white">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

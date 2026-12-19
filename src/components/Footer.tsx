import { MessageCircle } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SALON_INFO, SALON_SERVICES } from '../data/salonData';

const QUICK_LINKS = [
  { href: '#about', label: 'About Our Salon' },
  { href: '#services', label: 'Our Services' },
  { href: '#gallery', label: 'Our Gallery' },
  { href: '#reviews', label: 'Customer Reviews' },
  { href: '#booking', label: 'Book Appointment' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg py-section-sm grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-md">
          <div className="flex items-center gap-gutter-sm">
            <BrandMark className="w-8 h-8 text-dark-primary shrink-0" />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-pure-white">
                Throne Men&apos;s Salon
              </span>
              <span className="font-label text-label-md text-dark-primary uppercase tracking-widest">
                {SALON_INFO.subtitle}
              </span>
            </div>
          </div>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Luxury men&apos;s grooming, precision barbering, and restorative hair care in
            Faisalabad.
          </p>
          <div className="flex items-center gap-gutter-sm pt-gutter-xs">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-sm border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-gold-accent hover:text-dark-primary transition-colors"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-sm border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-gold-accent hover:text-dark-primary transition-colors"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href={SALON_INFO.whatsappBase}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-sm border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:border-gold-accent hover:text-dark-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md uppercase tracking-widest text-dark-primary">
            Quick Links
          </h3>
          <nav aria-label="Footer Navigation" className="flex flex-col gap-gutter-xs">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-body-sm text-dark-on-surface-variant hover:text-pure-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md uppercase tracking-widest text-dark-primary">
            Services
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-dark-on-surface-variant">
            {SALON_SERVICES.map((service) => (
              <li key={service.id}>
                <a href="#services" className="hover:text-pure-white transition-colors">
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <h3 className="font-label text-label-md uppercase tracking-widest text-dark-primary">
            Contact Info
          </h3>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            {SALON_INFO.address}
          </p>
          <a
            href={SALON_INFO.phoneHref}
            className="font-mono text-mono-md text-pure-white hover:text-dark-primary tabular-nums transition-colors"
          >
            {SALON_INFO.phoneDisplay}
          </a>
          <span className="font-body text-body-sm text-success">{SALON_INFO.hoursStatus}</span>
        </div>
      </div>

      <div className="border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            Copyright © 2026 {SALON_INFO.name}
          </p>
          <p className="font-body text-body-sm text-dark-on-surface-variant">
            {SALON_INFO.region}
          </p>
        </div>
      </div>
    </footer>
  );
}

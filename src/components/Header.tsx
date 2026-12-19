import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SALON_INFO } from '../data/salonData';

const NAV_LINKS = [
  { href: '#about', label: 'About', mobileLabel: 'About Our Salon' },
  { href: '#services', label: 'Services', mobileLabel: 'Our Services' },
  { href: '#gallery', label: 'Gallery', mobileLabel: 'Gallery' },
  { href: '#reviews', label: 'Reviews', mobileLabel: 'Customer Reviews' },
  { href: '#contact', label: 'Contact', mobileLabel: 'Contact & Location' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-dark-outline-variant bg-dark-surface-container-lowest/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm group focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent rounded-sm shrink-0"
        >
          <BrandMark className="w-9 h-9 text-dark-primary shrink-0 transition-transform duration-state-change ease-state-change group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-pure-white tracking-wider leading-none whitespace-nowrap">
              {SALON_INFO.shortName}
            </span>
            <span className="font-label text-label-md text-dark-primary uppercase tracking-widest leading-tight whitespace-nowrap">
              {SALON_INFO.subtitle}
            </span>
          </div>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-dark-on-surface-variant hover:text-dark-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#booking"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent whitespace-nowrap shrink-0"
          >
            Book Appointment
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-dark-outline-variant bg-dark-surface-container-low text-dark-on-surface transition-colors duration-state-change ease-state-change hover:border-gold-accent hover:text-dark-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-gutter-md">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="font-label text-label-lg text-dark-on-surface hover:text-dark-primary py-gutter-xs transition-colors"
              >
                {link.mobileLabel}
              </a>
            ))}
            <a
              href="#booking"
              onClick={closeMenu}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-gutter-md rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity"
            >
              Book Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

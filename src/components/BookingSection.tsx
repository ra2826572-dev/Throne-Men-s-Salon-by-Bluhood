import { type FormEvent, type RefObject, useEffect, useState } from 'react';
import { CheckCircle2, Clock, Phone, Trash2 } from 'lucide-react';
import {
  BARBER_OPTIONS,
  SALON_INFO,
  SALON_SERVICES,
  TIME_SLOTS,
  type BookingRecord,
} from '../data/salonData';

const STORAGE_KEY = 'throne_salon_bookings_v1';

function getTodayDateString(): string {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

function loadSavedBookings(): BookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

interface BookingSectionProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

export function BookingSection({
  selectedService,
  onServiceChange,
  nameInputRef,
}: BookingSectionProps) {
  const todayStr = getTodayDateString();
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [barber, setBarber] = useState(BARBER_OPTIONS[0]);
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('06:00 PM');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [savedBookings, setSavedBookings] = useState<BookingRecord[]>([]);

  useEffect(() => {
    setSavedBookings(loadSavedBookings());
  }, []);

  const persistBookings = (next: BookingRecord[]) => {
    setSavedBookings(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedPhone = phoneNumber.trim();

    if (!trimmedName || !trimmedPhone) {
      setErrorMessage('Please enter your name and phone number to confirm your appointment.');
      return;
    }

    setErrorMessage(null);

    const record: BookingRecord = {
      id: `${Date.now()}`,
      customerName: trimmedName,
      phoneNumber: trimmedPhone,
      service: selectedService,
      barber,
      date: date || todayStr,
      time,
      createdAt: new Date().toISOString(),
    };

    setConfirmedBooking(record);
    const updated = [record, ...savedBookings].slice(0, 5);
    persistBookings(updated);
  };

  const handleReset = () => {
    setConfirmedBooking(null);
    setCustomerName('');
    setPhoneNumber('');
    setErrorMessage(null);
  };

  const handleRemoveSaved = (id: string) => {
    persistBookings(savedBookings.filter((b) => b.id !== id));
  };

  const whatsappHref = confirmedBooking
    ? `${SALON_INFO.whatsappBase}?text=${encodeURIComponent(
        `Hello ${SALON_INFO.name}, I would like to confirm my appointment:\n` +
          `Name: ${confirmedBooking.customerName}\n` +
          `Phone: ${confirmedBooking.phoneNumber}\n` +
          `Service: ${confirmedBooking.service}\n` +
          `Barber: ${confirmedBooking.barber}\n` +
          `Date: ${confirmedBooking.date}\n` +
          `Time: ${confirmedBooking.time}`
      )}`
    : SALON_INFO.whatsappBase;

  return (
    <section id="booking" className="py-section-sm md:py-section-lg border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase tracking-widest text-dark-primary">
              Reserve Your Chair
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-pure-white text-balance">
              Book Your Appointment
            </h2>
            <p className="font-body text-body-md text-dark-on-surface-variant text-pretty">
              Skip the wait. Choose your preferred grooming service, artist, and time slot—open daily
              until 12 AM in Faisalabad.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
            <div className="flex items-center gap-gutter-md">
              <Clock className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-title-md text-pure-white">{SALON_INFO.hoursStatus}</p>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Late-night appointments welcome
                </p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-md">
              <Phone className="w-5 h-5 text-dark-primary shrink-0" aria-hidden="true" />
              <div>
                <a
                  href={SALON_INFO.phoneHref}
                  className="font-mono text-mono-md text-pure-white hover:text-dark-primary tabular-nums transition-colors"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
                <p className="font-body text-body-sm text-dark-on-surface-variant">
                  Direct salon desk &amp; WhatsApp
                </p>
              </div>
            </div>
          </div>

          {savedBookings.length > 0 && (
            <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
              <span className="font-label text-label-md uppercase tracking-widest text-dark-on-surface-variant">
                Your Recent Requests
              </span>
              <div className="flex flex-col divide-y divide-dark-outline-variant border border-dark-outline-variant rounded-md bg-dark-surface-container-low">
                {savedBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm"
                  >
                    <div className="min-w-0">
                      <p className="font-title text-body-md text-pure-white truncate">
                        {booking.service}
                      </p>
                      <p className="font-mono text-body-sm text-dark-on-surface-variant tabular-nums truncate">
                        {booking.date} · {booking.time}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRemoveSaved(booking.id)}
                      aria-label={`Remove saved booking for ${booking.service}`}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-sm text-dark-on-surface-variant hover:text-dark-error transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-7 p-gutter-lg md:p-gutter-xl rounded-md bg-dark-surface-container-low border border-dark-outline-variant">
          {!confirmedBooking ? (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg" noValidate>
              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                  Customer Name
                </span>
                <input
                  ref={nameInputRef}
                  name="customerName"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline font-body text-body-md focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                  Phone Number
                </span>
                <div className="relative flex items-center">
                  <Phone
                    aria-hidden="true"
                    className="w-4 h-4 absolute left-3 text-dark-primary pointer-events-none"
                  />
                  <input
                    name="phoneNumber"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+92 300 0000000"
                    className="w-full pl-10 pr-gutter-md py-gutter-sm rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface placeholder:text-dark-outline font-body text-body-md focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                  Select Service
                </span>
                <select
                  name="service"
                  required
                  value={selectedService}
                  onChange={(e) => onServiceChange(e.target.value)}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface font-body text-body-md focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none"
                >
                  {SALON_SERVICES.map((service) => (
                    <option key={service.id} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                  Select Barber
                </span>
                <select
                  name="barber"
                  required
                  value={barber}
                  onChange={(e) => setBarber(e.target.value)}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface font-body text-body-md focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none"
                >
                  {BARBER_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                  Appointment Date
                </span>
                <input
                  name="date"
                  type="date"
                  required
                  min={todayStr}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface font-body text-body-md focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md uppercase tracking-wider text-dark-on-surface-variant">
                  Appointment Time
                </span>
                <select
                  name="time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-gutter-md py-gutter-sm rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface font-body text-body-md focus:border-gold-accent focus:ring-1 focus:ring-gold-accent focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>

              {errorMessage && (
                <p role="alert" className="sm:col-span-2 font-body text-body-sm text-dark-error">
                  {errorMessage}
                </p>
              )}

              <div className="sm:col-span-2 pt-gutter-xs">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider transition-transform duration-state-change ease-state-change hover:opacity-90 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold-accent cursor-pointer"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-start gap-gutter-md">
                <CheckCircle2 className="w-7 h-7 text-success shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-pure-white">
                    Appointment Reserved
                  </h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Your grooming request at {SALON_INFO.name} is confirmed.
                  </p>
                </div>
              </div>

              <div className="p-gutter-md rounded-sm bg-dark-surface-container-lowest border border-dark-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-gutter-md font-body text-body-md text-pure-white">
                <div>
                  <span className="block font-label text-label-md uppercase text-dark-on-surface-variant">
                    Client
                  </span>
                  <span>{confirmedBooking.customerName}</span>
                </div>
                <div>
                  <span className="block font-label text-label-md uppercase text-dark-on-surface-variant">
                    Phone
                  </span>
                  <span className="font-mono tabular-nums">{confirmedBooking.phoneNumber}</span>
                </div>
                <div>
                  <span className="block font-label text-label-md uppercase text-dark-on-surface-variant">
                    Service
                  </span>
                  <span>{confirmedBooking.service}</span>
                </div>
                <div>
                  <span className="block font-label text-label-md uppercase text-dark-on-surface-variant">
                    Barber
                  </span>
                  <span>{confirmedBooking.barber}</span>
                </div>
                <div>
                  <span className="block font-label text-label-md uppercase text-dark-on-surface-variant">
                    Date
                  </span>
                  <span className="font-mono tabular-nums">{confirmedBooking.date}</span>
                </div>
                <div>
                  <span className="block font-label text-label-md uppercase text-dark-on-surface-variant">
                    Time
                  </span>
                  <span className="font-mono tabular-nums">{confirmedBooking.time}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm bg-dark-primary text-dark-on-primary font-label text-label-lg uppercase tracking-wider hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
                >
                  Send on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-sm border border-gold-accent text-dark-primary font-label text-label-lg uppercase tracking-wider hover:bg-dark-secondary-container transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Book Another Slot
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

import heroBarberCraftImg from '../assets/images/hero_barber_craft_1797850874783.jpg';
import throneSalonInteriorImg from '../assets/images/throne_salon_interior_1797850877046.jpg';
import mensHaircutFadeImg from '../assets/images/mens_haircut_fade_1797850877395.jpg';
import beardStylingSculptImg from '../assets/images/beard_styling_sculpt_1797850875073.jpg';
import hairStylingTreatmentImg from '../assets/images/hair_styling_treatment_1797850878462.jpg';
import kidsHaircutSalonImg from '../assets/images/kids_haircut_salon_1797850878920.jpg';

export type GalleryCategory = 'all' | 'hairstyles' | 'beard' | 'interior' | 'transformations';

export interface SalonService {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  featured?: boolean;
  kicker?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  label: string;
  category: Exclude<GalleryCategory, 'all'>;
  image: string;
  alt: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  source: string;
  quote: string;
  rating: number;
  featured?: boolean;
}

export interface PillarItem {
  id: string;
  icon: 'sparkles' | 'scissors' | 'smile' | 'award' | 'baby';
  title: string;
  description?: string;
}

export interface BookingRecord {
  id: string;
  customerName: string;
  phoneNumber: string;
  service: string;
  barber: string;
  date: string;
  time: string;
  createdAt: string;
}

export const SALON_INFO = {
  name: "Throne Men's Salon by Bluhood",
  shortName: 'THRONE',
  subtitle: 'By Bluhood',
  city: 'Faisalabad',
  region: 'Faisalabad, Pakistan',
  address: 'Narwala Road, Model, near Allied Centre, Block A Town, Faisalabad, 38000, Pakistan.',
  shortAddress: 'Narwala Road, near Allied Centre, Block A Town',
  postalCode: '38000 PK',
  phoneDisplay: '+92 308 0344448',
  phoneHref: 'tel:+923080344448',
  whatsappBase: 'https://wa.me/923080344448',
  mapsUrl:
    "https://maps.google.com/?q=Throne+Men's+Salon+by+Bluhood+Narwala+Road+Allied+Centre+Faisalabad+38000",
  rating: '4.8',
  reviewCount: 259,
  hoursStatus: 'Open · Closes 12 AM',
};

export const HERO_MEDIA = {
  image: heroBarberCraftImg,
  alt: "Master barber crafting a precision men's haircut at Throne Men's Salon",
};

export const ABOUT_MEDIA = {
  image: throneSalonInteriorImg,
  alt: "Throne Men's Salon by Bluhood real interior with arched mirrors and grooming chairs",
};

export const ABOUT_PILLARS: PillarItem[] = [
  {
    id: 'artists',
    icon: 'sparkles',
    title: 'Professional Artists',
    description: 'Creative hair & beard specialists tailored to modern trends.',
  },
  {
    id: 'barbers',
    icon: 'scissors',
    title: 'Skilled Barbers',
    description: 'Precision fades, scissor work, and straight-razor detailing.',
  },
  {
    id: 'staff',
    icon: 'smile',
    title: 'Friendly Staff',
    description: 'Warm hospitality and attentive service from arrival to finish.',
  },
  {
    id: 'experience',
    icon: 'award',
    title: 'Premium Experience',
    description: 'Relaxing lounge ambiance with top-tier grooming products.',
  },
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'mens-haircut',
    title: "Men's Haircut",
    description:
      'Precision scissor and clipper tailoring shaped to your facial structure, finished with a clean neck shave.',
    image: mensHaircutFadeImg,
    alt: "Men's Haircut at Throne Men's Salon",
  },
  {
    id: 'beard-styling',
    title: 'Beard Styling',
    description:
      'Sharp beard sculpting, balanced fade-in, hot towel softening, and nourishing beard oil finish.',
    image: beardStylingSculptImg,
    alt: 'Beard Styling and hot towel trim',
  },
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    description:
      'Event-ready volume, matte texture, or classic executive finish with salon-grade pomades.',
    image: hairStylingTreatmentImg,
    alt: "Modern men's hair styling",
  },
  {
    id: 'permanent-blow-dry',
    title: 'Permanent Blow Dry',
    description:
      'Long-lasting smoothness and natural root lift that keeps unruly hair effortlessly manageable daily.',
    image: hairStylingTreatmentImg,
    alt: 'Permanent Blow Dry service',
  },
  {
    id: 'protein-treatment',
    title: 'Protein Treatment',
    description:
      'Deep keratin and amino-acid infusion to repair dryness, strengthen strands, and restore shine.',
    image: throneSalonInteriorImg,
    alt: "Restorative Protein Treatment inside Throne Men's Salon",
  },
  {
    id: 'hair-transformation',
    title: 'Hair Transformation',
    description:
      'Full consultation, restyle haircut, and beard architecture crafted for a bold new look.',
    image: heroBarberCraftImg,
    alt: 'Complete Hair Transformation',
  },
  {
    id: 'kids-haircut',
    title: 'Kids Haircut',
    kicker: 'Junior Gentlemen',
    description:
      'Patient, friendly barbers who make young gentlemen feel right at home with neat school cuts and modern styles.',
    image: kidsHaircutSalonImg,
    alt: "Friendly Kids Haircut at Throne Men's Salon",
    featured: true,
  },
];

export const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'hairstyles', label: 'Hairstyles' },
  { id: 'beard', label: 'Beard' },
  { id: 'interior', label: 'Interior' },
  { id: 'transformations', label: 'Before & After' },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'salon-interior',
    title: 'Salon Interior',
    label: 'Main Hall',
    category: 'interior',
    image: throneSalonInteriorImg,
    alt: "Throne Men's Salon main grooming hall with arched brass mirrors and black leather barber chairs",
  },
  {
    id: 'precision-craft',
    title: 'Precision Barber Craft',
    label: 'Master Artist',
    category: 'hairstyles',
    image: heroBarberCraftImg,
    alt: "Master barber crafting a tailored side-part cut at Throne Men's Salon",
  },
  {
    id: 'mens-hairstyles',
    title: "Men's Hairstyles",
    label: 'Fade & Texture',
    category: 'hairstyles',
    image: mensHaircutFadeImg,
    alt: "Sharp tailored men's skin fade and textured quiff hairstyle",
  },
  {
    id: 'beard-transformations',
    title: 'Beard Transformations',
    label: 'Razor Sculpt',
    category: 'beard',
    image: beardStylingSculptImg,
    alt: 'Straight-razor beard sculpting with hot towel treatment',
  },
  {
    id: 'blow-dry-transformation',
    title: 'Blow Dry & Styling',
    label: 'Transformation',
    category: 'transformations',
    image: hairStylingTreatmentImg,
    alt: "Voluminous men's blow dry and hair styling transformation",
  },
  {
    id: 'junior-gentlemen',
    title: 'Junior Gentlemen',
    label: 'Kids Haircut',
    category: 'hairstyles',
    image: kidsHaircutSalonImg,
    alt: "Young gentleman enjoying a neat haircut at Throne Men's Salon",
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'umar-jutt',
    author: 'Umar Jutt',
    source: 'Google Review · Faisalabad',
    quote: 'Very good service. Good staff. Great behavior.',
    rating: 5,
    featured: true,
  },
  {
    id: 'hamza-tariq',
    author: 'Hamza Tariq',
    source: 'Regular Client',
    quote:
      'Best fade and beard styling near Narwala Road. Clean luxury environment and the barbers really listen to what you want.',
    rating: 5,
  },
  {
    id: 'bilal-cheema',
    author: 'Bilal Cheema',
    source: 'Family Visit',
    quote:
      'Took my son for a kids haircut and got a protein treatment myself. Super polite staff and open late until midnight.',
    rating: 5,
  },
];

export const WHY_CHOOSE_US: PillarItem[] = [
  { id: 'wcu-1', icon: 'sparkles', title: 'Experienced Professional Artists' },
  { id: 'wcu-2', icon: 'scissors', title: 'Skilled Barbers' },
  { id: 'wcu-3', icon: 'smile', title: 'Friendly Staff' },
  { id: 'wcu-4', icon: 'baby', title: 'Good for Kids' },
  { id: 'wcu-5', icon: 'award', title: 'Premium Customer Experience' },
];

export const BARBER_OPTIONS = [
  'Any Available Senior Artist',
  'Zeeshan Ali — Master Barber',
  'Usman Raza — Beard & Fade Specialist',
  'Kamran Malik — Hair Transformation Artist',
];

export const TIME_SLOTS = [
  '12:00 PM',
  '01:30 PM',
  '03:00 PM',
  '04:30 PM',
  '06:00 PM',
  '07:30 PM',
  '09:00 PM',
  '10:30 PM',
  '11:15 PM',
];

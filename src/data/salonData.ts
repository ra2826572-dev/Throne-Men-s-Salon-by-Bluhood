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
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrDzGjVT7NK43ya_xF6fTYrWRNixX5fG7PgkMIDz3cuTTuLQdCMtIl_69VRHdHrgpJueMYaTpBZH7FdCETZa5v3wgX9ioe8PdokHVJnkuILu_vyXYH7h531uoz99wVUcalNMxUXkJre65_4EDR9ZiO1Vh3ZFsPF7DKNhMKJXhwmngDhwazEPMY7f8Z9u0wwyVeymIf0wzuoQpssTN7l3gU9aeaBOeec3cIG4hEN-AF0QFQVltW6Q',
  alt: "Master barber crafting a precision men's haircut at Throne Men's Salon",
};

export const ABOUT_MEDIA = {
  image:
    'https://lh3.googleusercontent.com/aida/ALJJyrD0zlPxUTfXcl0X7jl1brO0gCcUGXdFX9lca770TWCitrDsuqJ4tfIpwxObbpfR90nOhaLHQddBcF_3_xj1T_2Cnm4XKV3xtNLyqNy4d14RBDHJfJzUUilNr1OoE6u8mM7Kbpb3HAGL98Wcoqo-GkVKaIsssHpjOhW88ASAHEjns7zVyhVPKqhRlXYSzE1f0HfqBgnVzBJEkfToQMqgd1D0qKTTNlptz3aCTx91LnYhJ7kTXNHTQ54qtvjK',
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
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3twMPRP8REvprpRQPJZlnXFkYTvJ-z_hq0-xLmg4CWsTaeEy76fItHCOs5C_2aZi2u7o5e-gIA22tnY0EDPgi7JLJBK11QYPDlAJOrzpUI99ox9Eb4_ww2CTlkDMdbPSBbx6Z9JCsHkNV0n64QULRjQ5x3-myqqtv510EyhrTJkSxYaLofuj907NuCntpLTsMxpsTmNJuy4LiD4wNtoICPlpAsmYf9h890imSawMWAZ8Q5gIb0ddfO-iDO1AX',
    alt: "Men's Haircut at Throne Men's Salon",
  },
  {
    id: 'beard-styling',
    title: 'Beard Styling',
    description:
      'Sharp beard sculpting, balanced fade-in, hot towel softening, and nourishing beard oil finish.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDJqCHOIKQa6v08hvfYDYZHK12Tgq_F2bvYlzRu02G1M0uO2NagNHmjwoJsltyOmPe1Y0MkZ5KX8Ipg0iZJFxEmeZNk0dpVkvw0lEL3-CEqMja2Ir8xtzKL7X5kdckE25u7d_cnC95NE7-maPBaArjfH_N6sIGIe4nO0ZDAJ29HI2kmmR98CRhvkRpB_JtC_vcWaOy6ku0Q9ZEVuOQY_XBJiCeL1cDU-Qt3p-c9XhCBKg5PPRVFhy17WCaWWQtpp_0',
    alt: 'Beard Styling and hot towel trim',
  },
  {
    id: 'hair-styling',
    title: 'Hair Styling',
    description:
      'Event-ready volume, matte texture, or classic executive finish with salon-grade pomades.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBtJPSCNwG3H3oAQEcdVi9M-7foFoc0n52f4AzXmbd3b1MR62GZk95VQ5-IA65Z6xcgk1v1V9Nu3WieIdicUMsXWKj6Oe1n_cGyaVtSlatZ8o7pCFkZ8E2qTTLX1gB3O6LyAHFc17kfTojAl-s9njcDoVyweMjgOwFj0ytGip-fFRPqIrRwYMa29RlzBTvMjm4jFUqEVRSSXUZ_Pmq6l9ShSSRiSlDYLRl7Wb5rtOf1lFjIROmB468kflxv39DO',
    alt: "Modern men's hair styling",
  },
  {
    id: 'permanent-blow-dry',
    title: 'Permanent Blow Dry',
    description:
      'Long-lasting smoothness and natural root lift that keeps unruly hair effortlessly manageable daily.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBEA1-baMrDlQm2Ib8LwebOnT02T64c4hTxnOFTnvn2I6UcTvZoq8FyNG__NOFNqssFwzFSYRGYsz5bb9n1_gtAAwvJFT8WyXF1XAivCmIKxdu6y3XoCv_V2pCjOwV2W3YZKHRSjhzon5tjRSpZD0KGcvshtTK2KsOAtpz1THx3L-0gbi9FhAA4NkePcqmTh3DLLgDwmrVwoUzPlOJdlkOk5qj789x-VMK-iAEhYISMJhxm8gz1h_S7t72J',
    alt: 'Permanent Blow Dry service',
  },
  {
    id: 'protein-treatment',
    title: 'Protein Treatment',
    description:
      'Deep keratin and amino-acid infusion to repair dryness, strengthen strands, and restore shine.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCiC-_dCwcaDqByGVG8zmbkG4x3hNczyyXr37mym3GFP9jJaDsQZGaU8KvDsb27Lk1zlyHuXb2LHWrUI8vJzKbU34nige8JixrIG3Bq4QXQx8CIZIx7YYCvPindypTIVp4yjds1wvOz0ew1S_dNa0pwKGWz2JLLNXrAJwKwb8aOnUhKGbOoOQbjB4aPzYAyHF0ul0qIjsZJXkpO9GWnvC2xMgTNOtCB9PDqes4T2fUVPr768hu1bjPnDqY1a-W4ifGRXmWn',
    alt: "Restorative Protein Treatment for men's hair",
  },
  {
    id: 'hair-transformation',
    title: 'Hair Transformation',
    description:
      'Full consultation, restyle haircut, and beard architecture crafted for a bold new look.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAlPBAKqrLaYOctMxaYfUpYeuSphiWV4aXius9G6LuAOc0Y4vEV0PLJUeg8sGoCiH_OY1y9wcxFOekEayUP7uWJG_9jgZ756uQ4wt2qJLborcs33rsbF1UTlZckOyFNMC9omH3S0SPK7HIwLWYuu9d4d0QSjJx8BdsH-zF07SjK5BS5zqq7_aw5diTG2qo2HGPoU1DM8gboIKnIi-94xiZ_fpDZRQWWmYvSn6eQPGRSyzgsPrS79Ouw2DS9jokeU5czWQ4AuUw',
    alt: 'Complete Hair Transformation',
  },
  {
    id: 'kids-haircut',
    title: 'Kids Haircut',
    kicker: 'Junior Gentlemen',
    description:
      'Patient, friendly barbers who make young gentlemen feel right at home with neat school cuts and modern styles.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA9ujWob6juq3Kcq3RhegwCs9YjsUwgySgZOQP5OOiUDN4NOpsinkFGu-McQDxHmzYN9ceNhbF48S-dDKYqOI9fWuJ5XjNK1cPFwNJDRymozTq2f6QSwf829HgJmUrxuet6GiRtkI1ECu5anneEdJXHfPMZj_DZpXk8n3jqVMDTCIxGWShOfZdQEscJcsPn04MFK9JR64t3vUPXuXlQ4C8w-ulnafteJeLuiWpPK_rAiO1t7CuhaPgCuvCMiI89WA',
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
    image: ABOUT_MEDIA.image,
    alt: "Throne Men's Salon main grooming hall with arched mirrors and barbers",
  },
  {
    id: 'throne-reception',
    title: 'Throne Reception',
    label: 'Welcome Desk',
    category: 'interior',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBM9O5kJSsjbt9cIUsFmRx0rfd9FHrqB211iQM1eK6OskbHieLsIvAorONOiqnIPyLbTYV5ONjsY4o0sd1JZttCWk8JQQ8bIPqKQvCV2TNFNkGKuyez4wr1BbLY1DKO2Liw_78ouLluDpR5SPOK6gELvs3WlwpKnpCICt4Yssqla9kIXK28T0mUBMYa48761CD2Cv8pL_7itLGfqCXdpTxW99duOGXUDRJE-rSsfoyFTYQa2NPY0KKcOks',
    alt: "Throne Men's Salon reception desk and gold crest",
  },
  {
    id: 'grooming-stations',
    title: 'Grooming Stations',
    label: 'Barber Chairs',
    category: 'interior',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrD53aw3V61ly0ycFjqPjcZ_k4r3xrUWKm4bGKTceJCrHqpym1f_gpdGAFpyX7UzfQQl1vxc3NSpUqBUdh1SypUQd4anpHrBQUzO2UhVxQ4vhy4dS18R3H2_tvdGAuCT3iYIgpCIW7K7cGHDR3a9JP4z8vOApi4wjJ072YQ7HV8qfgUT4GAgoyJuUeSF69NUktnLNULNVxm39UU5JqAluLYxu-d5j7fImccMBXg5Eyvv0Q-cxrB8ZvtsWSHf',
    alt: "Throne Men's Salon leather barber chairs and grooming stations",
  },
  {
    id: 'wash-spa-lounge',
    title: 'Wash & Spa Lounge',
    label: 'Relaxation',
    category: 'interior',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDlfS4AdSK-U2lkJ9xtlI3ZRzi8QQroSITjzLLGPrPNTcJIj86xVkoHne9hkBKAeeYpU4FxbDMqK3QJSH14aWswHBqkM4veZYHiSKiT70ujpXhBAexh1rE8pFzWuAxWXslyXenoDKJ8xjogjayuBXBS0gys4wcq9mYXCXLAAAgRuKsROSb9v6e8ZeMKf31O7eGhJsHxPTpRxEGRxV2_D9DbeG2_3kpTTP_DgxnnFLHQlbBGq0Gze2wVbcdn',
    alt: "Throne Men's Salon hair wash and spa lounge",
  },
  {
    id: 'vip-care-spa',
    title: 'VIP Care & Spa',
    label: 'Client Care',
    category: 'interior',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB6hqF2-i_HYvMua9RCQMkJUx4bKYIUtny__4yEK54u0VU3plB4IHC6y_4aaaF-9SeI87e2lGN2H34iHrgkqxuZ8q7VxO1oURwo0AqCr64o1l6CH4IGR7i5MHkWN3G6OYIVtJqa-BYJqvEhEOq6BPv1dYRcCgsgnUaJXuoyclfbf3mf229lXlAmA8uiqCH_hmb-eMPv-d9OdeZU93r-pgYg0TeYpoPjf7sSShwST5iQsd0wHXXSJhsW6IUN',
    alt: "Client receiving relaxing grooming and spa care at Throne Men's Salon",
  },
  {
    id: 'mens-hairstyles',
    title: "Men's Hairstyles",
    label: 'Haircut & Style',
    category: 'hairstyles',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBtJPSCNwG3H3oAQEcdVi9M-7foFoc0n52f4AzXmbd3b1MR62GZk95VQ5-IA65Z6xcgk1v1V9Nu3WieIdicUMsXWKj6Oe1n_cGyaVtSlatZ8o7pCFkZ8E2qTTLX1gB3O6LyAHFc17kfTojAl-s9njcDoVyweMjgOwFj0ytGip-fFRPqIrRwYMa29RlzBTvMjm4jFUqEVRSSXUZ_Pmq6l9ShSSRiSlDYLRl7Wb5rtOf1lFjIROmB468kflxv39DO',
    alt: "Modern textured men's hairstyle",
  },
  {
    id: 'beard-transformations',
    title: 'Beard Transformations',
    label: 'Beard Sculpt',
    category: 'beard',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrDJqCHOIKQa6v08hvfYDYZHK12Tgq_F2bvYlzRu02G1M0uO2NagNHmjwoJsltyOmPe1Y0MkZ5KX8Ipg0iZJFxEmeZNk0dpVkvw0lEL3-CEqMja2Ir8xtzKL7X5kdckE25u7d_cnC95NE7-maPBaArjfH_N6sIGIe4nO0ZDAJ29HI2kmmR98CRhvkRpB_JtC_vcWaOy6ku0Q9ZEVuOQY_XBJiCeL1cDU-Qt3p-c9XhCBKg5PPRVFhy17WCaWWQtpp_0',
    alt: 'Beard transformation and razor line-up',
  },
  {
    id: 'professional-barber-work',
    title: 'Professional Barber Work',
    label: 'Precision Tools',
    category: 'hairstyles',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAdM3zalvwGS5VkyAKPS333-SX50dLCh2kC9uczQauAPwshbpNTq4_XzSTrsm_vBCNSfvVz932lJCqMyNoX1k_B8sU0L_HViUftuBob-nUQujLktc_2OoQ_EpVXxCzTZWVNH0_rhuUW1BimiThO6A7WX6F9nlvPNwX24nLHMfIaaorBEGZyeBYjAXULjU4SeJWQwMuZmtq0SFM_ID1Y2AjCNBytgc5RTttLqV0RTUw7qJdgiKqasKyevkDG4fQozw',
    alt: 'Professional barber tools and precision craft',
  },
  {
    id: 'before-and-after',
    title: 'Before & After',
    label: 'Transformation',
    category: 'transformations',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCtI9rNZTYeCgV2vEIq6Ld1PE6GY_wWuDFtGHcM5yCzvF4QQe4pce7OwUVcU5YNgCBvKAsvcDNAtKvGGNPY1Bxv52KNnvOjICJEBrOracWj19LdVJn7q_97tPxvmccLDkFNNvPJw97lVphCLqg-9p0WqOLgiDw_RdlbUMl-rxe8a1OD6hvp1LQv3qZksQBf6q-EMoD7YYNAozJz58H6M2hEiiqvIBVk5Z7JTClgCfv_Aw1iD6GI8L1P6MtWwUlL',
    alt: "Before and after men's haircut and beard transformation",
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

export interface MaterialSwatch {
  label: string;
  hex: string;
}

export interface HotelSuite {
  id: string;
  code: string;
  name: string;
  category: string;
  image: string;
  imagePosition?: string;
  aspectClass: string;
  nightlyRate: number;
  sizeSqm: number;
  bedType: string;
  maxGuests: number;
  tagline: string;
  description: string;
  highlights: string[];
  finishes: MaterialSwatch[];
  bookable: boolean;
}

export interface JourneyStep {
  stepNumber: number;
  title: string;
  detail: string;
  metricLabel: string;
  metricValue: string;
}

export interface HotelJourneyChapter {
  id: string;
  suiteId: string;
  kicker: string;
  headline: string;
  directionNote: string;
  image: string;
  steps: JourneyStep[];
}

export const HOTEL_INFO = {
  name: 'Dacey Hotels and Suites',
  shortName: 'Dacey Hotels',
  shortLocation: 'Ekete Inland, Ovwian · Delta State',
  streetAddress: 'Igbiki Road, Ekete Inland',
  locality: 'Ovwian, Udu LGA, Delta State, Nigeria',
  corridor: 'Warri / Udu Metropolitan Corridor',
  phone: '+234 903 186 5872',
  checkIn: '14:00 WAT',
  checkOut: '12:00 WAT',
  receptionHours: '24-Hour Front Desk & Security',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dacey+Hotels+and+Suites+Igbiki+Road+Ekete+Inland+Ovwian+Delta+State+Nigeria',
};

export const DACEY_SHOWCASE_SLIDES = [
  {
    id: 'poolside',
    src: '/assets/aistudio/IMG-20261219-WA0376_296b00f6.jpg',
    kicker: 'Igbiki Road · Ekete Inland',
    title: 'Poolside Courtyard & Beer Garden',
  },
  {
    id: 'deluxe-king',
    src: '/assets/aistudio/IMG-20261219-WA0375_d13f07a3.jpg',
    kicker: 'Suite 01 · Signature Stay',
    title: 'Deluxe King Suite',
  },
  {
    id: 'royal-executive',
    src: '/assets/aistudio/IMG-20261219-WA0374_2e81d41f.jpg',
    kicker: 'Suite 02 · Architectural Comfort',
    title: 'Royal Executive Suite',
  },
  {
    id: 'marble-bar',
    src: '/assets/aistudio/IMG-20261219-WA0368_ebc13ce3.jpg',
    kicker: 'Evenings at Dacey',
    title: 'The Marble Bar & Cocktail Lounge',
  },
];

export const HOTEL_SPACES: HotelSuite[] = [
  {
    id: 'deluxe-king',
    code: 'Suite 01',
    name: 'Deluxe King Suite',
    category: 'Signature Sanctuary',
    image: '/assets/aistudio/IMG-20261219-WA0375_d13f07a3.jpg',
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 60000,
    sizeSqm: 38,
    bedType: 'King Bed',
    maxGuests: 2,
    tagline: 'Cream tufted leather headboard, crimson lounge seating, and veined marble flooring.',
    description:
      'Anchored by a paneled cream leather headboard framed in deep espresso timber, the Deluxe King Suite balances crisp white linens, crimson accent pillows, a bronze bed runner, and a plush wingback reading chair.',
    highlights: [
      'Cream tufted leather & dark wood headboard',
      'Crimson wingback armchair & bronze runner',
      'Polished marble-veined porcelain tile floor',
      'Bedside intercom telephone & split inverter AC',
    ],
    finishes: [
      { label: 'Cream Leather', hex: '#E3D5BD' },
      { label: 'Crimson Velvet', hex: '#7D1E24' },
      { label: 'Espresso Wood', hex: '#231D1A' },
      { label: 'Vein Marble', hex: '#CFD2D6' },
    ],
    bookable: true,
  },
  {
    id: 'royal-executive',
    code: 'Suite 02',
    name: 'Royal Executive Suite',
    category: 'Executive King',
    image: '/assets/aistudio/IMG-20261219-WA0374_2e81d41f.jpg',
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 72000,
    sizeSqm: 45,
    bedType: 'King Suite',
    maxGuests: 2,
    tagline: 'Sculpted arched headboard, dark wingback seating, and mounted flat-screen TV.',
    description:
      'Designed for extended Delta State stays and evening quiet, the Royal Executive Suite features a distinctive curved wood-and-leather headboard, terracotta and obsidian accent cushions, full blackout drapery, and an inviting lounge corner.',
    highlights: [
      'Sculptural arched wood & cream headboard',
      'Wingback lounge armchair & matching ottoman',
      'Wall-mounted flat-screen TV & bedside phone',
      'Full-length blackout curtains & woven rug',
    ],
    finishes: [
      { label: 'Smoked Timber', hex: '#2E2829' },
      { label: 'Warm Bronze', hex: '#8F6A4A' },
      { label: 'Slate Rug', hex: '#3D5258' },
      { label: 'Crisp Cotton', hex: '#F3F2EE' },
    ],
    bookable: true,
  },
  {
    id: 'signature-mood',
    code: 'Suite 03',
    name: 'Signature Mood Suite',
    category: 'Ambient Retreat',
    image: '/assets/aistudio/IMG-20261219-WA0365_1b74b39a.jpg',
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 65000,
    sizeSqm: 42,
    bedType: 'King Upholstered',
    maxGuests: 2,
    tagline: 'Soft ambient evening glow, generous floor space, and plush corner seating.',
    description:
      'Bathed in adjustable mood illumination, this spacious suite pairs a dark tufted headboard and Greek-key patterned rug with cool gray pleated curtains, split air conditioning, and a calm corner armchair.',
    highlights: [
      'Adjustable ambient violet & blue mood lighting',
      'Generous tiled layout with patterned rug',
      'Corner wingback chair & dedicated desk space',
      'Split climate control & blackout drapery',
    ],
    finishes: [
      { label: 'Soft Violet Glow', hex: '#9D6EA8' },
      { label: 'Storm Gray', hex: '#5A5E6A' },
      { label: 'Espresso Frame', hex: '#2A201E' },
      { label: 'Ivory Linen', hex: '#F4F1EE' },
    ],
    bookable: true,
  },
  {
    id: 'classic-comfort',
    code: 'Suite 04',
    name: 'Classic Comfort Room',
    category: 'Business & Stay',
    image: '/assets/aistudio/IMG-20261219-WA0367_4cce0857.jpg',
    imagePosition: 'object-[50%_28%]',
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 55000,
    sizeSqm: 32,
    bedType: 'Queen Bed',
    maxGuests: 2,
    tagline: 'Dark grid-paneled headboard, marble-veined flooring, and warm patterned carpet.',
    description:
      'A practical, restful sanctuary tailored for solo travelers and short Warri/Udu business visits, complete with crisp white bedding, neatly folded guest throws, marble-veined floors, and pleated privacy curtains.',
    highlights: [
      'Dark grid-paneled headboard & upholstered base',
      'Warm terracotta-patterned bedside rug',
      'Marble-veined tile floor & bedside storage',
      'High-speed Wi-Fi & 24-hour room service',
    ],
    finishes: [
      { label: 'Deep Walnut', hex: '#241B17' },
      { label: 'Amber Carpet', hex: '#914B1C' },
      { label: 'Cool Gray', hex: '#6F7379' },
      { label: 'White Linen', hex: '#F2F3F4' },
    ],
    bookable: true,
  },
  {
    id: 'marble-bar',
    code: 'Lounge',
    name: 'The Marble Bar & Lounge',
    category: 'Dining & Spirits',
    image: '/assets/aistudio/IMG-20261219-WA0368_ebc13ce3.jpg',
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 60000,
    sizeSqm: 140,
    bedType: 'Full-Service Bar',
    maxGuests: 4,
    tagline: 'Veined marble counter, tufted crimson bar stools, and illuminated spirit shelves.',
    description:
      'Gather in the evenings at Dacey’s signature bar featuring a wrap-around polished marble counter, bold red leather seating, chilled drinks cooler, and blue LED-lit shelving stocked with premium spirits and mixers.',
    highlights: [
      'Curved veined marble cocktail bar counter',
      'Tufted crimson leather bar stools',
      'Backlit shelving with premium spirits & wines',
      'Chilled beverage cooler & lounge atmosphere',
    ],
    finishes: [
      { label: 'Crimson Leather', hex: '#B43E32' },
      { label: 'Green Marble', hex: '#4B5D51' },
      { label: 'Cobalt LED', hex: '#214EE8' },
      { label: 'Polished Cream', hex: '#CFC5B3' },
    ],
    bookable: false,
  },
  {
    id: 'poolside-courtyard',
    code: 'Grounds',
    name: 'Poolside & Beer Garden',
    category: 'Leisure & Grounds',
    image: '/assets/aistudio/IMG-20261219-WA0376_296b00f6.jpg',
    aspectClass: 'aspect-[4/3]',
    nightlyRate: 60000,
    sizeSqm: 650,
    bedType: 'Pool & Terrace',
    maxGuests: 4,
    tagline: 'Blue-glass facade overlooking a cascading fountain pool and shaded Beer Garden.',
    description:
      'Set along Igbiki Road in Ekete Inland, Dacey Hotels and Suites centers around a sparkling outdoor swimming pool with arcing fountain jets, a stone waterfall feature, reflective blue glass architecture, and the shaded outdoor Beer Garden.',
    highlights: [
      'Outdoor swimming pool with waterfall & fountain jets',
      'Reflective blue-glass multi-story hotel facade',
      'Shaded green-canopy outdoor Beer Garden',
      'Secure private parking & 24-hour front desk',
    ],
    finishes: [
      { label: 'Pool Turquoise', hex: '#14828E' },
      { label: 'Reflective Glass', hex: '#274EA8' },
      { label: 'Garden Canopy', hex: '#1F7A3E' },
      { label: 'Pool Stone', hex: '#63534A' },
    ],
    bookable: false,
  },
];

export const JOURNEY_TOP_DOWN: HotelJourneyChapter = {
  id: 'journey-arrival',
  suiteId: 'deluxe-king',
  kicker: 'Chapter I · Arrival to Rest',
  headline: 'From the poolside courtyard to crisp white linen.',
  directionNote: 'Scroll forward to follow the guest arrival, or click any stage to inspect.',
  image: '/assets/aistudio/IMG-20261219-WA0375_d13f07a3.jpg',
  steps: [
    {
      stepNumber: 1,
      title: 'Arrive on Igbiki Road, Ekete Inland.',
      detail:
        'Step into our gated Ovwian compound framed by reflective blue glass architecture, secure private on-site parking, and attentive 24-hour reception ready to greet every guest.',
      metricLabel: 'Address',
      metricValue: 'Igbiki Road, Ovwian',
    },
    {
      stepNumber: 2,
      title: 'Pause by the fountain pool & Beer Garden.',
      detail:
        'Cool off beside our outdoor swimming pool complete with arcing water jets, stone waterfall wall, and the shaded Beer Garden terrace right beneath the upper glass suites.',
      metricLabel: 'Leisure',
      metricValue: 'Pool & Beer Garden',
    },
    {
      stepNumber: 3,
      title: 'Unwind in the Deluxe King Suite.',
      detail:
        'Check into cream tufted leather panels, crimson accent seating, marble-veined porcelain floors, and pre-cooled inverter air conditioning tuned for Delta State warmth.',
      metricLabel: 'Suite Area',
      metricValue: '38 m² King Suite',
    },
    {
      stepNumber: 4,
      title: 'Rest easy with round-the-clock power.',
      detail:
        'Sink into crisp white linens with direct bedside intercom access, quiet blackout drapery, reliable power, and warm morning hospitality served on request.',
      metricLabel: 'Front Desk',
      metricValue: '24/7 Reception',
    },
  ],
};

export const JOURNEY_BOTTOM_UP: HotelJourneyChapter = {
  id: 'journey-evening',
  suiteId: 'royal-executive',
  kicker: 'Chapter II · Evening to Morning',
  headline: 'From cocktails at the marble bar to calm executive nights.',
  directionNote: 'Continue downward to directions or reverse upward to explore every space.',
  image: '/assets/aistudio/IMG-20261219-WA0374_2e81d41f.jpg',
  steps: [
    {
      stepNumber: 1,
      title: 'Meet at the Marble Bar & Lounge.',
      detail:
        'Pull up a tufted crimson leather stool at our curved veined-marble bar for chilled drinks, premium spirits, and ambient backlit lounge lighting.',
      metricLabel: 'Nightlife',
      metricValue: 'Full-Service Bar',
    },
    {
      stepNumber: 2,
      title: 'Retreat to sculpted comfort.',
      detail:
        'Step upstairs to the Royal Executive Suite, anchored by a curved wood-and-cream headboard, bronze bed runner, dark wingback chair, and soft patterned rug.',
      metricLabel: 'Suite Tier',
      metricValue: '45 m² Executive',
    },
    {
      stepNumber: 3,
      title: 'Stay connected across Warri & Udu.',
      detail:
        'Wall-mounted flat-screen entertainment, free Wi-Fi, and direct bedside telephone keep business calls, dining orders, and local pickup effortless.',
      metricLabel: 'Connectivity',
      metricValue: 'Wi-Fi & Intercom',
    },
    {
      stepNumber: 4,
      title: 'Smooth check-out by noon.',
      detail:
        'Enjoy unhurried mornings beside the pool or terrace before seamless 12:00 WAT checkout with direct access to Ovwian, Udu Road, and the Warri corridor.',
      metricLabel: 'Checkout',
      metricValue: '12:00 WAT Standard',
    },
  ],
};

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

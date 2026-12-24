import type {
  BusinessConfig,
  CareCategory,
  FAQItem,
  LaundryService,
  OrderStepItem,
  PricingTier,
  TestimonialItem,
} from '@laundryflow/shared-types';

/**
 * Centralized Business Branding Configuration (Demo Brand: DapLaundry)
 * Buyers can rebrand the entire website by editing this single file.
 */
export const businessConfig: BusinessConfig = {
  businessName: 'DapLaundry',
  businessTagline:
    'Thoughtful neighborhood laundry care that keeps your everyday clothes, workwear, and linens fresh, crisp, and ready to wear.',
  primaryColor: '#287D80',
  secondaryColor: '#183153',
  heroTitle: 'Fresh clothes.',
  heroTitleAccent: 'Less hassle.',
  heroDescription:
    'Professional wash, press, and dry care built around busy weeks. Clear pricing per kilo or item, gentle detergents, and reliable pickup & delivery.',
  heroImage:
    'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1800&q=80',
  heroBadge: 'Open daily • Same-day express available',
  whatsappNumber: '+6281234567890',
  contactEmail: 'hello@daplaundry.example',
  address: '42 Harbor View Street, Suite B, Downtown District',
  openingHours: 'Mon – Sun, 07:00 – 21:00',
  mapsUrl: 'https://maps.google.com',
  socialLinks: {
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    facebook: 'https://facebook.com',
  },
  currencySymbol: '$',
  locale: 'en',
};

export const demoServices: LaundryService[] = [
  {
    id: 'wash-fold',
    slug: 'wash-fold',
    title: 'Wash & Fold',
    shortDescription: 'Everyday cottons washed separately, dried gently, and neatly folded.',
    description:
      'Everyday garments sorted by color, washed with skin-safe detergent, softly dried, and stacked neatly ready for your drawers.',
    priceLabel: '$2.40',
    unitLabel: 'per kg',
    turnaround: '24–36 hrs',
    image: '/images/service-wash-fold.jpg',
    features: ['Color-separated wash', 'Hypoallergenic detergent', 'Neatly folded stacks'],
    featured: true,
    isActive: true,
  },
  {
    id: 'wash-iron',
    slug: 'wash-iron',
    title: 'Wash & Iron',
    shortDescription: 'Crisp steam-pressed shirts, trousers, and daily workwear.',
    description:
      'Cleaned with gentle care and finished with professional steam pressing so collars, cuffs, and seams look sharp every morning.',
    priceLabel: '$3.50',
    unitLabel: 'per kg',
    turnaround: '36–48 hrs',
    image: '/images/service-ironing.jpg',
    features: ['Steam-pressed finish', 'Hanger or fold option', 'Collar & cuff detailing'],
    featured: true,
    isActive: true,
  },
  {
    id: 'express',
    slug: 'express',
    title: 'Express Laundry',
    shortDescription: 'Need clean clothes tonight? Priority 6-hour turnaround.',
    description:
      'Dedicated priority machine cycle for urgent trips, events, or full laundry baskets that simply cannot wait until tomorrow.',
    priceLabel: '$4.80',
    unitLabel: 'per kg',
    turnaround: '6 hrs',
    image:
      'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1200&q=80',
    features: ['Priority wash slot', 'Same-day ready guarantee', 'WhatsApp pickup alert'],
    isActive: true,
  },
  {
    id: 'dry-cleaning',
    slug: 'dry-cleaning',
    title: 'Dry Cleaning',
    shortDescription: 'Tailored suits, coats, dresses, and delicate silk pieces.',
    description:
      'Per-item specialist care designed to preserve structure, color depth, and delicate trims for garments you wear on important days.',
    priceLabel: '$6.00',
    unitLabel: 'per item',
    turnaround: '48–72 hrs',
    image:
      'https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&w=1200&q=80',
    features: ['Fabric-first inspection', 'Garment bag cover', 'Gentle spot pre-treatment'],
    isActive: true,
  },
  {
    id: 'bedding-linen',
    slug: 'bedding-linen',
    title: 'Bedding & Linen',
    shortDescription: 'Duvets, sheets, blankets, and curtains washed hygienically.',
    description:
      'Large-capacity drums give bulky bedding room to rinse thoroughly, leaving your sheets airy, soft, and allergen-free.',
    priceLabel: '$9.50',
    unitLabel: 'per set',
    turnaround: '48 hrs',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    features: ['Deep hygienic rinse', 'Fresh low-heat drying', 'Protective zip bag'],
    isActive: true,
  },
];

export const demoCareCategories: CareCategory[] = [
  {
    id: 'everyday',
    label: 'Daily Wear',
    title: 'Built for the clothes you live in',
    description:
      'T-shirts, denim, loungewear, and kids outfits get sorted carefully so colors stay bright and cotton stays soft wash after wash.',
    highlights: [
      'Separate light, dark, and bright loads',
      'Gentle spin cycles to protect hems and elastic',
      'Folded neatly by garment type for easy unpacking',
    ],
    turnaround: '24–36 hours',
    image: '/images/service-wash-fold.jpg',
  },
  {
    id: 'office',
    label: 'Office Attire',
    title: 'Sharp collars without the Sunday ironing pile',
    description:
      'From crisp poplin shirts to tailored trousers and blouses, we press every piece carefully so you can dress effortlessly all week.',
    highlights: [
      'Collar, placket, and sleeve inspection before pressing',
      'Returned on wooden-friendly hangers or crease-free folds',
      'Targeted pre-treatment for cuffs and neckline',
    ],
    turnaround: '36–48 hours',
    image: '/images/service-ironing.jpg',
  },
  {
    id: 'bedding',
    label: 'Bedding & Home',
    title: 'Fresh hotel-calm sheets at home',
    description:
      'Skip squeezing bulky comforters into a home washer. Our oversized drums wash and dry duvets, curtains, and blankets thoroughly.',
    highlights: [
      'Low-residue rinse suitable for sensitive skin',
      'Full tumble airing to restore fluffiness',
      'Packed in breathable dust-resistant bags',
    ],
    turnaround: '48 hours',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
  },
];

export const demoOrderSteps: OrderStepItem[] = [
  {
    number: '01',
    title: 'Pick a service',
    description: 'Choose Wash & Fold, Wash & Iron, Express, or per-item care.',
  },
  {
    number: '02',
    title: 'Send your request',
    description: 'Drop by our counter or request convenient doorstep pickup.',
  },
  {
    number: '03',
    title: 'Sorted & cleaned',
    description: 'We confirm exact weight and care for every fabric carefully.',
  },
  {
    number: '04',
    title: 'Track progress',
    description: 'Check live stages anytime with your code and last 4 digits.',
  },
  {
    number: '05',
    title: 'Ready to wear',
    description: 'Freshly packed clothes waiting for pickup or delivered home.',
  },
];

export const demoPricingTiers: PricingTier[] = [
  {
    id: 'regular-kg',
    name: 'Regular Per Kilo',
    description: 'Best for weekly everyday laundry baskets.',
    price: '$2.40',
    unit: '/ kg',
    features: [
      'Minimum 3 kg per load',
      'Color separation included',
      'Clean fold & breathable bag',
      '24–36 hour standard turnaround',
    ],
    ctaLabel: 'Order Regular',
  },
  {
    id: 'wash-iron-tier',
    name: 'Wash & Iron',
    description: 'Complete wash plus crisp steam-pressed finish.',
    price: '$3.50',
    unit: '/ kg',
    badge: 'Most Popular',
    highlighted: true,
    features: [
      'Wash, dry & professional pressing',
      'Hanger or folded delivery option',
      'Light stain pre-treatment',
      'WhatsApp notification when ready',
    ],
    ctaLabel: 'Choose Wash & Iron',
  },
  {
    id: 'express-tier',
    name: 'Express Same-Day',
    description: 'Priority slot when you need it clean today.',
    price: '$4.80',
    unit: '/ kg',
    badge: '6 Hours',
    features: [
      'Priority machine allocation',
      'Folded or pressed finish available',
      'Guaranteed same-day readiness',
      'Direct pickup coordination',
    ],
    ctaLabel: 'Book Express',
  },
];

export const demoTestimonials: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Shirts always come back pressed cleanly with zero heavy perfume. Tracking the order online saved me so many back-and-forth texts.',
    author: 'Hannah L.',
    role: 'Regular Wash & Iron customer (demo)',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Same-day express literally saved a work trip. Dropped off at 8 AM and picked up crisp, neatly packed clothes by early afternoon.',
    author: 'David K.',
    role: 'Express Laundry customer (demo)',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'We bring all our duvets and guest sheets here every month. Always soft, fresh, and packed cleanly for storage.',
    author: 'Maya R.',
    role: 'Bedding & Linen customer (demo)',
    rating: 5,
  },
];

export const demoFaqs: FAQItem[] = [
  {
    id: 'f1',
    question: 'Do you wash each customer’s clothes separately?',
    answer:
      'Yes. Every order is processed in its own dedicated load and separated by color to keep fabrics hygienic and safe from color transfer.',
  },
  {
    id: 'f2',
    question: 'How is the final weight and price confirmed?',
    answer:
      'When you submit an order request online, you only enter an estimate. Our team weighs your basket at intake and confirms the exact total before washing.',
  },
  {
    id: 'f3',
    question: 'Is pickup and delivery available?',
    answer:
      'Yes, doorstep pickup and delivery is available inside our local service radius. Simply tick the pickup option on the order form and add your address.',
  },
  {
    id: 'f4',
    question: 'How do I check my order status privately?',
    answer:
      'Use your unique order code together with the last 4 digits of your phone number in the Track Order section. Personal addresses and full phone numbers are never shown publicly.',
  },
];

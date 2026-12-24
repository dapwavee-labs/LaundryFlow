export type OrderStatus =
  | 'received'
  | 'washing'
  | 'drying'
  | 'ironing'
  | 'ready'
  | 'completed';

export type PaymentStatus = 'unpaid' | 'partial' | 'paid';

export type PaymentMethod = 'cash' | 'transfer' | 'other';

export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  whatsapp?: string;
}

export interface BusinessConfig {
  businessName: string;
  businessTagline: string;
  logoText?: string;
  logoUrl?: string;
  faviconUrl?: string;
  primaryColor: string;
  secondaryColor: string;
  heroTitle: string;
  heroTitleAccent?: string;
  heroDescription: string;
  heroImage: string;
  heroBadge?: string;
  whatsappNumber: string;
  contactEmail: string;
  address: string;
  openingHours: string;
  mapsUrl?: string;
  socialLinks: SocialLinks;
  currencySymbol: string;
  locale: 'en' | 'id';
}

export interface LaundryService {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  priceLabel: string;
  unitLabel: string;
  turnaround: string;
  image?: string;
  features: string[];
  featured?: boolean;
  isActive: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: string;
  unit: string;
  badge?: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface CareCategory {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  turnaround: string;
  image: string;
}

export interface OrderStepItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface OrderRequestPayload {
  customerName: string;
  customerPhone: string;
  serviceId: string;
  estimatedQuantity: string;
  pickupRequested: boolean;
  pickupAddress?: string;
  notes?: string;
}

export interface PublicOrderTrackingResult {
  orderCode: string;
  customerInitial: string;
  serviceName: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  totalAmountLabel: string;
  estimatedReadyLabel: string;
  updatedAtLabel: string;
  stepsCompleted: number;
}

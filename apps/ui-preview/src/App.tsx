import { useState } from 'react';
import {
  Navbar,
  Hero,
  SectionHeading,
  ServiceCard,
  FabricCareSlider,
  CareTabs,
  OrderSteps,
  Testimonials,
  PricingCard,
  FAQAccordion,
  OrderRequestForm,
  OrderTracker,
  ContactFooter,
  useReveal,
} from '@laundryflow/ui';
import {
  businessConfig,
  demoCareCategories,
  demoFaqs,
  demoOrderSteps,
  demoPricingTiers,
  demoServices,
  demoTestimonials,
} from './config/business';
import { lookupMockOrder } from './data/mockOrders';

const navItems = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Track Order', href: '#order-tracking' },
  { label: 'Contact', href: '#contact' },
];

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(demoServices[0].id);
  const statementReveal = useReveal<HTMLElement>();

  const handleSelectService = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    document.getElementById('order-tracking')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[var(--lf-bg)] text-[var(--lf-text)]">
      <Navbar
        brandName={businessConfig.businessName}
        logoUrl={businessConfig.logoUrl}
        items={navItems}
        ctaLabel="Order Now"
        ctaHref="#order-tracking"
      />

      <main>
        <Hero
          badge={businessConfig.heroBadge}
          title={businessConfig.heroTitle}
          titleAccent={businessConfig.heroTitleAccent}
          description={businessConfig.heroDescription}
          primaryCtaLabel="Order Laundry"
          primaryCtaHref="#order-tracking"
          secondaryCtaLabel="Explore Services"
          secondaryCtaHref="#services"
          imageUrl={businessConfig.heroImage}
          imageAlt={`${businessConfig.businessName} modern boutique laundry studio`}
          trustItems={[
            'Separate wash per customer',
            'Skin-safe detergents',
            'Live order tracking',
            'Pickup & delivery',
          ]}
        />

        {/* Editorial promise statement */}
        <section
          ref={statementReveal.ref}
          className={`lf-container py-16 sm:py-24 lf-reveal ${statementReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[clamp(1.6rem,3.4vw,2.65rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--lf-ink)]">
              Clean clothes, <span className="lf-serif text-[1.12em] font-normal text-[var(--lf-primary)]">honest prices</span>, and calm service — so laundry stops stealing your weekend.
            </p>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="lf-container pb-[var(--lf-section-y)]">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
            <SectionHeading
              eyebrow="Services"
              title="Every fabric, cared for properly"
              accentWord="properly"
              description="From everyday cotton baskets to crisp office shirts and bulky duvets — pick what fits your week."
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {demoServices.filter((s) => s.isActive).map((service) => (
              <ServiceCard
                key={service.id}
                title={service.title}
                description={service.shortDescription}
                price={service.priceLabel}
                unit={service.unitLabel}
                turnaround={service.turnaround}
                image={service.image}
                features={service.features}
                ctaLabel="Order this service"
                onSelect={() => handleSelectService(service.id)}
              />
            ))}
          </div>
        </section>

        {/* Interactive Before/After Showcase */}
        <section className="bg-[var(--lf-soft-blue-tint)] py-[var(--lf-section-y)]">
          <div className="lf-container">
            <SectionHeading
              align="center"
              eyebrow="The Finish"
              title="Drag to see the fresh press difference"
              accentWord="difference"
              description="Interactive garment care preview showing how thoughtful washing and steam pressing restore brightness and drape."
              className="mb-12"
            />
            <FabricCareSlider
              imageUrl="/images/service-ironing.jpg"
              imageAlt="Freshly pressed white and navy linen shirts on wooden hangers"
              beforeLabel="Before care"
              afterLabel="After steam press"
              caption="Visual demonstration preview using studio garment photography."
            />
          </div>
        </section>

        {/* Care Tabs */}
        <section className="lf-container py-[var(--lf-section-y)]">
          <SectionHeading
            eyebrow="Tailored Care"
            title="Care shaped around what you wear"
            accentWord="what you wear"
            description="Switch between categories to see how we sort, wash, and finish different loads."
            className="mb-10"
          />
          <CareTabs categories={demoCareCategories} turnaroundLabel="Turnaround" />
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-white border-y border-[var(--lf-line)] py-[var(--lf-section-y)]">
          <div className="lf-container">
            <SectionHeading
              eyebrow="How It Works"
              title="From basket to ready in five calm steps"
              accentWord="five calm steps"
              className="mb-12"
            />
            <OrderSteps steps={demoOrderSteps} />
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="lf-container py-[var(--lf-section-y)]">
          <SectionHeading
            align="center"
            eyebrow="Pricing"
            title="Clear rates, no hidden fees"
            accentWord="no hidden fees"
            description="Rates below are sample demo prices configured in src/config/business.ts."
            className="mb-12"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {demoPricingTiers.map((tier) => (
              <PricingCard
                key={tier.id}
                tier={tier}
                onSelect={() => handleSelectService(tier.id === 'express-tier' ? 'express' : tier.id === 'wash-iron-tier' ? 'wash-iron' : 'wash-fold')}
              />
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="bg-[var(--lf-soft-blue-tint)] py-[var(--lf-section-y)]">
          <div className="lf-container">
            <SectionHeading
              align="center"
              eyebrow="Customer Stories"
              title="Trusted by busy households"
              accentWord="households"
              className="mb-12"
            />
            <Testimonials
              items={demoTestimonials}
              note="Sample customer quotes shown for template preview purposes."
            />
          </div>
        </section>

        {/* Order Request + Privacy-Protected Tracker */}
        <section id="order-tracking" className="lf-container py-[var(--lf-section-y)]">
          <SectionHeading
            eyebrow="Order & Track"
            title="Book a pickup or check your order"
            accentWord="check your order"
            description="Demo mode: orders and tracking use local mock data with no backend connection."
            className="mb-12"
          />
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <OrderRequestForm
                services={demoServices}
                selectedServiceId={selectedServiceId}
                labels={{
                  heading: 'Request a Laundry Order',
                  subheading: 'Review your summary before confirming.',
                  nameLabel: 'Full name',
                  namePlaceholder: 'e.g. Hannah Lee',
                  phoneLabel: 'WhatsApp / Phone',
                  phonePlaceholder: '+62 812 3456 7890',
                  serviceLabel: 'Service',
                  quantityLabel: 'Estimated weight / items',
                  quantityPlaceholder: 'e.g. 4 kg or 6 shirts',
                  pickupLabel: 'Request doorstep pickup',
                  addressLabel: 'Pickup address',
                  addressPlaceholder: 'Street address, apartment, or landmark',
                  notesLabel: 'Notes (optional)',
                  notesPlaceholder: 'Sensitive skin detergent, hang shirts, etc.',
                  reviewCta: 'Review Order Summary',
                  submitCta: 'Confirm Demo Request',
                  backCta: 'Edit details',
                  summaryTitle: 'Review Your Order',
                  disclaimer: 'Preview mode only — no data is sent to a server.',
                  successTitle: 'Request received (Demo)',
                  successMessage:
                    'Your order summary has been recorded in this preview session. Final weight and pricing are always confirmed after intake.',
                  anotherCta: 'Create another request',
                  weightNotice:
                    'Final weight and price are confirmed by the laundry team after weighing.',
                }}
                onSubmitOrder={async () => {
                  await new Promise((r) => setTimeout(r, 300));
                  return { orderCode: 'DL-DEMO-2026' };
                }}
              />
            </div>

            <div className="lg:col-span-5">
              <OrderTracker
                onTrack={lookupMockOrder}
                labels={{
                  heading: 'Track Order Status',
                  subheading: 'Enter your order code and the last 4 digits of your phone number.',
                  codeLabel: 'Order code',
                  codePlaceholder: 'DL-2026-8F4K',
                  phoneLast4Label: 'Last 4 digits of phone',
                  phoneLast4Placeholder: '4821',
                  searchCta: 'Check Progress',
                  privacyNote:
                    'For your privacy, full names, phone numbers, and pickup addresses are never exposed publicly.',
                  notFound: 'No matching order found. Try the sample code below.',
                  sampleHint: 'Demo code: DL-2026-8F4K (last 4 digits: 4821)',
                  estimatedLabel: 'Estimated ready',
                  totalLabel: 'Total',
                  statusLabels: {
                    received: 'Received',
                    washing: 'Washing',
                    drying: 'Drying',
                    ironing: 'Ironing',
                    ready: 'Ready',
                    completed: 'Completed',
                  },
                  paymentLabels: {
                    unpaid: 'Unpaid',
                    partial: 'Partial',
                    paid: 'Paid',
                  },
                }}
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="lf-container pb-[var(--lf-section-y)]">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="FAQ"
                title="Questions, answered clearly"
                accentWord="clearly"
                description="Everything new customers usually ask before their first drop-off."
              />
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={demoFaqs} />
            </div>
          </div>
        </section>
      </main>

      <ContactFooter
        config={businessConfig}
        navItems={navItems}
        labels={{
          contactTitle: 'Contact & Hours',
          navigationTitle: 'Explore',
          hoursLabel: 'Opening hours',
          whatsappCta: 'Chat on WhatsApp',
          mapsCta: 'Open Maps',
          rightsText: 'All rights reserved.',
        }}
      />
    </div>
  );
}

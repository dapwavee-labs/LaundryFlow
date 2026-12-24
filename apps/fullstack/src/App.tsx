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
import type { OrderStatus, PublicOrderTrackingResult } from '@laundryflow/shared-types';
import {
  businessConfig,
  demoCareCategories,
  demoFaqs,
  demoOrderSteps,
  demoPricingTiers,
  demoServices,
  demoTestimonials,
} from './config/business';
import { isSupabaseConfigured, supabase } from './lib/supabase';

const navItems = [
  { label: 'Beranda', href: '#top' },
  { label: 'Layanan', href: '#services' },
  { label: 'Harga', href: '#pricing' },
  { label: 'Cara Kerja', href: '#how-it-works' },
  { label: 'Lacak Order', href: '#order-tracking' },
  { label: 'Kontak', href: '#contact' },
];

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

const statusOrder: OrderStatus[] = [
  'received',
  'washing',
  'drying',
  'ironing',
  'ready',
  'completed',
];

async function trackOrder(
  orderCode: string,
  phoneLast4: string
): Promise<PublicOrderTrackingResult | null> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.rpc('track_order_public', {
      p_order_code: orderCode,
      p_phone_last4: phoneLast4,
    });
    if (error || !data || !Array.isArray(data) || data.length === 0) {
      return null;
    }
    const row = data[0];
    const st = (row.status as OrderStatus) || 'received';
    return {
      orderCode: row.order_code,
      customerInitial: row.customer_initial,
      serviceName: row.service_summary,
      status: st,
      paymentStatus: row.payment_status,
      totalAmountLabel: formatRupiah(Number(row.final_total || 0)),
      estimatedReadyLabel: row.estimated_ready_at
        ? new Date(row.estimated_ready_at).toLocaleString('id-ID')
        : 'Menunggu konfirmasi',
      updatedAtLabel: new Date(row.updated_at).toLocaleString('id-ID'),
      stepsCompleted: statusOrder.indexOf(st) + 1,
    };
  }

  // Fallback contoh lokal ketika Supabase belum dihubungkan pembeli
  if (orderCode.toUpperCase() === 'DL-2026-8F4K' && phoneLast4 === '4821') {
    return {
      orderCode: 'DL-2026-8F4K',
      customerInitial: 'R***a',
      serviceName: 'Cuci & Setrika (4 kg)',
      status: 'ironing',
      paymentStatus: 'paid',
      totalAmountLabel: 'Rp44.000',
      estimatedReadyLabel: 'Hari ini, 17.30 WIB',
      updatedAtLabel: '10 menit lalu',
      stepsCompleted: 4,
    };
  }
  return null;
}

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
        ctaLabel="Pesan Sekarang"
        ctaHref="#order-tracking"
      />

      <main>
        <Hero
          badge={businessConfig.heroBadge}
          title={businessConfig.heroTitle}
          titleAccent={businessConfig.heroTitleAccent}
          description={businessConfig.heroDescription}
          primaryCtaLabel="Pesan Laundry"
          primaryCtaHref="#order-tracking"
          secondaryCtaLabel="Lihat Layanan"
          secondaryCtaHref="#services"
          imageUrl={businessConfig.heroImage}
          imageAlt={`${businessConfig.businessName} studio laundry modern`}
          trustItems={[
            '1 pelanggan 1 mesin',
            'Deterjen aman di kulit',
            'Lacak status aman',
            'Antar-jemput area lokal',
          ]}
        />

        {/* Pernyataan singkat */}
        <section
          ref={statementReveal.ref}
          className={`lf-container py-16 sm:py-24 lf-reveal ${statementReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[clamp(1.6rem,3.4vw,2.65rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-[var(--lf-ink)]">
              Pakaian bersih, <span className="lf-serif text-[1.12em] font-normal text-[var(--lf-primary)]">harga jelas</span>, dan pelayanan tenang agar urusan cucian tak lagi menyita akhir pekan Anda.
            </p>
          </div>
        </section>

        {/* Layanan */}
        <section id="services" className="lf-container pb-[var(--lf-section-y)]">
          <div className="mb-12">
            <SectionHeading
              eyebrow="Layanan"
              title="Perawatan tepat untuk setiap bahan"
              accentWord="setiap bahan"
              description="Dari pakaian harian, kemeja kerja, hingga bed cover — semua dapat dikonfigurasi oleh pemilik usaha."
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
                ctaLabel="Pilih layanan ini"
                onSelect={() => handleSelectService(service.id)}
              />
            ))}
          </div>
        </section>

        {/* Perbandingan interaktif */}
        <section className="bg-[var(--lf-soft-blue-tint)] py-[var(--lf-section-y)]">
          <div className="lf-container">
            <SectionHeading
              align="center"
              eyebrow="Hasil Perawatan"
              title="Geser untuk melihat perbedaan kerapian"
              accentWord="perbedaan"
              description="Pratinjau interaktif hasil pencucian lembut dan setrika uap yang menjaga tampilan pakaian Anda."
              className="mb-12"
            />
            <FabricCareSlider
              imageUrl="/images/service-ironing.jpg"
              imageAlt="Kemeja linen putih dan navy setelah disetrika uap"
              beforeLabel="Sebelum dirawat"
              afterLabel="Sesudah setrika uap"
              caption="Visual ilustrasi demonstrasi menggunakan foto pakaian studio."
            />
          </div>
        </section>

        {/* Kategori perawatan */}
        <section className="lf-container py-[var(--lf-section-y)]">
          <SectionHeading
            eyebrow="Perawatan Khusus"
            title="Disesuaikan dengan kebutuhan cucian Anda"
            accentWord="kebutuhan cucian"
            description="Pilih kategori untuk melihat standar pemilahan dan proses perawatan kami."
            className="mb-10"
          />
          <CareTabs categories={demoCareCategories} turnaroundLabel="Estimasi" />
        </section>

        {/* Cara Kerja */}
        <section id="how-it-works" className="bg-white border-y border-[var(--lf-line)] py-[var(--lf-section-y)]">
          <div className="lf-container">
            <SectionHeading
              eyebrow="Cara Kerja"
              title="Dari keranjang hingga siap pakai dalam lima langkah"
              accentWord="lima langkah"
              className="mb-12"
            />
            <OrderSteps steps={demoOrderSteps} />
          </div>
        </section>

        {/* Harga */}
        <section id="pricing" className="lf-container py-[var(--lf-section-y)]">
          <SectionHeading
            align="center"
            eyebrow="Daftar Harga"
            title="Harga transparan tanpa biaya tersembunyi"
            accentWord="tanpa biaya tersembunyi"
            description="Harga di bawah adalah data contoh yang bersumber dari konfigurasi bisnis."
            className="mb-12"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {demoPricingTiers.map((tier) => (
              <PricingCard
                key={tier.id}
                tier={tier}
                onSelect={() =>
                  handleSelectService(
                    tier.id === 'express-tier'
                      ? 'express'
                      : tier.id === 'cuci-setrika-tier'
                        ? 'cuci-setrika'
                        : 'cuci-lipat'
                  )
                }
              />
            ))}
          </div>
        </section>

        {/* Testimoni */}
        <section className="bg-[var(--lf-soft-blue-tint)] py-[var(--lf-section-y)]">
          <div className="lf-container">
            <SectionHeading
              align="center"
              eyebrow="Cerita Pelanggan"
              title="Dipercaya oleh rumah tangga sibuk"
              accentWord="rumah tangga"
              className="mb-12"
            />
            <Testimonials
              items={demoTestimonials}
              note="Ulasan contoh ditampilkan untuk keperluan demo desain."
            />
          </div>
        </section>

        {/* Pemesanan & Lacak Order */}
        <section id="order-tracking" className="lf-container py-[var(--lf-section-y)]">
          <SectionHeading
            eyebrow="Pesan & Lacak"
            title="Kirim permintaan laundry atau cek status"
            accentWord="cek status"
            description={
              isSupabaseConfigured
                ? 'Terhubung ke database Supabase bisnis Anda.'
                : 'Mode demo lokal: hubungkan variabel environment Supabase untuk mengaktifkan database.'
            }
            className="mb-12"
          />
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <OrderRequestForm
                services={demoServices}
                selectedServiceId={selectedServiceId}
                labels={{
                  heading: 'Formulir Permintaan Laundry',
                  subheading: 'Periksa ringkasan pesanan Anda sebelum mengirim.',
                  nameLabel: 'Nama lengkap',
                  namePlaceholder: 'Contoh: Rina Pratama',
                  phoneLabel: 'Nomor WhatsApp',
                  phonePlaceholder: '081234567890',
                  serviceLabel: 'Layanan',
                  quantityLabel: 'Perkiraan berat / jumlah',
                  quantityPlaceholder: 'Contoh: 4 kg atau 5 kemeja',
                  pickupLabel: 'Minta penjemputan ke alamat saya',
                  addressLabel: 'Alamat penjemputan',
                  addressPlaceholder: 'Nama jalan, nomor rumah, atau patokan',
                  notesLabel: 'Catatan tambahan (opsional)',
                  notesPlaceholder: 'Contoh: pisah pakaian putih, kemeja digantung',
                  reviewCta: 'Lihat Ringkasan Pesanan',
                  submitCta: 'Kirim Permintaan',
                  backCta: 'Ubah data',
                  summaryTitle: 'Ringkasan Pesanan Anda',
                  disclaimer:
                    'Berat dan harga final akan dikonfirmasi pihak laundry setelah penimbangan.',
                  successTitle: 'Permintaan diterima',
                  successMessage:
                    'Terima kasih! Tim kami akan menghubungi Anda untuk konfirmasi berat serta jadwal penjemputan atau penerimaan.',
                  anotherCta: 'Buat permintaan lain',
                  weightNotice:
                    'Catatan: berat dan total biaya akhir dikonfirmasi setelah penimbangan di outlet.',
                }}
                onSubmitOrder={async () => {
                  await new Promise((r) => setTimeout(r, 300));
                  return { orderCode: 'DL-2026-REQ' };
                }}
              />
            </div>

            <div className="lg:col-span-5">
              <OrderTracker
                onTrack={trackOrder}
                labels={{
                  heading: 'Lacak Status Pesanan',
                  subheading: 'Masukkan kode order dan 4 digit terakhir nomor HP Anda.',
                  codeLabel: 'Kode Order',
                  codePlaceholder: 'DL-2026-8F4K',
                  phoneLast4Label: '4 digit terakhir no. HP',
                  phoneLast4Placeholder: '4821',
                  searchCta: 'Cek Progres',
                  privacyNote:
                    'Demi privasi, nama lengkap, nomor HP penuh, dan alamat tidak pernah ditampilkan secara publik.',
                  notFound: 'Pesanan tidak ditemukan. Periksa kembali kode order dan 4 digit HP.',
                  sampleHint: isSupabaseConfigured
                    ? undefined
                    : 'Contoh kode demo: DL-2026-8F4K (4 digit HP: 4821)',
                  estimatedLabel: 'Estimasi selesai',
                  totalLabel: 'Total',
                  statusLabels: {
                    received: 'Diterima',
                    washing: 'Dicuci',
                    drying: 'Dikeringkan',
                    ironing: 'Disetrika',
                    ready: 'Siap Ambil',
                    completed: 'Selesai',
                  },
                  paymentLabels: {
                    unpaid: 'Belum Lunas',
                    partial: 'Sebagian',
                    paid: 'Lunas',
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
                title="Pertanyaan yang sering diajukan"
                accentWord="sering diajukan"
                description="Informasi penting seputar layanan, harga, penimbangan, dan privasi pelanggan."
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
          contactTitle: 'Kontak & Jam Buka',
          navigationTitle: 'Navigasi',
          hoursLabel: 'Jam operasional',
          whatsappCta: 'Chat WhatsApp',
          mapsCta: 'Buka Google Maps',
          rightsText: 'Seluruh hak cipta dilindungi.',
        }}
      />
    </div>
  );
}

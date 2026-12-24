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
 * Konfigurasi default usaha laundry (Demo Brand: DapLaundry).
 * Pada versi Fullstack terhubung Supabase, data ini juga dapat diatur
 * melalui halaman Admin Settings setelah login Owner.
 */
export const businessConfig: BusinessConfig = {
  businessName: 'DapLaundry',
  businessTagline:
    'Laundry profesional yang membuat pakaian bersih, wangi lembut, rapi, dan siap digunakan kembali tanpa repot.',
  primaryColor: '#287D80',
  secondaryColor: '#183153',
  heroTitle: 'Pakaian bersih.',
  heroTitleAccent: 'Lebih praktis.',
  heroDescription:
    'Layanan cuci, setrika uap, dan dry cleaning dengan harga transparan per kilo atau satuan. Dicuci terpisah per pelanggan dan tersedia antar-jemput.',
  heroImage:
    'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?auto=format&fit=crop&w=1800&q=80',
  heroBadge: 'Buka setiap hari • Tersedia layanan Express',
  whatsappNumber: '+6281234567890',
  contactEmail: 'halo@daplaundry.example',
  address: 'Jl. Melati Raya No. 42, Kebayoran Baru, Jakarta Selatan',
  openingHours: 'Senin – Minggu, 07.00 – 21.00 WIB',
  mapsUrl: 'https://maps.google.com',
  socialLinks: {
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    facebook: 'https://facebook.com',
  },
  currencySymbol: 'Rp',
  locale: 'id',
};

export const demoServices: LaundryService[] = [
  {
    id: 'cuci-lipat',
    slug: 'cuci-lipat',
    title: 'Cuci & Lipat',
    shortDescription: 'Pakaian harian dicuci terpisah, dikeringkan lembut, dan dilipat rapi.',
    description:
      'Cocok untuk pakaian santai harian. Dipisah berdasarkan warna, menggunakan deterjen aman di kulit, dan dikemas rapi.',
    priceLabel: 'Rp8.000',
    unitLabel: 'per kg',
    turnaround: '24–36 jam',
    image: '/images/service-wash-fold.jpg',
    features: ['1 pelanggan 1 mesin', 'Deterjen ramah kulit', 'Lipatan rapi siap masuk lemari'],
    featured: true,
    isActive: true,
  },
  {
    id: 'cuci-setrika',
    slug: 'cuci-setrika',
    title: 'Cuci & Setrika',
    shortDescription: 'Kemeja, celana, dan pakaian kerja rapi dengan setrika uap.',
    description:
      'Proses pencucian lengkap dilanjutkan penyetrikaan uap agar kerah, lengan, dan lipatan terlihat rapi setiap hari.',
    priceLabel: 'Rp11.000',
    unitLabel: 'per kg',
    turnaround: '36–48 jam',
    image: '/images/service-ironing.jpg',
    features: ['Setrika uap anti-kilap', 'Opsi gantung atau lipat', 'Cek kerah & ujung lengan'],
    featured: true,
    isActive: true,
  },
  {
    id: 'express',
    slug: 'express',
    title: 'Laundry Express',
    shortDescription: 'Butuh pakaian bersih hari ini? Prioritas selesai 6 jam.',
    description:
      'Slot mesin prioritas untuk kebutuhan mendesak seperti perjalanan kerja, acara penting, atau cucian menumpuk.',
    priceLabel: 'Rp18.000',
    unitLabel: 'per kg',
    turnaround: '6 jam',
    image:
      'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1200&q=80',
    features: ['Slot mesin prioritas', 'Selesai di hari yang sama', 'Notifikasi siap ambil via WA'],
    isActive: true,
  },
  {
    id: 'dry-cleaning',
    slug: 'dry-cleaning',
    title: 'Dry Cleaning',
    shortDescription: 'Jas, gaun, kebaya, dan bahan halus yang butuh perawatan khusus.',
    description:
      'Perawatan satuan yang menjaga bentuk, warna, serta detail halus pada busana spesial Anda.',
    priceLabel: 'Rp35.000',
    unitLabel: 'per pcs',
    turnaround: '48–72 jam',
    image:
      'https://images.unsplash.com/photo-1489274495757-95c7c837b101?auto=format&fit=crop&w=1200&q=80',
    features: ['Inspeksi bahan terlebih dahulu', 'Cover pelindung gantung', 'Penanganan noda lembut'],
    isActive: true,
  },
  {
    id: 'bedding',
    slug: 'bedding',
    title: 'Bed Cover & Sprei',
    shortDescription: 'Selimut, bed cover, sprei, dan gorden dicuci higienis.',
    description:
      'Menggunakan mesin kapasitas besar agar bilasan bersih maksimal, lembut, bebas apek, dan siap disimpan.',
    priceLabel: 'Rp30.000',
    unitLabel: 'per set',
    turnaround: '48 jam',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
    features: ['Bilasan higienis menyeluruh', 'Pengeringan suhu terjaga', 'Dikemas tas resleting'],
    isActive: true,
  },
];

export const demoCareCategories: CareCategory[] = [
  {
    id: 'harian',
    label: 'Pakaian Harian',
    title: 'Dirawat agar awet dan tetap nyaman dipakai',
    description:
      'Kaos, celana santai, dan pakaian keluarga dipilah sesuai warna agar tidak luntur dan serat kain tetap lembut.',
    highlights: [
      'Pemisahan pakaian terang, gelap, dan berwarna',
      'Putaran lembut menjaga karet dan jahitan',
      'Dilipat rapi berdasarkan jenis pakaian',
    ],
    turnaround: '24–36 jam',
    image: '/images/service-wash-fold.jpg',
  },
  {
    id: 'kantor',
    label: 'Pakaian Kerja',
    title: 'Siap meeting tanpa repot menyetrika di akhir pekan',
    description:
      'Kemeja, blouse, dan celana bahan disetrika uap dengan teliti agar tetap rapi dan nyaman dipakai seharian.',
    highlights: [
      'Fokus kerapian kerah, manset, dan kancing',
      'Pilihan dikembalikan dengan hanger atau lipat',
      'Pengecekan noda ringan sebelum pencucian',
    ],
    turnaround: '36–48 jam',
    image: '/images/service-ironing.jpg',
  },
  {
    id: 'rumah',
    label: 'Sprei & Bed Cover',
    title: 'Sensasi sprei bersih dan segar di rumah',
    description:
      'Tak perlu memaksakan bed cover tebal di mesin cuci rumah. Mesin kapasitas besar kami membersihkan secara menyeluruh.',
    highlights: [
      'Bilasan bersih ramah kulit sensitif',
      'Pengeringan merata agar tetap mengembang',
      'Kemasan rapi anti-debu',
    ],
    turnaround: '48 jam',
    image:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80',
  },
];

export const demoOrderSteps: OrderStepItem[] = [
  {
    number: '01',
    title: 'Pilih layanan',
    description: 'Tentukan Cuci Lipat, Cuci Setrika, Express, atau satuan.',
  },
  {
    number: '02',
    title: 'Buat pesanan',
    description: 'Isi formulir singkat atau minta layanan jemput ke alamat Anda.',
  },
  {
    number: '03',
    title: 'Diproses teliti',
    description: 'Tim menimbang cucian, mengonfirmasi harga final, lalu mencuci.',
  },
  {
    number: '04',
    title: 'Pantau status',
    description: 'Cek progres cucian kapan saja dengan kode order + 4 digit HP.',
  },
  {
    number: '05',
    title: 'Siap digunakan',
    description: 'Pakaian bersih dan wangi siap diambil atau diantar ke rumah.',
  },
];

export const demoPricingTiers: PricingTier[] = [
  {
    id: 'kiloan',
    name: 'Laundry Kiloan',
    description: 'Pilihan hemat untuk kebutuhan pakaian harian.',
    price: 'Rp8.000',
    unit: '/ kg',
    features: [
      'Minimal pemesanan 3 kg',
      '1 pelanggan 1 mesin terpisah',
      'Lipat rapi & kemasan bersih',
      'Estimasi selesai 24–36 jam',
    ],
    ctaLabel: 'Pesan Kiloan',
  },
  {
    id: 'cuci-setrika-tier',
    name: 'Cuci & Setrika',
    description: 'Lengkap dengan setrika uap agar langsung siap pakai.',
    price: 'Rp11.000',
    unit: '/ kg',
    badge: 'Paling Diminati',
    highlighted: true,
    features: [
      'Cuci, kering & setrika uap profesional',
      'Bisa request gantung atau lipat',
      'Pengecekan noda ringan gratis',
      'Kabar otomatis saat pesanan siap',
    ],
    ctaLabel: 'Pilih Cuci & Setrika',
  },
  {
    id: 'express-tier',
    name: 'Express 6 Jam',
    description: 'Prioritas cepat saat cucian butuh dipakai hari ini.',
    price: 'Rp18.000',
    unit: '/ kg',
    badge: 'Kilat',
    features: [
      'Slot mesin prioritas utama',
      'Selesai di hari yang sama',
      'Opsi lipat atau setrika uap',
      'Prioritas konfirmasi WhatsApp',
    ],
    ctaLabel: 'Pesan Express',
  },
];

export const demoTestimonials: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Kemeja kerja selalu kembali rapi dengan wangi lembut yang tidak menyengat. Fitur cek statusnya juga bikin praktis tanpa perlu sering chat.',
    author: 'Rina P.',
    role: 'Pelanggan Cuci & Setrika (contoh)',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Layanan express benar-benar menyelamatkan jadwal dinas. Pagi drop, sore sudah rapi dan siap masuk koper.',
    author: 'Budi S.',
    role: 'Pelanggan Express (contoh)',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'Setiap bulan selalu cuci bed cover dan sprei di sini. Hasilnya bersih, empuk, dan kemasannya rapi.',
    author: 'Nadia W.',
    role: 'Pelanggan Bed Cover & Sprei (contoh)',
    rating: 5,
  },
];

export const demoFaqs: FAQItem[] = [
  {
    id: 'f1',
    question: 'Apakah cucian saya digabung dengan pelanggan lain?',
    answer:
      'Tidak. Setiap pesanan diproses terpisah (1 pelanggan 1 mesin) dan dipilah berdasarkan warna untuk menjaga kebersihan serta mencegah luntur.',
  },
  {
    id: 'f2',
    question: 'Bagaimana penentuan berat dan harga final?',
    answer:
      'Di formulir pemesanan online Anda cukup mengisi perkiraan berat atau jumlah pakaian. Tim akan menimbang saat penerimaan dan mengonfirmasi total final sebelum dicuci.',
  },
  {
    id: 'f3',
    question: 'Apakah tersedia layanan antar-jemput?',
    answer:
      'Ya, kami melayani antar-jemput di area sekitar outlet. Cukup centang opsi permintaan jemput pada formulir pemesanan dan tuliskan alamat lengkap.',
  },
  {
    id: 'f4',
    question: 'Apakah data pribadi saya aman saat melacak pesanan?',
    answer:
      'Aman. Pelacakan publik membutuhkan kombinasi Kode Order acak dan 4 digit terakhir nomor HP. Nomor HP penuh dan alamat tidak pernah ditampilkan ke publik.',
  },
];

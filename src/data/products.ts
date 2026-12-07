export const MINIMUM_ORDER = '½ kodi (10 pcs)';
export const MIXED_COLORS = 'Boleh campur warna';

export interface ProductItem {
  id: string;
  name: string;
  category: 'manset' | 'inner-gamis' | 'legging';
  materials?: string[];
  description?: string;
  colorsCount?: number;
  suitableFor?: string;
  specs?: string[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'manset-baju-panjang',
    name: 'Manset Baju Badan (Lengan Panjang)',
    category: 'manset',
    materials: ['Rayon Super', 'PE Soft', 'Spandex'],
    description: 'Manset atasan pas badan dengan lingkar leher rapi. Bahan elastis, nyaman untuk pakaian dalam harian dan tidak gerah.',
    colorsCount: 30,
    suitableFor: 'Daleman blazer, tunik, kaftan, dan kemeja',
    specs: [
      'Pilihan ukuran: All Size & Jumbo (XXL)',
      'Jahitan rantai pada pundak dan obras benang 4',
      'Pola badan pas dan tidak mudah terangkat saat bergerak'
    ]
  },
  {
    id: 'inner-gamis-kutung',
    name: 'Inner Gamis Kutung (Tanpa Lengan)',
    category: 'inner-gamis',
    materials: ['Rayon Super', 'Spandex'],
    description: 'Dalaman gamis model kutung dengan potongan lurus A-line. Bahan jatuh, adem, dan menyerap keringat dengan baik.',
    colorsCount: 24,
    suitableFor: 'Daleman abaya, outer panjang, cardigan, dan brukat',
    specs: [
      'Panjang standar 130 - 135 cm',
      'Lingkar dada melar nyaman 95 - 115 cm',
      'Pilihan bahan Rayon adem atau Spandex elastis'
    ]
  },
  {
    id: 'inner-gamis-panjang',
    name: 'Inner Gamis Lengan Panjang',
    category: 'inner-gamis',
    materials: ['Rayon Super', 'Spandex'],
    description: 'Gamis dalaman lengan panjang serbaguna. Dapat digunakan sebagai basic dress atau daleman busana muslim transparan.',
    colorsCount: 20,
    suitableFor: 'Basic dress harian, daleman outer brokat, seragam komunitas',
    specs: [
      'Pergelangan tangan nyaman untuk wudhu',
      'Bahan lembut di kulit dan tidak menimbulkan gatal',
      'Bisa dipesan dengan jahitan sambungan lurus'
    ]
  },
  {
    id: 'legging-basic',
    name: 'Legging Panjang Basic',
    category: 'legging',
    materials: ['PE Soft', 'Spandex'],
    description: 'Celana legging panjang elastis sampai mata kaki. Tersedia dalam PE Soft dan Spandex. Varian Spandex lebih lentur dan harganya lebih rendah.',
    colorsCount: 24,
    suitableFor: 'Daleman celana longgar, rok, dan pakaian santai rumah',
    specs: [
      'Elastisitas tinggi dan nyaman untuk aktivitas harian',
      'Tidak mudah pudar setelah dicuci berulang',
      'Jahitan selangkangan dengan obras ganda'
    ]
  },
  {
    id: 'manset-balero',
    name: 'Manset Balero',
    category: 'manset',
  }
];

export const MATERIAL_SPECS = [
  {
    name: 'Rayon Super',
    subtitle: 'Dingin, Lembut, & Jatuh',
    description: 'Serat selulosa dengan sirkulasi udara optimal dan daya serap keringat tinggi. Paling nyaman untuk pakaian dalam harian di iklim tropis.',
    idealFor: 'Inner gamis premium dan manset yang mengutamakan rasa sejuk.',
    characteristics: ['Sangat sejuk di kulit', 'Drape (jatuh) kain anggun', 'Menyerap keringat secara alami'],
    comparison: {
      feel: 'Paling dingin dan menyerap keringat',
      stretch: 'Elastis alami (sedang)',
      drape: 'Sangat jatuh dan mengalir',
      colorfastness: 'Baik',
      price: 'Termahal',
    },
  },
  {
    name: 'PE Soft (Polyester)',
    subtitle: 'Lembut & Tahan Lama',
    description: 'Bahan serat polyester yang diproses agar lembut di kulit. Warnanya tahan cuci dan kainnya cepat kering.',
    idealFor: 'Seller yang menyasar segmen pasar massal atau toko grosir daerah.',
    characteristics: ['Warna kain tidak mudah luntur', 'Kuat dan cepat kering saat dijemur'],
    comparison: {
      feel: 'Ringan dan halus',
      stretch: 'Elastis sedang',
      drape: 'Jatuh sedang',
      colorfastness: 'Tahan cuci',
      price: 'Menengah',
    },
  },
  {
    name: 'Spandex Premium',
    subtitle: 'Elastis 4 Arah & Pas di Badan',
    description: 'Bahan dengan elastisitas tinggi yang mengikuti lekuk tubuh tanpa terasa menekan. Tahan lama dan kembali ke bentuk semula setelah dicuci.',
    idealFor: 'Manset baju, legging panjang, dan pakaian dalam yang membutuhkan fleksibilitas ukuran.',
    characteristics: ['Elastis 4 arah', 'Tidak mudah kusut', 'Awet dan tidak cepat melar'],
    comparison: {
      feel: 'Halus dan lentur',
      stretch: 'Sangat elastis (4 arah)',
      drape: 'Pas badan',
      colorfastness: 'Baik',
      price: 'Termurah',
    },
  }
];

export const WHOLESALE_TIERS = [
  {
    name: 'Skala Uji Coba (Tester)',
    contactLabel: 'Tanya pesanan tester',
    quantity: MINIMUM_ORDER,
    target: 'Untuk seller atau toko baru yang ingin memeriksa fisik bahan dan kualitas jahitan.',
    perks: [
      MIXED_COLORS,
      'Tersedia foto produk tanpa watermark untuk katalog',
      'Pengiriman via ekspedisi reguler atau kargo'
    ],
    waMessage: `Halo Admin ACD Collection, saya ingin memesan paket tester ${MINIMUM_ORDER} dengan campur warna. Mohon info pilihan warnanya.`
  },
  {
    name: 'Skala Toko / Olshop',
    contactLabel: 'Tanya pesanan toko',
    quantity: '1–5 kodi (20–100 pcs)',
    target: 'Untuk pemilik toko busana muslim, butik, dan olshop yang membutuhkan pasokan rutin.',
    perks: [
      'Harga grosir bertingkat (potongan per pcs)',
      'Bisa campur model dan serian warna lengkap',
      'Garansi tukar produk jika ada cacat jahitan pabrik'
    ],
    waMessage: 'Halo Admin ACD Collection, saya pemilik toko/olshop. Saya ingin memesan 1-5 kodi dan meminta pricelist grosir.'
  },
  {
    name: 'Partai Besar / Bal Kargo',
    contactLabel: 'Tanya pesanan partai besar',
    quantity: '1 bal (100–500+ pcs)',
    target: 'Untuk agen, distributor daerah, dan pedagang pasar grosir.',
    perks: [
      'Harga tangan pertama langsung dari konveksi',
      'Pengiriman kargo koli murah (Indah Kargo, Dakota, JTR, dll)',
      'Dukungan white-label (polos tanpa label merk kami)'
    ],
    waMessage: 'Halo Admin ACD Collection, saya ingin menanyakan harga pabrik untuk pemesanan partai besar (bal-balan kargo).'
  }
];

export const FAQS = [
  {
    q: 'Berapa minimum pemesanan grosir?',
    a: `Minimum pemesanan grosir adalah ${MINIMUM_ORDER}. Anda boleh mencampur warna dalam pesanan tersebut.`
  },
  {
    q: 'Di mana lokasi fisik toko ACD Collection?',
    a: 'Toko fisik dan gudang kami berlokasi di Thamrin City dan Pasar Tanah Abang, Jakarta Pusat. Anda dapat berkunjung langsung untuk melihat bahan atau melakukan transaksi tatap muka.'
  },
  {
    q: 'Apakah pesanan boleh campur warna?',
    a: `Boleh, termasuk untuk pesanan minimum ${MINIMUM_ORDER}. Pilih kombinasi warna dari stok yang tersedia, termasuk warna dasar dan pastel.`
  },
  {
    q: 'Bagaimana prosedur pengiriman untuk luar kota / luar pulau?',
    a: 'Kami biasa mengirim melalui ekspedisi kargo seperti Indah Logistik, Dakota Cargo, JNE Trucking (JTR), Baraka, atau kargo langganan Anda di area Tanah Abang. Barang dibungkus karung rapat berlapis plastik untuk menjaga keamanan produk.'
  },
  {
    q: 'Apakah produk bisa dipesan polos tanpa label (white-label)?',
    a: 'Bisa. Produk kami tidak menggunakan label luar yang mencolok sehingga Anda dapat memasang hangtag atau kemasan dengan merk toko Anda sendiri.'
  }
];

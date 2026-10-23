export interface ProductItem {
  id: string;
  name: string;
  category: 'manset' | 'inner-gamis' | 'legging';
  materials: string[];
  description: string;
  moq: string;
  colorsCount: number;
  suitableFor: string;
  specs: string[];
  image: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'manset-baju-panjang',
    name: 'Manset Baju Badan (Lengan Panjang)',
    category: 'manset',
    materials: ['Rayon Super', 'Spandex', 'PE Soft'],
    description: 'Manset atasan pas badan dengan lingkar leher rapi. Bahan elastis, nyaman untuk pakaian dalam harian dan tidak gerah.',
    moq: '1 Lusin (12 pcs)',
    colorsCount: 30,
    suitableFor: 'Daleman blazer, tunik, kaftan, dan kemeja',
    image: '/images/products/manset-baju.jpg',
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
    moq: '1 Kodi (20 pcs)',
    colorsCount: 24,
    suitableFor: 'Daleman abaya, outer panjang, cardigan, dan brukat',
    image: '/images/products/inner-gamis.jpg',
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
    moq: '1 Kodi (20 pcs)',
    colorsCount: 20,
    suitableFor: 'Basic dress harian, daleman outer brokat, seragam komunitas',
    image: '/images/products/inner-gamis.jpg',
    specs: [
      'Pergelangan tangan nyaman untuk wudhu',
      'Bahan lembut di kulit dan tidak menimbulkan gatal',
      'Bisa dipesan dengan jahitan sambungan lurus'
    ]
  },
  {
    id: 'legging-wudhu',
    name: 'Legging Wudhu Muslimah',
    category: 'legging',
    materials: ['Spandex', 'Rayon Super'],
    description: 'Celana legging dengan bukaan di telapak kaki untuk kemudahan saat berwudhu tanpa perlu membuka celana.',
    moq: '1 Lusin (12 pcs)',
    colorsCount: 16,
    suitableFor: 'Perjalanan umroh/haji, daleman rok panjang dan gamis',
    image: '/images/products/legging-lipat.jpg',
    specs: [
      'Lubang telapak kaki elastis dan tidak mudah koyak',
      'Karet pinggang elastis tebal dan nyaman',
      'Tersedia ukuran Standar dan Jumbo'
    ]
  },
  {
    id: 'legging-basic',
    name: 'Legging Panjang Basic',
    category: 'legging',
    materials: ['Spandex', 'PE Soft'],
    description: 'Celana legging panjang elastis sampai mata kaki. Pilihan bahan PE untuk harga ekonomis atau Spandex untuk kelenturan maksimal.',
    moq: '1 Kodi (20 pcs)',
    colorsCount: 24,
    suitableFor: 'Daleman celana longgar, rok, dan pakaian santai rumah',
    image: '/images/products/legging-lipat.jpg',
    specs: [
      'Elastisitas tinggi dan nyaman untuk aktivitas harian',
      'Tidak mudah pudar setelah dicuci berulang',
      'Jahitan selangkangan dengan obras ganda'
    ]
  },
  {
    id: 'manset-leher-turtleneck',
    name: 'Manset Leher / Turtleneck',
    category: 'manset',
    materials: ['Spandex', 'Rayon Super'],
    description: 'Dalaman penutup leher dan dada atas untuk melengkapi pemakaian jilbab pashmina atau busana kerah terbuka.',
    moq: '1 Lusin (12 pcs)',
    colorsCount: 24,
    suitableFor: 'Pelengkap pashmina, kemeja kerah terbuka, seragam kerja',
    image: '/images/products/manset-baju.jpg',
    specs: [
      'Kerah elastis tegak, tidak mudah kendur',
      'Menutup area dada atas dan punggung',
      'Kain ringan dan mudah kering'
    ]
  },
  {
    id: 'manset-tangan-handsock',
    name: 'Manset Tangan / Handsock',
    category: 'manset',
    materials: ['Spandex', 'PE Soft'],
    description: 'Sambungan lengan dari pergelangan hingga atas siku. Pilihan model cincin jempol atau model manset lurus.',
    moq: '2 Lusin (24 pasang)',
    colorsCount: 20,
    suitableFor: 'Pelengkap pakaian lengan pendek/tiga perempat, berkendara',
    image: '/images/products/manset-baju.jpg',
    specs: [
      'Karet penahan di bagian atas tidak mudah merosot',
      'Jahitan lubang jempol rapi',
      'Kemasan plastik rapi per pasang'
    ]
  }
];

export const MATERIAL_SPECS = [
  {
    name: 'Rayon Super',
    subtitle: 'Dingin, Lembut, & Jatuh',
    description: 'Serat selulosa dengan sirkulasi udara optimal dan daya serap keringat tinggi. Paling nyaman untuk pakaian dalam harian di iklim tropis.',
    idealFor: 'Inner gamis premium dan manset yang mengutamakan rasa sejuk.',
    characteristics: ['Sangat sejuk di kulit', 'Drape (jatuh) kain anggun', 'Menyerap keringat secara alami']
  },
  {
    name: 'Spandex Premium',
    subtitle: 'Elastis 4 Arah & Pas di Badan',
    description: 'Bahan dengan elastisitas tinggi yang mengikuti lekuk tubuh tanpa terasa menekan. Tahan lama dan kembali ke bentuk semula setelah dicuci.',
    idealFor: 'Manset baju, legging wudhu, dan pakaian dalam yang membutuhkan fleksibilitas ukuran.',
    characteristics: ['Elastis 4 arah', 'Tidak mudah kusut', 'Awet dan tidak cepat melar']
  },
  {
    name: 'PE Soft (Polyester)',
    subtitle: 'Ekonomis & Tahan Lama',
    description: 'Bahan serat polyester yang diproses agar lembut di kulit. Memiliki ketahanan warna sangat baik dan harga modal paling terjangkau untuk penjualan partai besar.',
    idealFor: 'Seller yang menyasar segmen pasar massal atau toko grosir daerah.',
    characteristics: ['Harga modal paling terjangkau', 'Warna kain tidak mudah luntur', 'Kuat dan cepat kering saat dijemur']
  }
];

export const WHOLESALE_TIERS = [
  {
    name: 'Skala Uji Coba (Tester)',
    moq: '1 Lusin (12 pcs)',
    target: 'Untuk seller atau toko baru yang ingin memeriksa fisik bahan dan kualitas jahitan.',
    perks: [
      'Bisa campur warna dalam 1 model',
      'Tersedia foto produk tanpa watermark untuk katalog',
      'Pengiriman via ekspedisi reguler atau kargo'
    ],
    waMessage: 'Halo Admin ACD Collection, saya ingin mencoba order paket tester 1 lusin untuk cek bahan dan jahitan.'
  },
  {
    name: 'Skala Toko / Olshop',
    moq: '1 - 5 Kodi (20 - 100 pcs)',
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
    moq: '1 Bal (100 - 500+ pcs)',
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
    q: 'Apakah bisa memesan dalam jumlah kecil (satuan)?',
    a: 'ACD Collection melayani sistem grosir B2B untuk pedagang, toko, dan reseller. Pembelian minimal adalah 1 lusin (12 pcs) atau 1 kodi (20 pcs). Untuk permulaan, Anda dapat mengambil 1 lusin untuk uji kualitas bahan.'
  },
  {
    q: 'Di mana lokasi fisik toko ACD Collection?',
    a: 'Toko fisik dan gudang kami berlokasi di Thamrin City dan Pasar Tanah Abang, Jakarta Pusat. Anda dapat berkunjung langsung untuk melihat bahan atau melakukan transaksi tatap muka.'
  },
  {
    q: 'Apakah warna dalam satu kodi bisa dicampur?',
    a: 'Bisa. Kami menyediakan serian warna dasar (hitam, putih, mocca, navy) serta serian warna pastel. Komposisi warna dapat disesuaikan dengan permintaan toko Anda.'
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

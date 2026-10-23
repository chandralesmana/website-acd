import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://acdcollection.com'),
  title: 'ACD Collection - Supplier Grosir Inner Muslim Wanita Tangan Pertama | Thamrin City & Tanah Abang',
  description: 'Supplier tangan pertama spesialis inner muslim wanita untuk toko & reseller: Manset Baju, Inner Gamis, Legging Wudhu. Bahan Spandex Premium, Rayon Super, PE Soft. Grosir lusinan, kodi, & bal kargo murah se-Indonesia.',
  keywords: [
    'supplier inner muslim',
    'grosir manset tanah abang',
    'supplier manset thamrin city',
    'grosir inner gamis rayon',
    'produsen manset tangan pertama',
    'supplier legging wudhu',
    'vendor baju muslim kodi',
    'ACD Collection',
    'Dona Collection tanah abang'
  ],
  authors: [{ name: 'ACD Collection' }],
  creator: 'ACD Collection (By. Dona Collection)',
  openGraph: {
    title: 'ACD Collection - Supplier Grosir Inner Muslim Tangan Pertama',
    description: 'Pusat grosir inner gamis, manset, & legging bahan Rayon Super & Spandex langsung konveksi. Lokasi Thamrin City & Tanah Abang Jakarta Pusat.',
    url: 'https://acdcollection.com',
    siteName: 'ACD Collection Grosir B2B',
    images: [
      {
        url: '/images/acd-logo.png',
        width: 787,
        height: 418,
        alt: 'ACD Collection By Dona Collection Logo',
      },
    ],
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ACD Collection - Supplier Grosir Inner Muslim Wanita',
    description: 'Supplier tangan pertama inner gamis, manset, dan legging bahan Spandex & Rayon. Thamrin City & Tanah Abang Jakarta.',
    images: ['/images/acd-logo.png'],
  },
  icons: {
    icon: '/images/acd-logo.png',
    apple: '/images/acd-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WholesaleStore',
    name: 'ACD Collection (By. Dona Collection)',
    image: 'https://acdcollection.com/images/acd-logo.png',
    description: 'Supplier dan grosir tangan pertama busana inner muslim wanita di Thamrin City dan Pasar Tanah Abang Jakarta Pusat.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Pusat Grosir Thamrin City & Pasar Tanah Abang',
      addressLocality: 'Jakarta Pusat',
      addressRegion: 'DKI Jakarta',
      postalCode: '10240',
      addressCountry: 'ID'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '-6.1938',
      longitude: '106.8188'
    },
    telephone: '+6281234567890',
    priceRange: 'Rp (Grosir Partai / Kodi)',
    currenciesAccepted: 'IDR',
    paymentAccepted: 'Bank Transfer, Cash on Store',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],
        opens: '08:00',
        closes: '17:00'
      }
    ]
  };

  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

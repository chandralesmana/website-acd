import { MessageCircle } from 'lucide-react';
import { AcdLogo } from './AcdLogo';
import { MobileNavigation } from './MobileNavigation';
import { WhatsAppShortcut } from './WhatsAppShortcut';

const navigation = [
  { href: '#katalog', label: 'Katalog' },
  { href: '#bahan', label: 'Bahan' },
  { href: '#grosir', label: 'Pesanan grosir' },
  { href: '#pengiriman', label: 'Pengiriman' },
  { href: '#faq', label: 'FAQ' },
];

const waUrl =
  'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo Admin ACD Collection, saya ingin meminta katalog dan daftar harga grosir inner muslim.');

export function Navbar() {
  const salesLink = (
    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="action action-blue">
      <MessageCircle aria-hidden="true" size={17} strokeWidth={1.75} />
      Hubungi sales
    </a>
  );

  return (
    <header className="site-header sticky top-0 z-50">
      <div className="site-shell flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <a href="/" className="flex shrink-0 items-center gap-3">
          <AcdLogo eager />
          <span className="hidden border-l border-[var(--line)] pl-3 text-sm font-extrabold sm:inline">Grosir inner muslim</span>
          <span className="sr-only">Beranda</span>
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} className="nav-link">{label}</a>
          ))}
        </nav>
        <div className="hidden lg:block">{salesLink}</div>
        <div className="flex items-center gap-2 lg:hidden">
          <WhatsAppShortcut />
          <MobileNavigation>
            <nav aria-label="Navigasi utama" className="site-shell grid gap-1 py-4">
              {navigation.map(({ href, label }) => (
                <a key={href} href={href} className="nav-link border-b border-[var(--line)]">{label}</a>
              ))}
            </nav>
          </MobileNavigation>
        </div>
      </div>
    </header>
  );
}

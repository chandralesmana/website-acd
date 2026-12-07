import { MessageCircle } from 'lucide-react';
import { AcdLogo } from './AcdLogo';

const waUrl = 'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo Admin ACD Collection, saya ingin bertanya seputar grosir.');

export function Footer() {
  return (
    <footer className="on-blue bg-[var(--blue-deep)] py-9 sm:py-12">
      <div className="site-shell">
        <div className="grid gap-x-12 gap-y-6 pb-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)_minmax(0,2fr)]">
          <div>
            <AcdLogo />
            <p className="mt-3 max-w-[36ch] text-sm leading-relaxed text-[var(--on-blue-muted)]">
              ACD Collection by Dona Collection, konveksi dan grosir inner muslim wanita.
            </p>
          </div>
          <div>
            <h2 className="group-heading">Kunjungi toko</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--on-blue-muted)]">
              Thamrin City dan Pasar Tanah Abang, Jakarta Pusat.
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--on-blue-muted)]">Setiap hari, 08.00–17.00 WIB</p>
          </div>
          <div>
            <h2 className="group-heading">Kontak grosir</h2>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-extrabold text-[var(--gold)] underline underline-offset-4 hover:decoration-2">
              <MessageCircle aria-hidden="true" size={18} strokeWidth={1.75} />
              WhatsApp 0812-3456-7890
            </a>
          </div>
        </div>
        <p className="border-t border-[var(--on-blue-line)] pt-5 text-sm text-[var(--on-blue-muted)]">
          © {new Date().getFullYear()} ACD Collection
        </p>
      </div>
    </footer>
  );
}

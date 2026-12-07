import { MessageCircle } from 'lucide-react';
import { MINIMUM_ORDER } from '@/data/products';

const waUrl =
  'https://wa.me/6281234567890?text=' +
  encodeURIComponent(
    'Halo Admin ACD Collection, saya pemilik toko/reseller. Saya ingin mendapatkan katalog dan daftar harga grosir terbaru.'
  );

const orderFacts = [
  ['Minimum pesanan', MINIMUM_ORDER + ', boleh campur warna'],
  ['Label sendiri', 'Bisa pesan produk polos'],
  ['Pengiriman', 'Kargo ke seluruh Indonesia'],
  ['Toko', 'Thamrin City dan Tanah Abang'],
];

export function Hero() {
  return (
    <section className="site-shell pt-4 sm:pt-6" aria-labelledby="hero-title">
      <div className="grid lg:min-h-[29rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="hero-content on-blue grid">
          <p className="mb-4 text-sm font-bold text-[var(--on-blue-muted)]">
            Konveksi tangan pertama di Jakarta
          </p>
          <h1 id="hero-title" className="hero-title display-type">
            <span className="block">Inner muslim</span> untuk stok toko
          </h1>
          <p className="mt-5 max-w-[36ch] leading-relaxed text-[var(--on-blue-muted)]">
            Grosir manset, inner gamis, dan legging untuk toko, butik, dan reseller.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href={waUrl} target="_blank" rel="noopener noreferrer" className="action action-gold">
              <MessageCircle aria-hidden="true" size={18} strokeWidth={1.75} />
              Minta daftar harga
            </a>
            <a href="#katalog" className="action action-outline">Lihat katalog</a>
          </div>
        </div>

        <div className="grid grid-rows-[1fr_auto] border border-[var(--line)] lg:border-l-0">
          <div className="relative aspect-[8/5] overflow-hidden bg-[var(--tint)] sm:aspect-[2/1] lg:aspect-auto">
            <img
              src="/images/hero-banner.webp"
              alt="Manset hitam, legging hitam, dan inner gamis warna krem"
              width={1024}
              height={571}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-right lg:left-auto lg:w-[116%] lg:max-w-none"
            />
          </div>
          <ul className="hero-caption">
            <li>Manset</li>
            <li>Legging</li>
            <li>Inner gamis</li>
          </ul>
        </div>
      </div>

      <dl className="order-facts">
        {orderFacts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

import { MapPin } from 'lucide-react';

const carriers = [
  ['Indah Logistik Cargo', 'Kargo darat dan laut ke seluruh provinsi.'],
  ['Dakota Cargo', 'Pengiriman ke Jawa, Bali, dan Sumatera.'],
  ['JNE Trucking (JTR)', 'Kargo darat dengan pelacakan resi online.'],
  ['Baraka Sarana Tama', 'Pengiriman tekstil ke Sumatera dan Jawa.'],
  ['Sentral Cargo', 'Pilihan pengiriman melalui udara dan darat.'],
];

export function CargoShipping() {
  return (
    <section id="pengiriman" aria-labelledby="shipping-title" className="section-space border-y border-[var(--line)]">
      <div className="site-shell grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:gap-16">
        <div>
          <h2 id="shipping-title" className="section-heading">Pengiriman &amp; ambil di toko</h2>
          <p className="section-intro">
            Ambil pesanan langsung di Jakarta Pusat atau gunakan kargo untuk kiriman koli dan bal ke luar kota.
          </p>
          <div className="on-blue mt-6 p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-2">
              <MapPin aria-hidden="true" size={20} strokeWidth={1.75} className="shrink-0 text-[var(--gold)]" />
              <h3 className="group-heading">Thamrin City &amp; Pasar Tanah Abang</h3>
            </div>
            <dl className="space-y-3 border-t border-[var(--on-blue-line)] pt-4 text-sm">
              <div>
                <dt className="font-extrabold">Jam toko</dt>
                <dd className="mt-1 text-[var(--on-blue-muted)]">Senin–Minggu, 08.00–17.00 WIB</dd>
              </div>
              <div>
                <dt className="font-extrabold">Kemasan kargo</dt>
                <dd className="mt-1 text-[var(--on-blue-muted)]">Karung bal berlapis plastik.</dd>
              </div>
            </dl>
          </div>
        </div>

        <div>
          <h3 className="group-heading mb-3">Ekspedisi kargo rekanan</h3>
          <dl className="border-t border-[var(--line)] text-sm">
            {carriers.map(([name, description]) => (
              <div key={name} className="grid gap-x-5 gap-y-1 border-b border-[var(--line)] py-3 sm:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
                <dt className="font-extrabold">{name}</dt>
                <dd className="leading-relaxed text-[var(--muted)]">{description}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-[var(--muted)]">
            Sudah punya ekspedisi langganan? Kami bisa mengantar pesanan ke pool kargo di area Tanah Abang.
          </p>
        </div>
      </div>
    </section>
  );
}

import { ChevronDown } from 'lucide-react';
import { MATERIAL_SPECS } from '@/data/products';

const comparisonRows = [
  ['Harga grosir', 'price'],
  ['Sensasi di kulit', 'feel'],
  ['Kelenturan', 'stretch'],
  ['Jatuh kain', 'drape'],
  ['Ketahanan warna', 'colorfastness'],
] as const;

export function MaterialGuide() {
  return (
    <section id="bahan" aria-labelledby="material-title" className="section-space bg-[var(--tint)]">
      <div className="site-shell">
        <div className="grid gap-7 md:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] md:gap-10 lg:gap-16">
          <div>
            <h2 id="material-title" className="section-heading">Panduan bahan</h2>
            <p className="section-intro">
              Bandingkan bahan dari harga grosir tertinggi ke terendah, berikut rasa di kulit, kelenturan, dan jatuh kainnya.
            </p>
            <img
              src="/images/fabric-drape-640.webp"
              srcSet="/images/fabric-drape-640.webp 640w, /images/fabric-drape-1024.webp 1024w"
              sizes="(min-width: 1408px) 548px, (min-width: 768px) 41vw, calc(100vw - 2rem)"
              width={1024}
              height={571}
              loading="lazy"
              decoding="async"
              alt="Kain yang menjuntai memperlihatkan lipatan dan teksturnya"
              className="mt-6 aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="border-t border-[var(--line)]">
            {MATERIAL_SPECS.map((material) => (
              <div key={material.name} className="border-b border-[var(--line)] py-5">
                <h3 className="group-heading">{material.name}</h3>
                <p className="mt-1 text-sm font-extrabold text-[var(--blue)]">{material.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{material.description}</p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  <strong className="text-[var(--ink)]">Cocok untuk</strong> {material.idealFor}
                </p>
                <details className="mt-1 text-sm">
                  <summary className="disclosure w-fit gap-2 text-[var(--blue)]">
                    Ciri kain
                    <ChevronDown aria-hidden="true" size={16} strokeWidth={1.75} />
                  </summary>
                  <ul className="list-disc space-y-1 ps-5 text-[var(--muted)]">
                    {material.characteristics.map((feature) => <li key={feature}>{feature}</li>)}
                  </ul>
                </details>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 bg-[var(--surface)] sm:mt-14">
          <div className="border-b border-[var(--line)] p-4 sm:px-6">
            <h3 id="perbandingan-bahan" className="group-heading">Perbandingan bahan</h3>
            <p className="mt-1 text-sm text-[var(--muted)] sm:hidden">Geser tabel untuk melihat semua bahan.</p>
          </div>
          <div className="compare-scroll" role="region" aria-labelledby="perbandingan-bahan" tabIndex={0}>
            <table className="material-table text-sm">
              <thead>
                <tr>
                  <th scope="col">Karakteristik</th>
                  {MATERIAL_SPECS.map(({ name }) => <th key={name} scope="col">{name}</th>)}
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map(([label, field]) => (
                  <tr key={field}>
                    <th scope="row">{label}</th>
                    {MATERIAL_SPECS.map((material) => (
                      <td key={material.name} className="text-[var(--muted)]">{material.comparison[field]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

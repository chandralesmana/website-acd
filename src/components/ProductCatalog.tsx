import { Check, ChevronDown } from 'lucide-react';
import { MINIMUM_ORDER, MIXED_COLORS, PRODUCTS, type ProductItem } from '@/data/products';

const groups = [
  { id: 'manset', name: 'Manset', image: '/images/products/manset-baju', alt: 'Manset baju badan lengan panjang' },
  { id: 'inner-gamis', name: 'Inner gamis', image: '/images/products/inner-gamis', alt: 'Contoh produk kategori inner gamis' },
  { id: 'legging', name: 'Legging', image: '/images/products/legging-lipat', alt: 'Contoh produk kategori legging' },
] as const satisfies ReadonlyArray<{ id: ProductItem['category']; name: string; image: string; alt: string }>;

function ProductRow({ item }: { item: ProductItem }) {
  const materials = item.materials?.join(', ');
  const text = 'Halo Admin ACD Collection, saya mau tanya harga grosir untuk produk: ' +
    (materials ? `${item.name} (${materials})` : item.name) + '.';
  const href = 'https://wa.me/6281234567890?text=' + encodeURIComponent(text);

  return (
    <article className="catalog-item">
      <div className="flex items-start justify-between gap-x-4 gap-y-1 max-sm:flex-wrap">
        <div>
          <h4 className="text-base font-extrabold leading-snug">{item.name}</h4>
          <p className="mt-1 text-sm text-[var(--muted)]">{materials ?? 'Tanyakan pilihan bahan, ukuran, dan warna.'}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'Tanya harga ' + item.name + ' via WhatsApp'}
          className="text-action shrink-0"
        >
          Tanya harga
        </a>
      </div>
      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[var(--muted)]">
        <p><strong className="text-[var(--ink)]">Min.</strong> {MINIMUM_ORDER}</p>
        {item.colorsCount !== undefined && <p>{item.colorsCount}+ pilihan warna</p>}
      </div>
      {(item.description || Boolean(item.specs?.length)) && (
        <details className="mt-1 text-sm">
          <summary className="disclosure w-fit gap-2 text-[var(--blue)]">
            Detail produk
            <ChevronDown aria-hidden="true" size={16} strokeWidth={1.75} />
          </summary>
          <div className="space-y-2 pb-3 text-[var(--muted)]">
            {item.description && <p>{item.description}</p>}
            {item.specs && item.specs.length > 0 && (
              <ul className="list-disc space-y-1 ps-5">
                {item.specs.map((specification) => <li key={specification}>{specification}</li>)}
              </ul>
            )}
          </div>
        </details>
      )}
    </article>
  );
}

export function ProductCatalog() {
  return (
    <section id="katalog" aria-labelledby="catalog-title" className="catalog section-space">
      <div className="site-shell">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-5">
          <div>
            <h2 id="catalog-title" className="section-heading">Katalog grosir</h2>
            <p className="section-intro">Minimum pesanan {MINIMUM_ORDER}. {MIXED_COLORS}.</p>
          </div>
          <fieldset className="catalog-filter">
            <legend className="sr-only">Saring produk berdasarkan kategori</legend>
            {[{ id: 'all', name: 'Semua' }, ...groups].map(({ id, name }) => (
              <label key={id}>
                <input type="radio" name="katalog-kategori" value={id} defaultChecked={id === 'all'} className="sr-only" />
                <span>
                  <Check aria-hidden="true" size={14} strokeWidth={1.75} />
                  {name}
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        {groups.map(({ id, name, image, alt }) => {
          const items = PRODUCTS.filter((item) => item.category === id);
          if (!items.length) return null;

          return (
            <section key={id} data-category={id} className="catalog-group" aria-labelledby={'kelompok-' + id}>
              <div>
                <div className="mb-2 flex items-center gap-2.5">
                  <span aria-hidden="true" className="h-2 w-4 bg-[var(--gold)]" />
                  <h3 id={'kelompok-' + id} className="group-heading">{name}</h3>
                </div>
                <img
                  src={image + '-640.webp'}
                  srcSet={image + '-384.webp 384w, ' + image + '-640.webp 640w, ' + image + '-1024.webp 1024w'}
                  sizes="(min-width: 1408px) 375px, (min-width: 768px) 28vw, calc(100vw - 2rem)"
                  width={1024}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  alt={alt}
                  className="aspect-[16/10] w-full bg-[var(--tint)] object-cover md:aspect-[5/4]"
                />
              </div>
              <div className="md:pt-5">
                {items.map((item) => <ProductRow key={item.id} item={item} />)}
              </div>
            </section>
          );
        })}

        <aside className="mt-3 flex flex-wrap items-center justify-between gap-x-8 gap-y-1 bg-[var(--tint)] px-4 py-3 sm:px-6">
          <div>
            <h3 className="text-base font-extrabold">Pakai label toko sendiri?</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">Semua produk bisa dikirim polos tanpa hangtag ACD.</p>
          </div>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Admin%20ACD%20Collection,%20saya%20mau%20konsultasi%20pemesanan%20polos%20(white-label)."
            target="_blank"
            rel="noopener noreferrer"
            className="text-action"
          >
            Tanya pesanan polos
          </a>
        </aside>
      </div>
    </section>
  );
}

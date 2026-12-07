import { MINIMUM_ORDER, MIXED_COLORS, WHOLESALE_TIERS } from '@/data/products';

export function WholesalePricing() {
  return (
    <section id="grosir" aria-labelledby="wholesale-title" className="section-space bg-[var(--surface)]">
      <div className="site-shell grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <h2 id="wholesale-title" className="section-heading">Pilihan pesanan grosir</h2>
          <p className="section-intro">Minimum pesanan {MINIMUM_ORDER}. {MIXED_COLORS}.</p>
        </div>
        <div className="border-t border-[var(--line)]">
          {WHOLESALE_TIERS.map((tier) => {
            const href = 'https://wa.me/6281234567890?text=' + encodeURIComponent(tier.waMessage);

            return (
              <article key={tier.name} className="grid gap-3 border-b border-[var(--line)] py-5 sm:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] sm:gap-5">
                <div>
                  <p className="text-sm font-extrabold text-[var(--blue)] tabular-nums">{tier.quantity}</p>
                  <h3 className="group-heading mt-1">{tier.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{tier.target}</p>
                </div>
                <div className="sm:pt-1">
                  <ul className="list-disc space-y-1 ps-5 text-sm leading-relaxed text-[var(--muted)]">
                    {tier.perks.map((perk) => <li key={perk}>{perk}</li>)}
                  </ul>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="text-action mt-1">
                    {tier.contactLabel}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

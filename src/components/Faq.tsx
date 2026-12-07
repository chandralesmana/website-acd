import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/data/products';

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-space bg-[var(--surface)]">
      <div className="site-shell grid gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div>
          <h2 id="faq-title" className="section-heading">Tanya jawab</h2>
          <p className="section-intro">Seputar jumlah pesanan, pilihan warna, dan pengiriman.</p>
        </div>
        <div className="border-t border-[var(--line)]">
          {FAQS.map((item, index) => (
            <details key={item.q} name="faq" open={index === 0} className="border-b border-[var(--line)]">
              <summary className="disclosure py-3 leading-snug">
                {item.q}
                <ChevronDown aria-hidden="true" size={18} strokeWidth={1.75} />
              </summary>
              <p className="max-w-[62ch] pb-4 text-sm leading-relaxed text-[var(--muted)]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

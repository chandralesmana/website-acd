import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProductCatalog } from '@/components/ProductCatalog';
import { MaterialGuide } from '@/components/MaterialGuide';
import { WholesalePricing } from '@/components/WholesalePricing';
import { CargoShipping } from '@/components/CargoShipping';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only z-[60] rounded-[var(--radius-control)] bg-[var(--surface)] p-3 font-bold text-[var(--blue)] focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten" tabIndex={-1} className="flex-1">
        <Hero />
        <ProductCatalog />
        <MaterialGuide />
        <WholesalePricing />
        <CargoShipping />
        <Faq />
      </main>
      <Footer />
    </>
  );
}

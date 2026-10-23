import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { ProductCatalog } from '@/components/ProductCatalog';
import { MaterialGuide } from '@/components/MaterialGuide';
import { WholesalePricing } from '@/components/WholesalePricing';
import { CargoShipping } from '@/components/CargoShipping';
import { Faq } from '@/components/Faq';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProductCatalog />
        <MaterialGuide />
        <WholesalePricing />
        <CargoShipping />
        <Faq />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

'use client';

import React from 'react';
import Image from 'next/image';
import { MessageSquare, ArrowDown, MapPin, Check } from 'lucide-react';

export const Hero: React.FC = () => {
  const waUrl =
    'https://wa.me/6281234567890?text=' +
    encodeURIComponent(
      'Halo Admin ACD Collection, saya pemilik toko/reseller. Saya ingin mendapatkan katalog dan daftar harga grosir terbaru.'
    );

  return (
    <section className="relative bg-neutral-100/60 border-b border-neutral-200 overflow-hidden">
      
      {/* Desktop Integrated Hero Background */}
      <div className="hidden lg:block absolute inset-0 -z-0">
        <Image
          src="/images/hero-banner.webp"
          alt="Koleksi Inner Muslim ACD Collection"
          fill
          sizes="100vw"
          quality={95}
          className="object-cover object-right"
          priority
        />
        {/* Soft gradient fade so text on left is 100% crisp and readable */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-transparent w-3/5" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: B2B Value Proposition */}
          <div className="lg:col-span-7">
            {/* Subtle Tag */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 bg-white border border-neutral-200 px-3 py-1 rounded shadow-xs mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              <span>Konveksi & Grosir Tangan Pertama</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight leading-[1.15]">
              Supplier Inner Muslim Wanita untuk Toko, Butik, dan Reseller.
            </h1>

            {/* Subheading */}
            <p className="mt-5 text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
              Menyediakan <strong>Manset Baju, Inner Gamis, dan Legging</strong> dengan pilihan bahan <strong>Spandex, Rayon Super, dan PE</strong>. Melayani penjualan partai lusin, kodi, hingga bal-balan langsung dari pusat grosir Thamrin City dan Tanah Abang Jakarta.
            </p>

            {/* Wholesale Checklist */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 border-t border-neutral-200/80 text-xs text-neutral-700 max-w-xl">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-neutral-900 flex-shrink-0" />
                <span>Min. order 1 lusin / kodi</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-neutral-900 flex-shrink-0" />
                <span>Bisa polosan (White-Label)</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-neutral-900 flex-shrink-0" />
                <span>Kirim kargo seluruh Indonesia</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white font-medium text-sm px-6 py-3.5 rounded-md transition-colors shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Minta Pricelist via WhatsApp</span>
              </a>

              <a
                href="#katalog"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-neutral-50 text-neutral-900 border border-neutral-300 font-medium text-sm px-6 py-3.5 rounded-md transition-colors shadow-xs"
              >
                <span>Lihat Produk & Bahan</span>
                <ArrowDown className="w-3.5 h-3.5 text-neutral-500" />
              </a>
            </div>

            {/* Location */}
            <div className="mt-6 flex items-center gap-2 text-xs text-neutral-500">
              <MapPin className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
              <span>Toko fisik: Thamrin City & Pasar Tanah Abang, Jakarta Pusat</span>
            </div>
          </div>

          {/* Mobile Display: Visible on screens below lg */}
          <div className="lg:hidden mt-4">
            <div className="relative rounded-xl overflow-hidden border border-neutral-200 bg-white shadow-sm">
              <div className="relative aspect-[16/9] w-full bg-neutral-100">
                <Image
                  src="/images/hero-banner.webp"
                  alt="Koleksi Inner Muslim ACD Collection"
                  fill
                  sizes="100vw"
                  quality={95}
                  className="object-cover"
                  priority
                />
              </div>
              <div className="p-3 bg-white border-t border-neutral-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-neutral-800">Manset • Legging • Inner Gamis</span>
                <span className="text-[11px] font-medium text-neutral-500">Pusat Grosir Jakarta</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

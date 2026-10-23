'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PRODUCTS, ProductItem } from '@/data/products';
import { ArrowUpRight } from 'lucide-react';

export const ProductCatalog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'manset' | 'inner-gamis' | 'legging'>('all');

  const filtered = PRODUCTS.filter((item) => {
    return activeCategory === 'all' || item.category === activeCategory;
  });

  const getWaLink = (item: ProductItem) => {
    const text = `Halo Admin ACD Collection, saya mau tanya harga grosir untuk produk: ${item.name} (${item.materials.join(', ')}).`;
    return `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="katalog" className="py-16 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
              Katalog Produk Grosir
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Pilihan inner muslim untuk kebutuhan stok toko dan reseller.
            </p>
          </div>

          {/* Clean minimal tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {[
              { id: 'all', label: 'Semua Produk' },
              { id: 'manset', label: 'Manset' },
              { id: 'inner-gamis', label: 'Inner Gamis' },
              { id: 'legging', label: 'Legging' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                  activeCategory === tab.id
                    ? 'bg-neutral-900 text-white shadow-sm'
                    : 'bg-white text-neutral-600 hover:text-neutral-900 border border-neutral-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product grid with real studio photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-neutral-200 overflow-hidden flex flex-col justify-between hover:border-neutral-400 hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Product Photo with explicit sizes and high quality (no blur/pixelation) */}
                <div className="relative h-64 sm:h-72 w-full bg-neutral-100 border-b border-neutral-100 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    quality={95}
                    className="object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-neutral-800 px-2.5 py-1 rounded shadow-sm border border-neutral-200/60">
                    {item.category === 'inner-gamis' ? 'Inner Gamis' : item.category === 'legging' ? 'Legging' : 'Manset'}
                  </div>
                </div>

                <div className="p-5">
                  {/* Category & Materials */}
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 mb-2">
                    <span className="text-[11px] font-medium text-neutral-600">Min. {item.moq}</span>
                    <span className="text-emerald-700 font-semibold text-[11px]">{item.colorsCount}+ Seri Warna</span>
                  </div>

                  {/* Name */}
                  <h3 className="text-base font-bold text-neutral-900 mb-2">
                    {item.name}
                  </h3>

                  {/* Material tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {item.materials.map((m) => (
                      <span
                        key={m}
                        className="text-[11px] font-medium bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded border border-neutral-200"
                      >
                        {m}
                      </span>
                    ))}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                    {item.description}
                  </p>

                  {/* Specifications */}
                  <ul className="text-xs text-neutral-500 space-y-1 border-t border-neutral-100 pt-3">
                    {item.specs.map((sp, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-neutral-400">•</span>
                        <span>{sp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs">
                  <span className="text-neutral-500 text-[11px]">Grosir Langsung Pabrik</span>
                  
                  <a
                    href={getWaLink(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-neutral-900 hover:text-emerald-700 transition-colors"
                  >
                    <span>Tanya Harga</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note on White Label */}
        <div className="mt-8 p-4 bg-white rounded-lg border border-neutral-200 text-xs text-neutral-600 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <strong className="text-neutral-900">Permintaan Khusus Brand Sendiri (White-Label):</strong> Semua produk dapat dikirim polos tanpa hangtag kami untuk toko yang ingin memasang merk sendiri.
          </div>
          <a
            href="https://wa.me/6281234567890?text=Halo%20Admin%20ACD%20Collection,%20saya%20mau%20konsultasi%20pemesanan%20polos%20(white-label)."
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-neutral-900 underline whitespace-nowrap"
          >
            Konsultasi via WA
          </a>
        </div>

      </div>
    </section>
  );
};

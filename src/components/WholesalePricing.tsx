'use client';

import React from 'react';
import { WHOLESALE_TIERS } from '@/data/products';
import { MessageSquare, ArrowUpRight } from 'lucide-react';

export const WholesalePricing: React.FC = () => {
  return (
    <section id="grosir" className="py-16 bg-neutral-50 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section title */}
        <div className="max-w-2xl mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            Skema Penjualan Grosir
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Ketentuan pemesanan grosir untuk toko, reseller, dan distributor.
          </p>
        </div>

        {/* 3 Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WHOLESALE_TIERS.map((tier, idx) => {
            const waLink = `https://wa.me/6281234567890?text=${encodeURIComponent(tier.waMessage)}`;

            return (
              <div
                key={idx}
                className="bg-white rounded-lg border border-neutral-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-neutral-500 mb-2">
                    <span>Skala #{idx + 1}</span>
                    <span className="font-semibold text-neutral-900">MOQ: {tier.moq}</span>
                  </div>

                  <h3 className="text-lg font-bold text-neutral-900 mb-2">
                    {tier.name}
                  </h3>

                  <p className="text-xs text-neutral-600 leading-relaxed mb-6">
                    {tier.target}
                  </p>

                  <div className="space-y-2 border-t border-neutral-100 pt-4 mb-6">
                    <span className="text-[11px] font-semibold text-neutral-800 uppercase tracking-wide block">
                      Ketentuan:
                    </span>
                    {tier.perks.map((p, pIdx) => (
                      <div key={pIdx} className="text-xs text-neutral-600 flex items-start gap-2">
                        <span className="text-neutral-400">•</span>
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold py-2.5 px-4 rounded transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Pesan / Tanya Harga via WA</span>
                    <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

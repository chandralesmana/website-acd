'use client';

import React from 'react';
import Image from 'next/image';
import { MATERIAL_SPECS } from '@/data/products';

export const MaterialGuide: React.FC = () => {
  return (
    <section id="bahan" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section title */}
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
            Karakteristik Bahan: Rayon, Spandex, & PE
          </h2>
          <p className="mt-2 text-sm text-neutral-600">
            Panduan teknis bahan kain konveksi kami untuk membantu Anda memilih produk yang sesuai dengan segmen pelanggan toko Anda.
          </p>
        </div>

        {/* Fabric Drape Visual Showcase */}
        <div className="relative mb-12 rounded-2xl overflow-hidden border border-neutral-200 shadow-sm">
          <div className="relative h-52 sm:h-72 w-full">
            <Image
              src="/images/fabric-drape.jpg"
              alt="Tekstur kain Rayon Super dan Spandex"
              fill
              sizes="(max-width: 1200px) 100vw, 1152px"
              quality={95}
              className="object-cover"
            />
            {/* Soft subtle gradient for text contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-neutral-300 block mb-1">
                  Standar Mutu Kain Konveksi ACD
                </span>
                <h3 className="text-lg sm:text-2xl font-bold">
                  Serat Halus, Dingin di Kulit, & Jatuh Anggun
                </h3>
                <p className="text-xs sm:text-sm text-neutral-200 max-w-xl mt-1.5 leading-relaxed">
                  Semua bahan dipilih dengan sirkulasi udara optimal agar tidak gerah saat dipakai seharian sebagai pakaian dalam busana muslim.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {MATERIAL_SPECS.map((mat) => (
            <div
              key={mat.name}
              className="p-6 rounded-lg border border-neutral-200 bg-neutral-50/50 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider block mb-1">
                  Kain Konveksi
                </span>
                <h3 className="text-lg font-bold text-neutral-900 mb-0.5">
                  {mat.name}
                </h3>
                <p className="text-xs font-medium text-neutral-700 mb-3">
                  {mat.subtitle}
                </p>

                <p className="text-xs text-neutral-600 leading-relaxed mb-4">
                  {mat.description}
                </p>

                <div className="space-y-1 mb-4 border-t border-neutral-200 pt-3">
                  <span className="text-[11px] font-semibold text-neutral-800 uppercase tracking-wide block mb-1">
                    Ciri Utama:
                  </span>
                  {mat.characteristics.map((c, i) => (
                    <div key={i} className="text-xs text-neutral-600 flex items-center gap-1.5">
                      <span className="text-neutral-400">•</span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-200 text-xs text-neutral-600">
                <span className="font-semibold text-neutral-900 block mb-0.5">Disarankan Untuk:</span>
                <span>{mat.idealFor}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Minimal Table */}
        <div className="border border-neutral-200 rounded-lg overflow-hidden">
          <div className="p-4 bg-neutral-100 border-b border-neutral-200">
            <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">
              Tabel Perbandingan Teknis
            </h4>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="py-2.5 px-4 font-semibold">Parameter</th>
                  <th className="py-2.5 px-4 font-semibold text-neutral-900">Rayon Super</th>
                  <th className="py-2.5 px-4 font-semibold text-neutral-900">Spandex Premium</th>
                  <th className="py-2.5 px-4 font-semibold text-neutral-900">PE Soft</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-700">
                <tr>
                  <td className="py-2.5 px-4 font-medium text-neutral-900">Sensasi di Kulit</td>
                  <td className="py-2.5 px-4">Paling dingin & menyerap keringat</td>
                  <td className="py-2.5 px-4">Halus dan lentur</td>
                  <td className="py-2.5 px-4">Ringan dan halus</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-neutral-900">Tingkat Kelenturan</td>
                  <td className="py-2.5 px-4">Elastis alami (sedang)</td>
                  <td className="py-2.5 px-4 font-semibold text-neutral-900">Sangat elastis (4 arah)</td>
                  <td className="py-2.5 px-4">Elastis sedang</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-neutral-900">Jatuh Kain (Drape)</td>
                  <td className="py-2.5 px-4 font-semibold text-neutral-900">Sangat jatuh & flowy</td>
                  <td className="py-2.5 px-4">Pas badan (fit)</td>
                  <td className="py-2.5 px-4">Jatuh sedang</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-neutral-900">Ketahanan Warna</td>
                  <td className="py-2.5 px-4">Baik</td>
                  <td className="py-2.5 px-4">Baik</td>
                  <td className="py-2.5 px-4 font-semibold text-neutral-900">Sangat awet tahan cuci</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-medium text-neutral-900">Tingkat Harga Grosir</td>
                  <td className="py-2.5 px-4">Kelas Butik</td>
                  <td className="py-2.5 px-4">Kelas Menengah</td>
                  <td className="py-2.5 px-4 font-semibold text-neutral-900">Paling Ekonomis</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
};

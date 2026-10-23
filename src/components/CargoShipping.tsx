'use client';

import React from 'react';
import { MapPin, Truck, Package, Clock } from 'lucide-react';

export const CargoShipping: React.FC = () => {
  const cargos = [
    { name: 'Indah Logistik Cargo', note: 'Kargo darat & laut ke seluruh provinsi dengan tarif kiloan bersahabat.' },
    { name: 'Dakota Cargo', note: 'Pilihan hemat untuk pengiriman Pulau Jawa, Bali, dan Sumatera.' },
    { name: 'JNE Trucking (JTR)', note: 'Kargo darat dengan pelacakan resi online yang mudah dipantau.' },
    { name: 'Baraka Sarana Tama', note: 'Spesialis kargo Sumatera dan Jawa dengan penanganan muatan tekstil.' },
    { name: 'Sentral Cargo', note: 'Kargo udara dan darat untuk kebutuhan pengiriman lebih cepat.' }
  ];

  return (
    <section id="pengiriman" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Toko fisik */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                Lokasi Toko Fisik & Gudang
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Pusat transaksi grosir dan pengambilan barang langsung di pusat tekstil Jakarta Pusat.
              </p>
            </div>

            <div className="bg-neutral-50 rounded-lg p-5 border border-neutral-200 space-y-4 text-xs text-neutral-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-neutral-900 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="block text-neutral-900 text-sm">Thamrin City & Pasar Tanah Abang</strong>
                  <span className="text-neutral-600">Kecamatan Tanah Abang, Kota Jakarta Pusat, DKI Jakarta</span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-neutral-200">
                <Clock className="w-4 h-4 text-neutral-900 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="block text-neutral-900">Jam Operasional Toko</strong>
                  <span className="text-neutral-600">Senin – Minggu: 08.00 – 17.00 WIB</span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-neutral-200">
                <Package className="w-4 h-4 text-neutral-900 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="block text-neutral-900">Standar Pengemasan</strong>
                  <span className="text-neutral-600">Packing karung bal berlapis plastik rapat untuk menjaga paket tetap bersih dan aman selama perjalanan kargo.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Ekspedisi Kargo */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">
                Ekspedisi Kargo Rekanan
              </h2>
              <p className="mt-2 text-sm text-neutral-600">
                Kami terhubung dengan pool kargo di kawasan Tanah Abang untuk pengiriman skala koli dan bal ke luar kota maupun luar pulau.
              </p>
            </div>

            <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-lg bg-neutral-50/50">
              {cargos.map((c, i) => (
                <div key={i} className="p-4 flex items-start gap-3 text-xs">
                  <Truck className="w-4 h-4 text-neutral-700 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-bold text-neutral-900">{c.name}</h4>
                    <p className="text-neutral-600 mt-0.5">{c.note}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-neutral-500">
              * Jika Anda memiliki ekspedisi kargo langganan sendiri di area Tanah Abang, kurir kami dapat mengantarkan paket pesanan Anda ke pool kargo tersebut.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

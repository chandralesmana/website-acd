'use client';

import React from 'react';
import { AcdLogo } from './AcdLogo';
import { MapPin, Phone, MessageSquare } from 'lucide-react';

export const Footer: React.FC = () => {
  const waUrl =
    'https://wa.me/6281234567890?text=' +
    encodeURIComponent('Halo Admin ACD Collection, saya ingin bertanya seputar grosir.');

  return (
    <footer className="bg-neutral-900 text-neutral-400 text-xs py-12 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-neutral-800">
          
          {/* Logo & Description */}
          <div className="md:col-span-6 space-y-4">
            <AcdLogo size="md" />
            <p className="max-w-md text-neutral-400 leading-relaxed text-xs">
              Supplier dan konveksi tangan pertama inner busana muslim wanita: Manset Baju, Inner Gamis, dan Legging Wudhu. Melayani penjualan partai lusinan, kodi, dan bal kargo ke seluruh Indonesia.
            </p>
          </div>

          {/* Location & Contact */}
          <div className="md:col-span-6 space-y-2 text-neutral-400">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-200">
              Alamat Toko & Kontak
            </h4>
            <div className="flex items-start gap-2 pt-1">
              <MapPin className="w-3.5 h-3.5 text-neutral-400 mt-0.5 flex-shrink-0" />
              <span>
                Pusat Grosir Thamrin City & Pasar Tanah Abang, Jakarta Pusat.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
              <span>WhatsApp Admin: 0812-3456-7890 (Buka Setiap Hari 08.00 – 17.00 WIB)</span>
            </div>
            <div className="pt-2">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white font-medium hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>Kirim Pesan WhatsApp Langsung</span>
              </a>
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-500 text-[11px]">
          <p>© {new Date().getFullYear()} ACD Collection. Hak cipta dilindungi.</p>
          <p>Thamrin City & Tanah Abang Jakarta Pusat</p>
        </div>
      </div>
    </footer>
  );
};

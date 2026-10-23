'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const waUrl =
    'https://wa.me/6281234567890?text=' +
    encodeURIComponent(
      'Halo Admin ACD Collection, saya ingin menanyakan daftar harga grosir inner muslim.'
    );

  return (
    <aside aria-label="Kontak Cepat WhatsApp" className="fixed bottom-5 right-5 z-40">
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold px-4 py-3 rounded-full shadow-lg border border-neutral-700 transition-transform hover:scale-105 active:scale-95"
      >
        <MessageSquare className="w-4 h-4 text-emerald-400" />
        <span>Chat WhatsApp</span>
      </a>
    </aside>
  );
};

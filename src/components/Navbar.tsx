'use client';

import React, { useState } from 'react';
import { AcdLogo } from './AcdLogo';
import { MessageSquare, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const waUrl =
    'https://wa.me/6281234567890?text=' +
    encodeURIComponent(
      'Halo Admin ACD Collection, saya ingin meminta katalog dan daftar harga grosir inner muslim.'
    );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-neutral-200">
      {/* Top subtle notification bar */}
      <div className="bg-neutral-900 text-neutral-300 text-xs py-1.5 px-4 text-center tracking-wide">
        <span>Supplier & Grosir Inner Muslim Tangan Pertama • Thamrin City & Tanah Abang, Jakarta</span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo without redundant text */}
          <a href="#" className="flex-shrink-0 flex items-center gap-3">
            <AcdLogo size="md" />
            <span className="hidden xl:inline-block text-xs text-neutral-500 font-medium border-l border-neutral-200 pl-3">
              Pusat Grosir Jakarta
            </span>
          </a>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600">
            <a href="#katalog" className="hover:text-neutral-950 transition-colors">
              Produk
            </a>
            <a href="#bahan" className="hover:text-neutral-950 transition-colors">
              Pilihan Bahan
            </a>
            <a href="#grosir" className="hover:text-neutral-950 transition-colors">
              Skema Grosir
            </a>
            <a href="#pengiriman" className="hover:text-neutral-950 transition-colors">
              Pengiriman
            </a>
            <a href="#faq" className="hover:text-neutral-950 transition-colors">
              FAQ
            </a>
          </nav>

          {/* Right Action */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold px-4 py-2 rounded-md transition-colors shadow-sm"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Kontak Sales Grosir</span>
              <ArrowUpRight className="w-3 h-3 text-neutral-400" />
            </a>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-neutral-600 hover:text-neutral-900"
              aria-label="Menu Navigasi"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-3 shadow-lg">
          <a
            href="#katalog"
            onClick={() => setIsOpen(false)}
            className="block text-sm font-medium text-neutral-800 py-1"
          >
            Katalog Produk
          </a>
          <a
            href="#bahan"
            onClick={() => setIsOpen(false)}
            className="block text-sm font-medium text-neutral-800 py-1"
          >
            Pilihan Bahan
          </a>
          <a
            href="#grosir"
            onClick={() => setIsOpen(false)}
            className="block text-sm font-medium text-neutral-800 py-1"
          >
            Skema Grosir
          </a>
          <a
            href="#pengiriman"
            onClick={() => setIsOpen(false)}
            className="block text-sm font-medium text-neutral-800 py-1"
          >
            Pengiriman Kargo
          </a>
          <a
            href="#faq"
            onClick={() => setIsOpen(false)}
            className="block text-sm font-medium text-neutral-800 py-1"
          >
            Tanya Jawab (FAQ)
          </a>

          <div className="pt-2 border-t border-neutral-100">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-neutral-900 text-white text-sm font-semibold py-2.5 rounded-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Hubungi via WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-white">
      <h2 className="text-2xl font-bold text-neutral-900 mb-2">Halaman Tidak Ditemukan</h2>
      <p className="text-sm text-neutral-600 mb-6">Halaman yang Anda cari tidak tersedia.</p>
      <Link href="/" className="px-4 py-2 bg-neutral-900 text-white rounded-md text-sm font-semibold">
        Kembali ke Beranda
      </Link>
    </div>
  );
}


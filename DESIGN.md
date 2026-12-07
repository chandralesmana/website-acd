# Sistem desain ACD Collection

## Konteks dan arah

Microsite grosir B2B untuk toko busana muslim, butik, dan reseller. Tugas utama pembeli ialah menemukan model dan minimum pesanan, lalu meminta harga lewat WhatsApp. Posisi merek mengikuti toko grosir tekstil di Thamrin City dan Tanah Abang.

Lugas, tertata, praktis, dan berani. Lugas berarti informasi dikemas dalam judul pendek. Tertata berarti model didaftar dalam kelompok yang jelas. Praktis berarti minimum pesanan berada dekat tautan harga. Berani berarti judul besar di bidang biru tinta. Esensinya katalog grosir tekstil.

Arah visual mengambil cara katalog [SRS Fabrics](https://www.srsfabrics.com/api/catalogue) menempatkan spesifikasi dekat produk. Label kelompok terinspirasi fungsi label kain yang menunjukkan isi, dengan logo, foto, dan kategori ACD sebagai sumber identitas. Gagasan etalase butik dengan kartu per produk diganti menjadi daftar model karena beberapa model memakai gambar kategori yang sama.

## Sistem visual

| Peran | Hex | OKLCH |
| --- | --- | --- |
| Latar | #f1f4f3 | 0.965 0.003 174.5 |
| Permukaan | #fffefd | 0.998 0.002 67.8 |
| Tinta | #142933 | 0.268 0.033 230.3 |
| Teks sekunder | #415761 | 0.443 0.031 227.6 |
| Garis pemisah | #c0cece | 0.841 0.015 196.9 |
| Biru merek | #17495b | 0.381 0.060 225.8 |
| Biru gelap | #103745 | 0.316 0.050 225.6 |
| Permukaan biru muda | #dce9e9 | 0.924 0.014 196.9 |
| Aksen kuning | #f5c759 | 0.850 0.137 86.3 |
| Aksen interaktif | #ffda79 | 0.900 0.123 89 |
| Teks di atas biru | #f7fbfa | 0.985 0.004 179.7 |
| Teks sekunder di atas biru | #c2dce2 | 0.877 0.029 213.2 |
| Garis di atas biru | #547986 | 0.553 0.046 221.8 |
| Sukses | #25664f | 0.462 0.076 166.5 |
| Peringatan | #80521c | 0.480 0.091 66.3 |
| Kesalahan | #a43e30 | 0.503 0.138 30.4 |

Aksen dipakai untuk permintaan daftar harga di hero dan detail kecil di judul kelompok. Teks pada kuning menggunakan tinta. Mode terang memakai bidang biru yang disengaja pada hero dan footer.

Gunakan Barlow Semi Condensed 700 untuk judul dan Manrope 400–800 untuk teks dan kontrol. Keduanya WOFF2 Latin lokal berlisensi OFL. Skala mayor ketiga berpusat pada 16 px, dengan langkah 13, 16, 20, 25, 31, 39 px. Judul bagian mengikuti skala atas dan judul hero bisa naik hingga 4.375rem pada desktop. Teks panjang dibatasi sekitar 62 karakter per baris.

Mulai dari unit spasi 4 px. Gunakan radius 4 px pada kontrol. Permukaan dibedakan dengan warna dan batas. Token CSS berada di src/app/globals.css dan berlaku untuk semua komponen.

## Tata letak dan komponen

Susunan desktop memakai bidang pembuka berisi judul dan panorama produk, lalu katalog dengan satu foto kategori di sisi kiri dan baris model di sisi kanan. Pada layar sempit setiap kelompok tersusun sesuai urutan judul, foto, dan model. Judul rata kiri. Gambar kategori memiliki ruang yang dipesan, sedangkan rincian dapat dibuka untuk menjaga kepadatan dan kecepatan pindai.

- Tombol utama berisi warna. Tombol kedua memiliki garis. Tautan produk bergaris bawah. Hover dan active memperjelas respons, sementara fokus menggunakan outline dan offset.
- Filter katalog memakai radio HTML dengan bingkai fokus pada label. Keadaan terpilih dibedakan oleh isi dan tanda centang. Daftar produk tersedia seluruhnya pada browser tanpa dukungan CSS yang dibutuhkan oleh filter.
- Spesifikasi barang dan FAQ memakai disclosure HTML. Menu ponsel menutup saat pengguna memilih tautan atau menekan Escape. Tabel bahan memakai header baris dan kolom, wilayah gulir berlabel, dan perataan kiri untuk teks.
- Tidak ada formulir atau pemesanan asinkron. Ketukan tautan harga membuka WhatsApp. Panel menu memiliki batas tinggi agar tetap dapat digulir.
- Pakai ikon garis Lucide seperlunya, umumnya 16–20 px pada kisi 24 px dengan stroke 1.75. Gambar bersumber dari aset ACD. Foto kategori memakai WebP responsif dan ditampilkan sekali per kelompok. Tidak ada teks di atas foto.
- Interaksi warna berlangsung hingga 160 ms. Tidak ada animasi masuk. Preferensi reduced motion menonaktifkan transisi dan gulir halus.
- Kontrol bertarget minimal 44 px. Fokus terlihat pada bidang terang dan biru. Tautan lompat melewati navigasi. Header diperhitungkan saat menuju bagian halaman. Pintasan WhatsApp berada di header agar tidak menutupi informasi katalog dan toko.

## Audit

Enam pemeriksaan desain lulus dalam cakupan build ini. CTA utama terlihat di pembuka, jenis produk mengatur susunan katalog, foto kategori tampil sekali, tingkat judul sesuai hierarki, keadaan kontrol dapat dipahami tanpa mengandalkan warna saja, dan layar yang diuji tidak mengalami gulir horizontal halaman.

Build produksi Next.js merender beranda secara statis. Chromium diperiksa pada lebar 320, 390, 768, 1024, dan 1440 px. axe-core tidak melaporkan pelanggaran pada 390 dan 1440 px untuk aturan WCAG yang dijalankan. Uji keyboard memeriksa navigasi menu dan filter radio. Filter katalog dan FAQ diuji dengan JavaScript dimatikan. Gambar lulus pemeriksaan pemuatan dan aset hero mengirim header cache yang diharapkan.

HTML awal turun dari 23.934 menjadi 19.141 byte setelah gzip. JavaScript awal sekitar 177 KB setelah gzip. Dua font lokal menambah 47.776 byte aset WOFF2. Core Web Vitals di situs live belum diukur.

## Riwayat

- 7 Desember 2026. Terapkan katalog grosir tekstil berwarna biru tinta dan kuning, tipografi Barlow Semi Condensed dan Manrope, foto per jenis produk, dan daftar model dengan tindakan harga di setiap baris.

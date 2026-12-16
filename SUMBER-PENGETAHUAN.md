# SUMBER PENGETAHUAN MASTER (`SUMBER-PENGETAHUAN.md`)

**Proyek:** `acpalembang.web.id`
**Tujuan dokumen:** sumber kebenaran tunggal untuk identitas usaha, layanan, harga, area, aturan komunikasi, arsitektur URL, distribusi keyword, dan standar konten. Semua AI Agent wajib membaca file ini sebelum menulis artikel, halaman layanan, atau halaman area.

> Gunakan bersama skill **`penulis-ahli`** untuk seluruh penulisan (humanizer + SEO/GEO + konten non-komoditas dalam satu pass).
> Riset keyword dan entity mapping memakai skill **`pakar-entity-seo`** sebelum menulis.

---

## 1. Identitas & Informasi Kontak Resmi

Gunakan data ini secara konsisten di header, footer, halaman kontak, kartu layanan, tombol WhatsApp, dan JSON-LD Schema Markup.

| Field | Value |
|---|---|
| Nama brand | **AC Palembang** |
| Domain utama | `https://acpalembang.web.id` |
| Bidang usaha | Jasa cuci AC, service AC, bongkar pasang, isi freon, dan perawatan AC bulanan |
| Alamat operasional | Jl. Pangeran SW Subekti No.50, 26 Ilir, Kec. Bukit Kecil, Kota Palembang, Sumatera Selatan 30136 |
| WhatsApp & telepon | `+62 858-3281-0145` (tautan WA: `https://wa.me/6285832810145`) |
| Email | belum ada, gunakan WhatsApp sebagai kanal utama |
| Jam operasional | Senin - Minggu, 08.00 - 18.00 WIB |
| Panggilan darurat | diterima dengan konfirmasi admin, di luar jam normal |
| Area layanan | Seluruh Kota Palembang, 18 kecamatan |
| Berdiri | 2020 |
| Sosial media / Google Maps | belum ada |

**Catatan NAP:** jangan mengubah alamat, nomor, atau jam tanpa instruksi pemilik. Nomor WhatsApp selalu memakai format internasional tanpa tanda plus pada tautan (`wa.me/6285832810145`).

---

## 2. DNA Bisnis & Positioning

### Cerita asal usaha (bahan E-E-A-T, jangan diarang ulang)

Pendiri AC Palembang bekerja di sebuah perusahaan jasa cuci AC dan service AC di Baturaja. Setelah berhenti pada 2020, ia pindah ke Kota Palembang dan membuka usaha sendiri. Artinya, pengalaman lapangan sudah dibentuk sebelum usaha ini berdiri: dari mencuci unit rumah, menangani AC tidak dingin, sampai memperbaiki sistem yang salah pasang.

Sudut cerita yang boleh dipakai:

- Pengalaman dibentuk dari kerja harian di perusahaan jasa AC, bukan dari kursus singkat.
- Pindah kota lalu membangun usaha dari nol, mulai dari pelanggan rumah sekitar.
- Paham kesalahan umum pemasangan dan pencucian asal-asalan karena sering menemukannya di lapangan.

### Posisi usaha

AC Palembang adalah **jasa panggilan AC untuk rumah, ruko, kantor, dan usaha kecil di Kota Palembang**. Teknisi inti dibantu jaringan teknisi mitra saat order padat. Fokus layanan ada pada pekerjaan yang tuntas, harga yang disepakati sebelum kerja, dan kebiasaan mencatat kondisi unit.

### Diferensiasi yang benar-benar diterapkan

1. **Cuci sampai outdoor.** Unit outdoor ikut dibersihkan, bukan hanya indoor disemprot.
2. **Harga disepakati sebelum kerja.** Pelanggan tahu angka sebelum teknisi mulai, tanpa biaya kejutan.
3. **Tidak menambah freon tanpa izin.** Freon hanya ditambah setelah dicek dan disetujui pelanggan.
4. **Peralatan lengkap.** Pompa tekan, vakum, manifold, dan alat cuci dibawa, bukan mengandalkan peralatan pinjaman.
5. **Laporan foto sebelum dan sesudah.** Kondisi unit didokumentasikan agar pelanggan tahu apa yang dikerjakan.
6. **Kontrak perawatan bulanan.** Tersedia untuk ruko, kantor, hotel kecil, dan usaha dengan beberapa unit.
7. **Datang sesuai jadwal.** Jadwal dikonfirmasi lewat WhatsApp sebelum teknisi berangkat.

### Aturan komunikasi

- Brand voice: lugas, sopan, teknis secukupnya, tanpa gaya sales berlebihan.
- Sebut pelanggan dengan "Anda". Sebut tim dengan "teknisi kami".
- Boleh memakai istilah teknis yang lazim (PK, freon R32, kapasitor, tekanan, vakum) tapi selalu diberi penjelasan singkat.
- Hindari kata "murah meriah", "pasti awet", "nomor satu".
- Hindari em dash dan emoji di seluruh konten.

### Klaim yang boleh dan tidak boleh

| Boleh diklaim | Jangan diklaim |
|---|---|
| Berdiri sejak 2020 | "Service center resmi Daikin/Sanken" |
| Teknisi berpengalaman dan terlatih | "Satu-satunya di Palembang" |
| Garansi pengerjaan 30 hari | Garansi resmi dari merek AC |
| Melayani semua merek | Jumlah unit atau pelanggan yang tidak pasti |
| Melayani seluruh kota Palembang | Jangkauan luar kota tanpa konfirmasi |

---

## 3. Layanan & Harga Patokan

Harga adalah **rentang pasar Palembang per Desember 2026**, dipakai sebagai patokan halaman layanan dan artikel biaya. Selalu tutup dengan "konfirmasi harga akhir lewat WhatsApp karena kondisi unit, jumlah unit, dan akses lokasi berbeda".

| Layanan | Cakupan | Rentang harga |
|---|---|---|
| Cuci AC 0,5 - 1 PK | Cuci indoor, outdoor, cek tekanan dan aliran | Rp 60.000 - Rp 85.000 per unit |
| Cuci AC 1,5 - 2 PK | Sama, unit lebih besar | Rp 90.000 - Rp 125.000 per unit |
| Cuci AC 2,5 - 3 PK, cassette, floor standing | Sama, unit besar dan unit plafon | Rp 150.000 - Rp 225.000 per unit |
| Service dan perbaikan | Diagnosa, perbaikan ringan, pengetesan | Rp 100.000 - Rp 175.000, belum termasuk sparepart |
| Ganti sparepart | Jasa pasang komponen | Rp 75.000 - Rp 150.000 ditambah harga part |
| Isi freon R32 / R410A | Pengisian sesuai tekanan dan spesifikasi | Rp 175.000 - Rp 300.000 per unit |
| Isi freon R22 | Pengisian untuk unit lama | Rp 125.000 - Rp 200.000 per unit |
| Bongkar pasang unit | Bongkar, pindah, pasang kembali di lokasi baru | Rp 250.000 - Rp 450.000 per unit |
| Instalasi unit baru | Pasang unit, vakum, uji fungsi | Rp 350.000 - Rp 650.000, belum termasuk pipa tambahan |
| Kontrak perawatan bulanan | Kunjungan berkala untuk beberapa unit | mulai Rp 1.500.000 per bulan untuk 5 - 10 unit |
| Survei dan estimasi | Cek kondisi, hitung kebutuhan | gratis di dalam Kota Palembang, tanpa komitmen |

**Aturan penulisan harga:**

- Selalu tulis sebagai rentang, kecuali pemilik memberi harga tetap.
- Sebut apa yang sudah termasuk dan apa yang belum (sparepart, pipa tambahan, bongkar material).
- Untuk jumlah unit banyak, arahkan ke survei dan penawaran tertulis.
- Jangan menulis "termurah".

---

## 4. Area Layanan

Seluruh Kota Palembang. Sembilan area punya halaman sendiri karena permintaan dan sebaran pelanggan paling kuat:

| Slug area | Nama tampil | Sudut lokal yang bisa dipakai |
|---|---|---|
| `sukarami-kenten` | Sukarami & Kenten | Perumahan padat, unit rumah dan ruko, akses koridor Kenten |
| `plaju-seberang-ulu` | Plaju & Seberang Ulu | Kawasan industri dan permukiman pekerja, unit 24 jam untuk ruko |
| `ilir-timur` | Ilir Timur I - III | Pusat kota, ruko, kantor, dan hunian vertikal |
| `ilir-barat` | Ilir Barat I - II | Ruko dan rumah di koridor Sekanak, Pasar 16 Ilir, sekitar pusat dagang |
| `jakabaring` | Jakabaring | Perumahan baru, hunian dan fasilitas olahraga, unit rumah tangga |
| `alang-alang-lebar` | Alang-Alang Lebar | Permukiman pinggir kota, koridor KM 5 ke atas |
| `km-5-km-12` | KM 5 - KM 12 | Koridor Palembang - Indralaya, perumahan dan ruko di tepi jalan |
| `kalidoni-bukit-sangkal` | Kalidoni & Bukit Sangkal | Permukiman, banyak unit rumah, akses jalan kampung sempit |
| `kemuning-sako` | Kemuning & Sako | Perumahan dan ruko, dekat pusat perbelanjaan |

Dua belas kecamatan lain tetap disebut di teks, tidak dibuatkan halaman: Bukit Kecil, Gandus, Kertapati, Seberang Ulu I, Seberang Ulu II, Sematang Borang, Ilir Timur II (bagian dari ilir-timur), plus kelurahan besar di dalam area di atas.

**Catatan:** pelanggan di luar Kota Palembang (Banyuasin, Ogan Ilir, Prabumulih) dilayani setelah konfirmasi dan penyesuaian biaya.

---

## 5. Arsitektur Situs & Peta URL Final

Situs memakai **trailing slash di semua URL halaman**. Jangan menulis tautan internal tanpa slash di akhir.

| URL | Fungsi |
|---|---|
| `/` | Homepage, hub otoritas utama |
| `/cuci-ac/` | Money page cuci AC |
| `/service-ac/` | Money page service dan perbaikan AC |
| `/bongkar-pasang-ac/` | Money page bongkar pasang dan instalasi |
| `/isi-freon-ac/` | Money page isi dan cek freon |
| `/perawatan-ac-bulanan/` | Money page kontrak perawatan untuk usaha |
| `/area/[slug]/` | Sembilan halaman area, slug pada tabel di atas |
| `/galeri/` | Dokumentasi lingkup pekerjaan dan foto sebelum-sesudah |
| `/tentang-kami/` | Cerita, standar kerja, dan garansi |
| `/kontak/` | Alamat, peta, tombol WhatsApp, jam layanan |
| `/blog/` | Indeks artikel |
| `/blog/[slug]/` | Artikel tunggal |
| `/404` | Halaman tidak ditemukan |

Halaman pendukung yang boleh ditambah kemudian bila ada data: halaman per merek (`/service-ac-daikin/`, `/service-ac-sanken/`), halaman AC mobil, atau paket musiman.

---

## 6. Distribusi Keyword (anti-kanibalisasi)

| Halaman | Target keyword utama |
|---|---|
| `/` | service ac palembang, jasa service ac palembang, tukang ac palembang |
| `/cuci-ac/` | cuci ac palembang, jasa cuci ac palembang, cuci ac rumah palembang |
| `/service-ac/` | service ac panggilan palembang, service ac rumah palembang, service ac palembang terdekat |
| `/bongkar-pasang-ac/` | jasa pasang ac palembang, pasang ac palembang, bongkar pasang ac palembang |
| `/isi-freon-ac/` | isi freon ac palembang, tambah freon ac, cek tekanan freon |
| `/perawatan-ac-bulanan/` | kontrak service ac palembang, maintenance ac kantor, perawatan ac ruko |
| `/area/<slug>/` | service ac <area>, cuci ac <area>, seperti `service ac kenten`, `cuci ac plaju` |
| `/blog/<slug>/` | long-tail masalah, biaya, tanda kerusakan, perawatan mandiri, dan penjelasan teknis |

Keyword merek (`service ac daikin palembang`, `service ac sanken palembang`, `daikin service center palembang`, `service ac palembang 24 jam`) dibahas di artikel blog, bukan di halaman layanan, sampai ada halaman merek khusus.

---

## 7. Aturan Internal Link

Setiap artikel blog wajib menunjuk, di badan artikel:

1. Minimal 1 halaman layanan yang relevan.
2. Minimal 1 halaman area yang relevan.

Halaman layanan wajib menautkan minimal 2 halaman area dan 1 artikel blog terkait. Halaman area wajib menautkan minimal 2 halaman layanan dan area bersebelahan.

**Aturan internal link tambahan:** dilarang menautkan dua halaman yang berbeda untuk keyword yang sama. Dilarang menaruh lebih dari tiga tautan layanan di satu paragraf.

---

## 8. Standar Penulisan Konten

- Bahasa Indonesia, sudut pandang pelanggan, tanpa emoji, tanpa em dash.
- `title` 50 - 60 karakter, `description` 110 - 160 karakter. Wajib dihitung sebelum simpan.
- Paragraf maksimal 3 - 4 kalimat. Banyak pakai daftar dan tabel untuk hal teknis.
- Tanpa kalimat pembuka "Dalam dunia yang serba cepat". Langsung ke masalah pelanggan.
- Sebut harga sebagai rentang dan sertakan apa yang belum termasuk.
- Selalu ada bagian "tanda unit bermasalah", "kapan harus teknisi", atau setara, bergantung intent.
- Sertakan satu blok FAQ 3 - 5 pertanyaan pada setiap halaman layanan dan area.
- Konteks lokal wajib: kelembapan Palembang, debu jalan, air sungai, rumah dekat sungai, bising unit outdoor, dan jam operasional usaha.
- Jangan mengarang testimoni atau nama pelanggan.
- Gambar memakai `.webp`, nama berkas = slug, prompt bahasa Inggris satu paragraf, tanpa logo merek.

---

## 9. Frontmatter Schema

Skema final mengikuti `src/content.config.ts`. Ringkasnya:

**Blog (`src/content/blog/*.md`, URL `/blog/[slug]/`)**

```yaml
---
title: "50 - 60 karakter"
description: "110 - 160 karakter"
keywords:
  - keyword utama
  - keyword pendukung
heroImage: "/images/blog/<slug>.webp"
heroAlt: "Deskripsi gambar berbasis lokasi dan pekerjaan"
primaryService: cuci-ac
secondaryService: service-ac
primaryArea: ilir-timur
author: "Tim AC Palembang"
pubDate: 2026-12-10
draft: true
imgPrompt: "Photorealistic photo of ..., Palembang, ..."
---
```

**Layanan (`src/content/services/*.md`, URL `/[slug]/`)** memakai `title`, `h1`, `description`, `keywords`, `heroImage`, `heroAlt`, `sortOrder`, `intro`, `painSigns`, `scope`, `pricing`, `workflow`, `faq`, `relatedServices`, `relatedAreas`, `relatedArticles`.

**Area (`src/content/areas/*.md`, URL `/area/[slug]/`)** memakai `title`, `h1`, `description`, `keywords`, `heroImage`, `heroAlt`, `sortOrder`, `district`, `landmarks`, `localContext`, `services`, `faq`.

---

## 10. Definisi Selesai untuk Setiap Halaman

- Judul dan deskripsi panjangnya sesuai batas.
- Ada minimal satu blok FAQ.
- Semua tautan internal menunjuk halaman yang sudah ada dan memakai trailing slash.
- Gambar `.webp` ada di `public/images/...` dengan nama = slug.
- `imgPrompt` terisi dan sudah dicatat ke `_workflow/inbox-gambar/ANTREAN.md` lewat `gambar.py`.
- `python3 _workflow/cek_tautan.py --site acpalembang.web.id` bersih.
- Untuk artikel: `draft: true` dan `pubDate` sesuai antrean.

---

## 11. Daftar Artikel Terbit (anti-duplikasi)

Gelombang 1, 11 Desember 2026. Enam artikel terbit, enam draft menunggu gambar
dan tanggal terbit.

| Slug | Judul | Tanggal | Layanan | Area | Status |
|---|---|---|---|---|---|
| `biaya-cuci-ac-palembang-per-pk` | Biaya Cuci AC Palembang per PK dan Faktor yang Menentukan | 2026-12-11 | cuci-ac | ilir-timur | terbit |
| `tanda-ac-butuh-freon-dan-kebocoran` | Tanda AC Butuh Freon dan Ciri Kebocoran yang Sering Keliru | 2026-12-10 | isi-freon-ac | sukarami-kenten | terbit |
| `ac-tidak-dingin-padahal-sudah-dicuci` | AC Tidak Dingin padahal Sudah Dicuci, Penyebab Sering Luput | 2026-12-09 | service-ac | jakabaring | terbit |
| `jadwal-cuci-ac-rumah-dekat-sungai` | Jadwal Cuci AC Rumah Dekat Sungai dan Tepi Jalan Palembang | 2026-12-08 | cuci-ac | plaju-seberang-ulu | terbit |
| `service-center-resmi-atau-jasa-panggilan` | Service Center Resmi atau Jasa Panggilan, Pilih yang Mana | 2026-12-07 | service-ac | ilir-barat | terbit |
| `kesalahan-pasang-ac-bikin-cepat-rusak` | Kesalahan Pasang AC yang Bikin Unit Cepat Rusak dan Bocor | 2026-12-06 | bongkar-pasang-ac | kemuning-sako | terbit |
| `perawatan-ac-ruko-dan-kantor` | Perawatan AC Ruko dan Kantor agar Tidak Ganggu Jam Usaha | 2026-12-12 | perawatan-ac-bulanan | ilir-timur | terbit |
| `service-ac-daikin-palembang` | Service AC Daikin Palembang, Hal yang Perlu Dicek Dulu | 2026-12-14 | service-ac | sukarami-kenten | terbit |
| `service-ac-gunung-salju-palembang` | Service AC Gunung Salju Palembang, Keluhan dan Solusinya | 2026-12-16 | service-ac | plaju-seberang-ulu | terbit |
| `service-center-sanken-palembang` | Service Center Sanken Palembang dan Pilihan Jasa Panggilan | rencana 2026-12-15 | service-ac | km-5-km-12 | draft |
| `service-ac-palembang-24-jam` | Service AC Palembang 24 Jam, Apa yang Realistis Malam Hari | rencana 2026-12-16 | service-ac | kalidoni-bukit-sangkal | draft |
| `cuci-ac-rumah-palembang-waktu-kerja` | Cuci AC Rumah Palembang, Berapa Lama dan Apa yang Dikerjakan | rencana 2026-12-17 | cuci-ac | alang-alang-lebar | draft |
| `tukang-ac-palembang-cara-memilih` | Tukang AC Palembang, Cara Memilih sebelum Bayar Mahal | rencana 2026-12-18 | service-ac | ilir-timur | draft |
| `jasa-cuci-ac-palembang-banyak-unit` | Jasa Cuci AC Palembang untuk Ruko dan Kantor Banyak Unit | rencana 2026-12-19 | cuci-ac | ilir-barat | draft |
| `pasang-ac-palembang-panjang-pipa` | Pasang AC Palembang, Panjang Pipa dan Posisi Unit Outdoor | rencana 2026-12-20 | bongkar-pasang-ac | jakabaring | draft |
| `ac-bocor-air-ke-dalam-rumah` | AC Bocor Air ke Dalam Rumah, Penyebab dan Cara Mencegahnya | rencana 2026-12-21 | service-ac | sukarami-kenten | draft |

Rencana 30 judul lengkap ada di `RENCANA-ARTIKEL.md` di root project.

Setiap artikel masuk, tambahkan baris di sini.

---

## 12. Topik Rekomendasi (open)

1. Berapa biaya cuci AC di Palembang dan apa yang memengaruhi harganya.
2. Tanda AC butuh freon dan tanda kebocoran freon yang sering keliru dibaca.
3. Kenapa AC tidak dingin padahal sudah dicuci.
4. Jadwal cuci AC yang realistis untuk rumah dekat sungai dan jalan raya.
5. Bedanya service center resmi dan jasa panggilan, kapan memilih masing-masing.
6. AC inverter untuk rumah: hemat listrik atau biaya perbaikan lebih mahal.
7. Kesalahan pasang AC yang bikin unit cepat rusak.
8. Berapa lama unit AC layak diperbaiki dan kapan sebaiknya diganti.
9. Cuci AC sendiri dengan semprotan: batas aman dan risikonya.
10. Perawatan AC untuk ruko dan kantor agar tidak mengganggu jam usaha.

---

## 13. Referensi Cepat (trust signals)

- Berdiri sejak 2020, dibangun dari pengalaman kerja di perusahaan jasa AC di Baturaja.
- Teknisi berpengalaman dan terlatih, dibantu jaringan teknisi mitra.
- Garansi pengerjaan 30 hari.
- Harga disepakati sebelum kerja.
- Cuci sampai outdoor, dengan laporan foto sebelum dan sesudah.
- Melayani semua merek AC, termasuk Daikin, Sanken, Panasonic, Sharp, LG, Samsung, Gree, Aqua, Midea.
- Melayani seluruh Kota Palembang, Senin - Minggu 08.00 - 18.00, panggilan darurat dengan konfirmasi.

---

## 14. Stack Teknis

- Astro SSG, TypeScript, CSS custom properties (tanpa Tailwind).
- three.js hanya di homepage, dynamic import, hormati `prefers-reduced-motion`.
- Content Collections: `services`, `areas`, `portfolio`, `blog`.
- Deploy akhir: DomaiNesia cPanel. Domain belum dibeli dan folder hosting belum ada, jadi tahap awal dikerjakan lokal.

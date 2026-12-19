# AC Palembang (acpalembang.web.id) — Agent Instructions

## Aturan Komunikasi
- **Bahasa**: selalu Bahasa Indonesia dalam semua respon, pesan, dan percakapan.
- Tanpa emoji, tanpa em dash.

## Akses Data
- **SUMBER-PENGETAHUAN.md** (root project) wajib dibaca untuk identitas, layanan, harga, area, brand voice, dan arsitektur URL. Ini sumber kebenaran tunggal untuk konten.
- Sumber kebenaran teknis: `src/content/` (koleksi `services`, `areas`, `portfolio`, `blog`) dan `src/config/site.ts`.
- Riset keyword pendukung: `Keyword Stats 2026-12-04 at 17_52_20.csv` (UTF-16, konversi dulu dengan `iconv -f UTF-16 -t UTF-8`).

## Skill Penulisan
- Riset keyword dan entity mapping: skill **`pakar-entity-seo`** (TAHAP 0 sampai LANGKAH 3).
- Penulisan dan editing artikel: skill **`penulis-ahli`** (humanizer + SEO/GEO + non-komoditas, otomatis membaca SUMBER-PENGETAHUAN.md).

## Tech Stack
- **Framework**: Astro 7.x, output static, `build.format: 'directory'`, `trailingSlash: 'ignore'` + tautan internal selalu berakhiran slash.
- **Styling**: CSS custom properties di `src/styles/tokens.css` + `global.css`, tanpa Tailwind.
- **Content**: Astro Content Collections + loader `glob`.
- **Interaktif**: three.js hanya di homepage (dynamic import), Lenis, IntersectionObserver reveal.
- **Font**: `@fontsource-variable/plus-jakarta-sans` (display) dan `@fontsource-variable/inter` (body).

## Key Commands
- `npm run dev`: dev server (port 4353 lewat `_workflow/dev.py`)
- `npm run build`: build statis ke `dist/`
- `npm run check`: `astro check`
- `npm run deploy`: build + upload `dist/` ke cPanel DomaiNesia (setelah domain dan folder hosting siap)

## Deployment Target

- **Platform:** DomaiNesia cPanel Addon Domain
- **Target Path:** `/home/apitowpc/acpalembang.web.id/`
- **Status:** domain belum dibeli, folder hosting belum dibuat. Tahap awal dikerjakan lokal, deploy menunggu instruksi pemilik.
- **Metode:** skill `cpanel-domainesia` setelah DNS, doc root, dan SSL siap. Jangan deploy sebelum domain aktif.
- `.htaccess` sumbernya di `public/.htaccess`, paksaan HTTPS memakai `%{HTTP:X-Forwarded-Proto}` (server di balik proxy), bukan `%{HTTPS}`.

## Project Structure
- `src/pages/`: rute. Money page layanan di root (`/cuci-ac/`, `/service-ac/`, `/bongkar-pasang-ac/`, `/isi-freon-ac/`, `/perawatan-ac-bulanan/`), area di `/area/[slug]/`, blog di `/blog/`.
- `src/content/{services,areas,portfolio,blog}`: konten markdown.
- `src/layouts/`: `BaseLayout`, `ServiceLayout`, `AreaLayout`, `PageLayout`, `ArticleLayout`.
- `src/components/`: Header, Footer, SEO, JsonLd, ThreeHero, kartu, FAQ, CTA, tombol WhatsApp.
- `src/lib/`: `schema.ts` (JSON-LD), `articles.ts` (filter draft), `links.ts`.
- `public/images/{layanan,area,galeri,blog,og}`: gambar `.webp`.

## Konvensi Project
- **Warna**: primary `#0E7490` (cyan gelap), navy `#082F49`, aksen `#38BDF8`, bg `#F2FAFC`. Kesan sejuk, bersih, teknis.
- **Slug layanan**: `cuci-ac`, `service-ac`, `bongkar-pasang-ac`, `isi-freon-ac`, `perawatan-ac-bulanan`.
- **Slug area**: `sukarami-kenten`, `plaju-seberang-ulu`, `ilir-timur`, `ilir-barat`, `jakabaring`, `alang-alang-lebar`, `km-5-km-12`, `kalidoni-bukit-sangkal`, `kemuning-sako`.
- **Galeri** tidak memakai nama pelanggan. Selalu "Lingkup Pekerjaan" dan jenis unit.
- **Title** 50 - 60 karakter, **description** 110 - 160 karakter. Dicek setelah build.
- Halaman blog memakai `getPublishedArticles()` dari `src/lib/articles.ts` supaya `draft: true` tidak tayang.
- Artikel draft disimpan `draft: true` dengan `pubDate`; jangan hapus flag tanpa instruksi.
- Harga selalu rentang dan wajib menyebut apa yang belum termasuk.
- Larangan klaim: bukan service center resmi merek, tanpa angka unit/pelanggan karangan, tanpa testimoni fiktif.
- Hormati `prefers-reduced-motion` untuk semua efek scroll dan three.js.
- three.js hanya dimuat di homepage, ditunda ke idle, dan hanya untuk layar >= 768px.

### Aturan Trailing Slash (WAJIB)

Semua URL halaman berakhiran slash.

- Benar: `/cuci-ac/`, `/area/kenten/`, `/blog/<slug>/`, `/kontak/`, `/tentang-kami/`.
- Salah: `/cuci-ac`, `/blog`, `/kontak`.
- Pengecualian: beranda `/`, anchor `/#layanan`, dan berkas statis (`/images/x.webp`, `/favicon.svg`).

Jangan menulis `href="/path"` langsung. Pakai helper `src/lib/links.ts` (`serviceHref()`, `areaHref()`, `articleHref()`, `HREF.*`, `denganPath()`). Berlaku juga untuk `NAV` di `src/config/site.ts`, breadcrumb, canonical, JSON-LD, dan tautan markdown artikel.

Pemeriksaan wajib setelah build: `python3 _workflow/cek_trailing_slash.py` (didaftarkan sebagai `cek_trailing_slash` di `_workflow/situs.py`, otomatis dijalankan `ship.py`).

## Recent Updates & Progress
- [x] `SUMBER-PENGETAHUAN.md` dan `AGENTS.md` dibuat dari data pemilik.
- [x] Riset keyword awal diterima (fokus service AC, cuci AC, pasang AC, area Kenten dan Plaju).
- [x] Scaffold Astro, config, tokens, komponen, layout, three.js homepage.
- [x] 5 money page layanan, 9 halaman area, galeri, tentang-kami, kontak, blog index, 404.
- [x] Aset publik: favicon (SVG/ICO/PNG), webmanifest, robots, llms.txt, OG 1200x630, gambar placeholder.
- [x] Terdaftar di `_workflow/situs.py` (ID 17, port 4353, cek trailing slash).
- [x] `npm run build` bersih, `astro check` tanpa error, `cek_trailing_slash.py` dan `cek_tautan.py` lolos.
- [x] 20 gambar hasil Google Flow sudah di-sync ke `public/images/` (WebP 800x597, EXIF POCO M4 + GPS). Antrean gambar kosong.
- [x] Repo git dibuat, remote `https://github.com/boimthinks/ac-palembang.git`, commit awal `ffeecac` sudah di-push.
- [x] Rencana 30 judul artikel dari CSV keyword, tersimpan di `RENCANA-ARTIKEL.md` dan terdaftar sebagai `rencana` di `_workflow/situs.py`.
- [x] Domain `acpalembang.web.id` aktif (SSL jalan), dideploy ke cPanel DomaiNesia (`/home/apitowpc/acpalembang.web.id/`) via skill `cpanel-domainesia`. 26 halaman tayang.
- [x] Prompt OG image (beranda, blog, galeri, kontak, tentang kami) ada di `OG-IMAGE-PROMPT.md`, memakai karakter `@Fajri Teknisi AC` di Google Flow. Meta `og:image:width/height` sudah sesuai berkas asli.
- [x] 5 OG image hasil Google Flow (karakter `@Fajri Teknisi AC`) sudah dipasang: WebP 1200x630 di `public/images/og/`, meta `og:image:width/height` cocok. `.htaccess` juga diberi `Options -Indexes` + `DirectoryIndex index.html` dan baris non-www sudah menunjuk `acpalembang.web.id`.
- [x] Gelombang 1 selesai: 6 artikel terbit (`draft: false`, 11 Des 2026) + 6 draft (`draft: true`, rencana 12-17 Des 2026). 12 prompt gambar tercatat di `_workflow/inbox-gambar/ANTREAN.md`.
- [x] 12 gambar blog hasil Google Flow sudah masuk dan menggantikan placeholder (`gambar.py sync --force`, WebP 800x597, EXIF POCO + GPS). Antrean gambar kosong, arsip di `_workflow/arsip-antrean/acpalembang.web.id/2026-12.md`.
- [ ] Terbitkan 6 draft satu per hari lewat `terbit.py` (rencana 12 sampai 17 Desember 2026).
- [ ] Domain, DNS, doc root, SSL, lalu deploy.

---

## Standar Wajib Artikel dan Draft (rujukan AGENTS.md induk)

Berlaku untuk semua artikel dan draft di project ini. Rujukan lengkap:
`AGENTS.md` induk bagian `Standar Wajib Artikel dan Draft`.

- Draft baru wajib `draft: true`; jangan ubah manual, terbitkan lewat
  `python3 _workflow/terbit.py terbit --site acpalembang.web.id`.
- Judul SEO 50-60 karakter, description/meta 110-160 karakter, tanpa em dash,
  en dash, emoji, atau pola AI. Semua fakta dari `SUMBER-PENGETAHUAN.md`.
- Gambar lokal `.webp` dengan nama file = slug artikel; `imgPrompt` bahasa
  Inggris satu paragraf.
- Artikel pilar (>=600 kata, intent komersial) wajib punya minimal satu tabel
  komparasi markdown (3-4 kolom, baris `|---|`) dan blok FAQ minimal 3
  pertanyaan (disarankan 4-6) sejak tahap draft, bukan menunggu terbit.
- FAQ project ini: FAQ teks badan koleksi `blog` (schema `blog` tidak punya
  field `faq`), dengan heading `## Pertanyaan yang Sering Diajukan Seputar
  <topik>` lalu tiap pertanyaan `### <pertanyaan>` dan paragraf jawaban.
  `FAQPage` JSON-LD DILARANG ditambahkan.
- Audit wajib sebelum draft dianggap selesai (dari folder induk):
  `python3 _workflow/audit_pilar.py --draft --site acpalembang.web.id --rinci`,
  `python3 _workflow/audit_teknis.py --site acpalembang.web.id --rinci`,
  `python3 _workflow/cek_tautan.py --site acpalembang.web.id`,
  `python3 _workflow/status.py --stok`. Wajib 0 kurang tabel/FAQ, 0 judul
  kembar, 0 judul/description di luar rentang, 0 tautan internal rusak.
  Gambar yang belum ada dicatat menunggu Fase B.
- Wajib lolos enam butir Gerbang Kepatuhan Spam Google di `AGENTS.md` induk.

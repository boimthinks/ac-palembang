# Prompt OG Image - acpalembang.web.id

Open Graph dipakai saat tautan dibagikan di WhatsApp, Facebook, LinkedIn, X,
dan Telegram. Ukuran standar 1200 x 630 piksel (rasio 1,91:1).

Generate di Google Flow dengan rasio **16:9**, subjek di tengah, lalu hasilnya
di-crop ke 1200x630 saat masuk ke `public/images/og/`. Sisakan ruang kosong di
satu sisi supaya teks tautan tidak menutupi subjek.

Karakter tersimpan di Google Flow sebagai `@Fajri Teknisi AC` (sudah lengkap
dengan pakaian, jadi jangan mendeskripsikan pakaian di prompt). Ganti
`##Fajri Teknisi AC##` menjadi `@Fajri Teknisi AC` di Google Flow.

Simpan hasil generate ke `_workflow/inbox-gambar/acpalembang.web.id/og/`
dengan nama berkas sesuai kolom **Simpan sebagai**.

| Halaman | Simpan sebagai |
|---|---|
| Beranda | `og-home.png` |
| Blog (arsip) | `og-blog.png` |
| Galeri | `og-galeri.png` |
| Kontak | `og-kontak.png` |
| Tentang Kami | `og-tentang-kami.png` |

## 1. Beranda

Professional editorial photograph of ##Fajri Teknisi AC## standing beside a wall
mounted white split air conditioner in a tidy modern minimalist living room in
Palembang, holding a manifold gauge set in one hand and a small service notebook
in the other, looking directly at the camera with a calm confident expression,
light grey walls with a simple fabric sofa and a low wooden cabinet in the
background, clean tiled floor, a large window on the left letting in soft
daylight, subject positioned slightly right of center leaving clean empty space
on the left for a headline, professionally photographed for a commercial
property brochure, full-frame camera with a 35mm tilt-shift lens, f/8, tripod
steady, even exposure, clean uncluttered composition, straight verticals, crisp
fine detail, true-to-life color grading with cool clean whites, soft directional
tropical daylight, high dynamic range without blown highlights, no text, no
watermark, no logo

## 2. Blog (arsip)

Professional editorial photograph of ##Fajri Teknisi AC## sitting at a neat table
in a bright modern minimalist room in Palembang, explaining an air conditioner
problem to a homeowner seated across from him, an open notebook with simple
sketches of a split AC unit and a small remote control placed squarely on the
table, both leaning slightly toward the notebook, subject placed slightly left of
center with clean uncluttered space on the right, light grey walls and a simple
shelf in soft focus behind, soft daylight through a large window, professionally
photographed for a commercial property brochure, full-frame camera with a 35mm
tilt-shift lens, f/8, tripod steady, even exposure, clean uncluttered composition,
straight verticals, crisp fine detail, true-to-life color grading with cool clean
whites, soft directional tropical daylight, high dynamic range without blown
highlights, no text, no watermark, no logo

## 3. Galeri

Professional editorial photograph of ##Fajri Teknisi AC## servicing a white split
air conditioner outdoor unit mounted on the exterior wall of a modern minimalist
house in Palembang, condenser front panel removed and aluminium fins exposed, a
soft brush in one hand while the other steadies the unit, clean swept concrete
ground and a tidy planted border below, crisp painted masonry wall, subject
placed slightly right of center with open wall and sky providing clean empty
space on the left, clear afternoon light with clean geometric shadows,
professionally photographed for a commercial property brochure, full-frame camera
with a 35mm tilt-shift lens, f/8, tripod steady, even exposure, clean uncluttered
composition, straight verticals, crisp fine detail, true-to-life color grading
with cool clean whites, soft directional tropical daylight, high dynamic range
without blown highlights, no text, no watermark, no logo

## 4. Kontak

Professional editorial photograph of ##Fajri Teknisi AC## standing at the open
front door of a neat modern minimalist house in Palembang, holding a smartphone
in one hand ready to receive a service request, greeting with a friendly nod,
clean tiled porch with tidy potted plants beside the door, warm late afternoon
light, subject placed slightly right of center with clean empty wall space on the
left, professionally photographed for a commercial property brochure, full-frame
camera with a 35mm tilt-shift lens, f/8, tripod steady, even exposure, clean
uncluttered composition, straight verticals, crisp fine detail, true-to-life
color grading with cool clean whites, soft directional tropical daylight, high
dynamic range without blown highlights, no text, no watermark, no logo

## 5. Tentang Kami

Professional editorial photograph of ##Fajri Teknisi AC## standing outside a row
of tidy modern minimalist houses in a Palembang residential neighbourhood, arms
relaxed and a closed toolbox held at his side, calm friendly expression looking
at the camera, clean paving and a trimmed hedge behind him, evenly spaced young
palms, balanced daylight with controlled contrast, subject placed slightly left
of center with clean empty space on the right, professionally photographed for a
commercial property brochure, full-frame camera with a 35mm tilt-shift lens, f/8,
tripod steady, even exposure, clean uncluttered composition, straight verticals,
crisp fine detail, true-to-life color grading with cool clean whites, soft
directional tropical daylight, high dynamic range without blown highlights, no
text, no watermark, no logo

## Opsional: lima halaman layanan

Halaman `/cuci-ac/`, `/service-ac/`, `/bongkar-pasang-ac/`, `/isi-freon-ac/`,
dan `/perawatan-ac-bulanan/` sekarang memakai gambar hero 800x597. Bila ingin
OG khusus 1200x630 untuk kelimanya, siapkan lima prompt terpisah dengan karakter
`@Fajri Teknisi AC` dan adegan sesuai nama layanan.

## Catatan after generate

Antrean gambar artikel tidak dipakai untuk OG karena OG bukan bagian dari
frontmatter artikel. Cukup taruh berkas di folder inbox `og/`, lalu konversi ke
WebP 1200x630 dengan penamaan `og-<halaman>-ac-palembang.webp` seperti yang
sudah dipakai sekarang.

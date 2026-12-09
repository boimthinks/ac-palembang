export const SITE = {
  name: 'AC Palembang',
  legalName: 'AC Palembang',
  domain: 'acpalembang.web.id',
  url: 'https://acpalembang.web.id',
  tagline: 'Jasa Cuci, Service & Pasang AC Panggilan di Palembang',
  description:
    'Jasa cuci AC, service AC, bongkar pasang, isi freon, dan perawatan bulanan di Kota Palembang. Teknisi datang ke rumah, ruko, dan kantor dengan harga disepakati sebelum kerja.',
  phone: '+62 858-3281-0145',
  phoneHref: 'tel:+6285832810145',
  whatsapp: '6285832810145',
  whatsappHref: 'https://wa.me/6285832810145',
  address: {
    street: 'Jl. Pangeran SW Subekti No.50',
    village: '26 Ilir',
    district: 'Kec. Bukit Kecil',
    city: 'Kota Palembang',
    region: 'Sumatera Selatan',
    postalCode: '30136',
    country: 'ID',
  },
  addressLine:
    'Jl. Pangeran SW Subekti No.50, 26 Ilir, Kec. Bukit Kecil, Kota Palembang, Sumatera Selatan 30136',
  // Koordinat pendekatan pusat Kec. Bukit Kecil. Periksa ulang sebelum dipakai
  // untuk Google Business Profile.
  geo: { lat: -2.9866, lng: 104.7563 },
  areas: [
    'Sukarami & Kenten',
    'Plaju & Seberang Ulu',
    'Ilir Timur',
    'Ilir Barat',
    'Jakabaring',
    'Alang-Alang Lebar',
    'KM 5 - KM 12',
    'Kalidoni & Bukit Sangkal',
    'Kemuning & Sako',
  ],
  hours: 'Senin - Minggu, 08.00 - 18.00 WIB',
  hoursNote: 'Panggilan darurat di luar jam dengan konfirmasi admin',
  founded: '2020',
} as const;

export const NAV = [
  { label: 'Beranda', href: '/' },
  {
    label: 'Layanan',
    href: '/#layanan',
    children: [
      {
        label: 'Cuci AC',
        href: '/cuci-ac/',
        desc: 'Cuci indoor dan outdoor, cek tekanan dan aliran udara',
        icon: 'drop',
      },
      {
        label: 'Service & Perbaikan',
        href: '/service-ac/',
        desc: 'AC tidak dingin, bocor, mati, atau keluar kode error',
        icon: 'wrench',
      },
      {
        label: 'Bongkar Pasang',
        href: '/bongkar-pasang-ac/',
        desc: 'Pasang unit baru, pindah unit, dan penggantian pipa',
        icon: 'move',
      },
      {
        label: 'Isi Freon',
        href: '/isi-freon-ac/',
        desc: 'Cek tekanan, deteksi bocor, isi R32, R410A, dan R22',
        icon: 'gauge',
      },
      {
        label: 'Perawatan Bulanan',
        href: '/perawatan-ac-bulanan/',
        desc: 'Kontrak kunjungan berkala untuk ruko, kantor, dan usaha',
        icon: 'calendar',
      },
    ],
  },
  {
    label: 'Area',
    href: '/#area',
    children: [
      { label: 'Sukarami & Kenten', href: '/area/sukarami-kenten/', icon: 'pin' },
      { label: 'Plaju & Seberang Ulu', href: '/area/plaju-seberang-ulu/', icon: 'pin' },
      { label: 'Ilir Timur', href: '/area/ilir-timur/', icon: 'pin' },
      { label: 'Ilir Barat', href: '/area/ilir-barat/', icon: 'pin' },
      { label: 'Jakabaring', href: '/area/jakabaring/', icon: 'pin' },
      { label: 'Alang-Alang Lebar', href: '/area/alang-alang-lebar/', icon: 'pin' },
      { label: 'KM 5 - KM 12', href: '/area/km-5-km-12/', icon: 'pin' },
      { label: 'Kalidoni & Bukit Sangkal', href: '/area/kalidoni-bukit-sangkal/', icon: 'pin' },
      { label: 'Kemuning & Sako', href: '/area/kemuning-sako/', icon: 'pin' },
    ],
  },
  { label: 'Galeri', href: '/galeri/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Tentang Kami', href: '/tentang-kami/' },
] as const;

export const SERVICES = [
  {
    slug: 'cuci-ac',
    title: 'Cuci AC',
    short: 'Cuci',
    icon: 'drop',
    desc: 'Cuci indoor dan outdoor dengan pompa tekan, cek tekanan freon, dan pembersihan saluran pembuangan agar udara kembali dingin dan bersih.',
  },
  {
    slug: 'service-ac',
    title: 'Service & Perbaikan AC',
    short: 'Service',
    icon: 'wrench',
    desc: 'Diagnosa AC tidak dingin, bocor air, berisik, mati mendadak, atau keluar kode error, termasuk penggantian sparepart yang sudah disetujui.',
  },
  {
    slug: 'bongkar-pasang-ac',
    title: 'Bongkar Pasang AC',
    short: 'Pasang',
    icon: 'move',
    desc: 'Pasang unit baru, pindah unit saat renovasi atau pindah rumah, sampai perbaikan pipa dan instalasi kelistrikan unit.',
  },
  {
    slug: 'isi-freon-ac',
    title: 'Isi Freon AC',
    short: 'Freon',
    icon: 'gauge',
    desc: 'Cek tekanan, deteksi titik bocor, vakum, dan pengisian refrigerant R32, R410A, atau R22 sesuai spesifikasi unit.',
  },
  {
    slug: 'perawatan-ac-bulanan',
    title: 'Perawatan AC Bulanan',
    short: 'Kontrak',
    icon: 'calendar',
    desc: 'Kontrak kunjungan berkala untuk ruko, kantor, kos, dan usaha dengan beberapa unit agar AC tidak mogok saat jam sibuk.',
  },
] as const;

export const AREAS = [
  {
    slug: 'sukarami-kenten',
    title: 'Sukarami & Kenten',
    short: 'Sukarami',
    icon: 'pin',
    desc: 'Perumahan padat dan ruko di koridor Sukarami sampai Kenten, banyak unit rumah tangga dan usaha kecil yang butuh cuci serta service cepat.',
  },
  {
    slug: 'plaju-seberang-ulu',
    title: 'Plaju & Seberang Ulu',
    short: 'Plaju',
    icon: 'pin',
    desc: 'Kawasan industri dan permukiman pekerja di seberang ilir, termasuk ruko dan mess yang AC-nya bekerja hampir sepanjang hari.',
  },
  {
    slug: 'ilir-timur',
    title: 'Ilir Timur I - III',
    short: 'Ilir Timur',
    icon: 'pin',
    desc: 'Pusat kota dengan ruko, kantor, dan hunian vertikal, dekat kawasan dagang dan perkantoran yang jam operasionalnya panjang.',
  },
  {
    slug: 'ilir-barat',
    title: 'Ilir Barat I - II',
    short: 'Ilir Barat',
    icon: 'pin',
    desc: 'Ruko dan rumah di koridor Sekanak, Pasar 16 Ilir, dan sekitar pusat dagang barat kota Palembang.',
  },
  {
    slug: 'jakabaring',
    title: 'Jakabaring',
    short: 'Jakabaring',
    icon: 'pin',
    desc: 'Perumahan baru, hunian, dan fasilitas kawasan Jakabaring yang banyak memakai AC split dan cassette.',
  },
  {
    slug: 'alang-alang-lebar',
    title: 'Alang-Alang Lebar',
    short: 'Alang-Alang',
    icon: 'pin',
    desc: 'Permukiman pinggir kota di koridor barat, dengan perumahan baru dan ruko yang terus bertambah.',
  },
  {
    slug: 'km-5-km-12',
    title: 'KM 5 - KM 12',
    short: 'KM 5-12',
    icon: 'pin',
    desc: 'Koridor jalan Palembang menuju Indralaya, deretan perumahan dan ruko di tepi jalan yang aksesnya perlu diatur.',
  },
  {
    slug: 'kalidoni-bukit-sangkal',
    title: 'Kalidoni & Bukit Sangkal',
    short: 'Kalidoni',
    icon: 'pin',
    desc: 'Permukiman dengan banyak unit rumah dan jalan kampung, perlu teknisi yang paham akses sempit dan titik outdoor di atap.',
  },
  {
    slug: 'kemuning-sako',
    title: 'Kemuning & Sako',
    short: 'Kemuning',
    icon: 'pin',
    desc: 'Perumahan dan ruko dekat pusat perbelanjaan, banyak unit yang dipakai siang malam oleh usaha keluarga.',
  },
] as const;

export const PROCESS = [
  {
    step: '01',
    title: 'Kirim Keluhan Lewat WhatsApp',
    body: 'Sebut jenis unit, jumlah AC, dan keluhannya. Admin membantu memperkirakan jenis pekerjaan dan kisaran biaya sebelum teknisi berangkat.',
  },
  {
    step: '02',
    title: 'Harga Disepakati Sebelum Kerja',
    body: 'Anda tahu angka dan cakupannya sebelum teknisi mulai. Tambahan sparepart atau freon hanya dikerjakan setelah Anda setuju.',
  },
  {
    step: '03',
    title: 'Teknisi Datang Sesuai Jadwal',
    body: 'Jadwal dikonfirmasi lewat WhatsApp. Teknisi membawa pompa tekan, vakum, manifold, dan alat kerja, bukan mengandalkan peralatan pinjaman.',
  },
  {
    step: '04',
    title: 'Pengerjaan dan Dokumentasi',
    body: 'Cuci sampai outdoor, cek tekanan dan aliran, lalu kondisi sebelum dan sesudah difoto sebagai laporan untuk Anda.',
  },
  {
    step: '05',
    title: 'Uji Fungsi dan Garansi',
    body: 'Unit dinyalakan dan dites bersama Anda. Pekerjaan dilindungi garansi 30 hari untuk masalah yang muncul dari pengerjaan.',
  },
] as const;

export const GALLERY_CATEGORIES = [
  { slug: 'cuci-ac', title: 'Cuci AC' },
  { slug: 'service-ac', title: 'Service & Perbaikan' },
  { slug: 'bongkar-pasang-ac', title: 'Bongkar Pasang' },
  { slug: 'isi-freon-ac', title: 'Isi Freon' },
  { slug: 'perawatan-ac-bulanan', title: 'Perawatan Bulanan' },
] as const;

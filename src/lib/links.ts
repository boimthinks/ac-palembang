import { SERVICES, AREAS } from '../config/site';

/**
 * Aturan URL situs ini: SEMUA tautan internal memakai trailing slash.
 *
 * Produksi dilayani sebagai direktori (build.format = 'directory') dan
 * .htaccess melakukan 301 dari /path ke /path/, sedangkan canonical juga
 * berakhiran '/'. Tautan internal yang ditulis tanpa slash menambah satu
 * lompatan 301 dan membuat isi situs tidak konsisten.
 *
 * Jangan menulis href="/..." secara langsung. Pakai helper di bawah ini,
 * atau fungsi denganPath() untuk path lain.
 */

/** Pastikan sebuah path internal diakhiri tepat satu trailing slash. */
export function denganPath(path: string): string {
  if (!path.startsWith('/')) path = `/${path}`;

  // Beranda dan tautan anchor tidak perlu disentuh.
  if (path === '/' || path.includes('#')) return path;

  // Berkas statis tidak boleh diberi trailing slash.
  if (/\.[a-z0-9]{1,8}$/i.test(path)) return path;

  return path.endsWith('/') ? path : `${path}/`;
}

export const HREF = {
  home: '/',
  blog: '/blog/',
  galeri: '/galeri/',
  kontak: '/kontak/',
  tentangKami: '/tentang-kami/',
} as const;

export function serviceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function areaBySlug(slug: string) {
  return AREAS.find((a) => a.slug === slug);
}

export function serviceHref(slug: string) {
  return denganPath(`/${slug}`);
}

export function areaHref(slug: string) {
  return denganPath(`/area/${slug}`);
}

export function articleHref(id: string) {
  return denganPath(`/blog/${id}`);
}

export function serviceTitle(slug: string) {
  return serviceBySlug(slug)?.title ?? slug;
}

export function areaTitle(slug: string) {
  return areaBySlug(slug)?.title ?? slug;
}

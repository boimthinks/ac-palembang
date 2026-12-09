import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const faq = z.object({
  q: z.string(),
  a: z.string(),
});

const point = z.object({
  title: z.string(),
  body: z.string(),
});

const priceRow = z.object({
  item: z.string(),
  price: z.string(),
  note: z.string().default(''),
});

/** Halaman pilar layanan (money pages) - URL root /[slug] */
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    heroImage: z.string(),
    heroAlt: z.string(),
    sortOrder: z.number().default(99),
    intro: z.object({
      lead: z.string(),
      body: z.array(z.string()).default([]),
    }),
    /** Tanda unit bermasalah, dipakai sebagai section "kapan butuh layanan ini" */
    painSigns: z.array(point).default([]),
    /** Cakupan pekerjaan, tiap item punya daftar rincian */
    scope: z
      .array(
        z.object({
          heading: z.string(),
          body: z.string(),
          items: z
            .array(z.object({ name: z.string(), spec: z.string() }))
            .default([]),
        })
      )
      .default([]),
    /** Tabel harga supaya konsisten dengan SUMBER-PENGETAHUAN */
    pricing: z
      .array(
        z.object({
          intro: z.string().default(''),
          rows: z.array(priceRow).default([]),
          note: z.string().default(''),
        })
      )
      .default([]),
    workflow: z.array(point).default([]),
    faq: z.array(faq).default([]),
    relatedServices: z.array(z.string()).default([]),
    relatedAreas: z.array(z.string()).default([]),
    relatedArticles: z.array(z.string()).default([]),
    updatedDate: z.coerce.date().optional(),
  }),
});

/** Halaman area layanan - URL /area/[slug] */
const areas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/areas' }),
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    heroImage: z.string(),
    heroAlt: z.string(),
    sortOrder: z.number().default(99),
    /** Nama kecamatan yang tercakup, untuk schema dan teks */
    districts: z.array(z.string()).default([]),
    landmarks: z.array(z.string()).default([]),
    intro: z.object({
      lead: z.string(),
      body: z.array(z.string()).default([]),
    }),
    localContext: z.array(point).default([]),
    services: z.array(z.string()).default([]),
    faq: z.array(faq).default([]),
    relatedAreas: z.array(z.string()).default([]),
    updatedDate: z.coerce.date().optional(),
  }),
});

/** Dokumentasi lingkup pekerjaan - URL /galeri */
const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    service: z.string(),
    area: z.string().default(''),
    unit: z.string().default(''),
    description: z.string(),
    image: z.string(),
    imageAlt: z.string(),
    scope: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    sortOrder: z.number().default(99),
  }),
});

/** Artikel blog - URL /blog/[slug] */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    heroImage: z.string().default('/images/blog/placeholder.webp'),
    heroAlt: z.string().default('Teknisi AC bekerja pada unit rumah di Palembang'),
    primaryService: z.string(),
    secondaryService: z.string().optional(),
    primaryArea: z.string().optional(),
    author: z.string().default('Tim AC Palembang'),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(true),
    /** Prompt gambar bahasa Inggris, satu paragraf, siap pakai di Google Flow */
    imgPrompt: z.string().default(''),
  }),
});

export const collections = { services, areas, portfolio, blog };

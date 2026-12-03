import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Yazılar: hikayeler ve yazılar (görselsiz metinler)
const yazilar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/yazilar' }),
  schema: z.object({
    baslik: z.string(),
    tur: z.enum(['hikaye', 'yazi']).default('yazi'),
    siir: z.boolean().default(false),
    tarih: z.coerce.date(),
    ozet: z.string().optional(),
    taslak: z.boolean().default(false),
  }),
});

// Fotoğraf serileri
const fotograflar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/fotograflar' }),
  schema: z.object({
    baslik: z.string(),
    baslik_sq: z.string().optional(),
    baslik_en: z.string().optional(),
    tarih: z.coerce.date(),
    toplam: z.number().optional(),
    kareler: z.array(z.string()).min(1),
    taslak: z.boolean().default(false),
  }),
});

// Arşiv görüntüleri
const arsiv = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/arsiv' }),
  schema: z.object({
    baslik: z.string(),
    baslik_sq: z.string().optional(),
    baslik_en: z.string().optional(),
    tarih: z.coerce.date(),
    yer: z.string().optional(),
    donem: z.string().optional(),
    kaynak: z.string().optional(),
    kareler: z.array(z.string()).min(1),
    taslak: z.boolean().default(false),
  }),
});

export const collections = { yazilar, fotograflar, arsiv };

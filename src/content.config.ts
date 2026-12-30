import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.enum(['Refleksi', 'Belajar', 'Catatan', 'Teknologi']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    cardBg: z.string().optional(),      // warna/gradasi background kartu di feed
cardText: z.string().optional(),    // warna teks kartu di feed
accentColor: z.string().optional(), // warna badge kategori / aksen
pageBg: z.string().optional(),      // warna/gradasi background halaman baca jurnal
coverImage: z.string().optional(),
  }),
});

export const collections = { blog };

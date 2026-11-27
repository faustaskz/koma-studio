import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.koma-studio.lt';

// Tik tikri puslapiai — /darbai, /paslaugos ir /susisiekite tik peradresuoja į pagrindinį puslapį.
const PAGES: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/paslaugos/google-ads', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/paslaugos/meta-ads', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/paslaugos/svetainiu-kurimas', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/paslaugos/seo-optimizacija', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/privatumo-politika', priority: 0.3, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGES.map((p) => ({
    url: `${BASE_URL}${p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}

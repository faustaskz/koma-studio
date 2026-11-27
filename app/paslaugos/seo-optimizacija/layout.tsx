import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SEO optimizacija',
  description: 'SEO optimizacija Lietuvoje – ilgalaikis organinis augimas ir pirmosios Google pozicijos jūsų verslui.',
  alternates: { canonical: '/paslaugos/seo-optimizacija' },
  openGraph: { url: '/paslaugos/seo-optimizacija', type: 'website', siteName: 'KOMA Studio', locale: 'lt_LT', images: ['/og-image.webp'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Meta Ads reklama',
  description: 'Meta Ads reklama Facebook ir Instagram – pasiekite savo auditorijas ir generuokite realius užsakymus.',
  alternates: { canonical: '/paslaugos/meta-ads' },
  openGraph: { url: '/paslaugos/meta-ads', type: 'website', siteName: 'KOMA Studio', locale: 'lt_LT', images: ['/og-image.webp'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

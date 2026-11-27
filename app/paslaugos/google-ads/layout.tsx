import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Google Ads reklama',
  description: 'Google Ads reklama Lietuvoje – tikslingos kampanijos, kurios atneša naujų klientų ir padidina pardavimus.',
  alternates: { canonical: '/paslaugos/google-ads' },
  openGraph: { url: '/paslaugos/google-ads', type: 'website', siteName: 'KOMA Studio', locale: 'lt_LT', images: ['/og-image.webp'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

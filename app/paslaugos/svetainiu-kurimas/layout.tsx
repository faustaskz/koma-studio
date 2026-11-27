import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Svetainių kūrimas',
  description: 'Modernių svetainių kūrimas Lietuvoje – greitos, profesionalios, orientuotos į konversiją nuo dizaino iki gyvo produkto.',
  alternates: { canonical: '/paslaugos/svetainiu-kurimas' },
  openGraph: { url: '/paslaugos/svetainiu-kurimas', type: 'website', siteName: 'KOMA Studio', locale: 'lt_LT', images: ['/og-image.webp'] },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

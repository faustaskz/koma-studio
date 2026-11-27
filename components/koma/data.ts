export type ServiceKey = 'google' | 'meta' | 'web' | 'seo';

export interface Service {
  key: ServiceKey;
  title: string;
  short: string;
  description: string;
  href: string;
  tags: string[];
  image: string;
}

export const SERVICES: Service[] = [
  {
    key: 'google',
    title: 'Google Ads',
    short: 'Paieškos ir display reklama',
    description:
      'Pasiekiame žmones, kurie jau ieško jūsų paslaugų. Optimizuojame kampanijas, kad gautumėte daugiau konversijų už mažesnę kainą.',
    href: '/paslaugos/google-ads',
    tags: ['Paieškos reklama', 'Display', 'Remarketingas', 'Konversijų stebėjimas'],
    image: '/scenes/card-lake.webp',
  },
  {
    key: 'meta',
    title: 'Meta Ads',
    short: 'Facebook ir Instagram reklama',
    description:
      'Tikslinės reklamos Facebook ir Instagram platformose — jūsų idealiam klientui, tinkamu laiku ir vietoje.',
    href: '/paslaugos/meta-ads',
    tags: ['Facebook', 'Instagram', 'Retargeting', 'Auditorijos'],
    image: '/scenes/card-lavender.webp',
  },
  {
    key: 'web',
    title: 'Svetainių kūrimas',
    short: 'Greitos, modernios svetainės',
    description:
      'Individualios svetainės pagal jūsų verslo tikslus: greitos, patogios ir sklandžiai veikiančios visuose įrenginiuose.',
    href: '/paslaugos/svetainiu-kurimas',
    tags: ['Dizainas', 'Mobili versija', 'Greitas įkėlimas', 'Animacijos'],
    image: '/scenes/card-dunes.webp',
  },
  {
    key: 'seo',
    title: 'SEO optimizacija',
    short: 'Matomumas Google paieškoje',
    description:
      'Sutvarkome techninius pagrindus, greitį ir svarbiausius SEO elementus, kad jūsų svetainė būtų geriau matoma Google.',
    href: '/paslaugos/seo-optimizacija',
    tags: ['Techninė SEO', 'Search Console', 'Core Web Vitals', 'Vietinė paieška'],
    image: '/scenes/card-meadow.webp',
  },
];

export const CONTACT_EMAIL = 'info@komastudio.lt';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Mail, MapPin } from 'lucide-react';

import '@/components/koma/koma.css';
import SiteHeader from '@/components/koma/SiteHeader';
import SiteFooter from '@/components/koma/SiteFooter';
import HeroDemo from '@/components/koma/HeroDemo';
import ProcessSplit from '@/components/koma/ProcessSplit';
import AsciiField, { type AsciiBand } from '@/components/koma/AsciiField';
import DotGlyph from '@/components/koma/DotGlyph';
import RevealObserver from '@/components/koma/RevealObserver';
import CookieBar from '@/components/koma/CookieBar';
import ConsultButton from '@/components/koma/ConsultButton';
import ServiceIcon from '@/components/koma/ServiceIcon';
import ContactForm from '@/components/ContactForm';
import { SERVICES, CONTACT_EMAIL } from '@/components/koma/data';

/* ── Simbolių juostos ant peizažų ── */
/* Hero fonas: 'mesh' — spalvų gradientas, 'hills' — ankstesnės kalvos su ASCII juostomis */
const HERO_BG: 'mesh' | 'hills' = 'mesh';

const HERO_BANDS: AsciiBand[] = [
  { y: 0.6, x0: 0, x1: 0.3, amp: 0.018, waves: 0.9, thick: 26, tilt: 0.05, phase: 0.4 },
  { y: 0.7, x0: 0, x1: 0.22, amp: 0.014, waves: 0.7, thick: 18, tilt: 0.03, phase: 2.1 },
  { y: 0.55, x0: 0.72, x1: 1, amp: 0.02, waves: 0.8, thick: 26, tilt: -0.04, phase: 1.2 },
  { y: 0.66, x0: 0.78, x1: 1, amp: 0.016, waves: 1, thick: 20, tilt: -0.02, phase: 3.3 },
  { y: 0.94, x0: 0, x1: 1, amp: 0.01, waves: 2.2, thick: 18, phase: 0.9, speed: 0.25 },
];

const CTA_BANDS: AsciiBand[] = [
  { y: 0.92, x0: 0.45, x1: 1, amp: 0.012, waves: 1.4, thick: 22, tilt: -0.3, phase: 0.2 },
  { y: 0.98, x0: 0.3, x1: 1, amp: 0.01, waves: 1.8, thick: 16, tilt: -0.18, phase: 1.7 },
];

/* ── Klientų logotipai (filtrai suvienodina juos šviesiame fone) ── */
const LOGOS = [
  { src: '/sellaut-logo.webp', alt: 'Sell-Auto', w: 498, h: 168, f: 'brightness(0)' },
  { src: '/vsr-statyba-logo.webp', alt: 'VSR Statyba', w: 1630, h: 640, f: 'brightness(0)', h2: 46 },
  { src: '/kamitra-ir-ko-logo.webp', alt: 'Kamitra ir Ko', w: 1359, h: 220, f: 'grayscale(1) contrast(1.4)', h2: 30 },
  { src: '/greenas-logo.webp', alt: 'Greenas', w: 225, h: 225, f: 'brightness(0)', h2: 64 },
  { src: '/artvomit-logo.webp', alt: 'Artvomit Studios', w: 500, h: 500, f: 'invert(1)', h2: 62 },
  { src: '/white-logo.webp', alt: 'Innomode', w: 800, h: 96, f: 'brightness(0)', h2: 24 },
  { src: '/vivasend.webp', alt: 'VivaSend', w: 400, h: 74, f: 'grayscale(1) brightness(.4)', h2: 30 },
];

/* ── Kodėl KOMA ── */
const WHY = [
  { glyph: '24h', t: 'Atsakome per 24 val.', d: 'Parašykite — per parą susisieksime ir aptarsime, kaip galime padėti.' },
  { glyph: 'ROI', t: 'Orientuoti į grąžą', d: 'Siekiame, kad kiekvienas investuotas euras duotų pamatuojamą rezultatą.' },
  { glyph: 'GA4', t: 'Matuojame viską', d: 'Konversijų stebėjimas nuo pirmos dienos — matote, kas veikia, o kas ne.' },
  { glyph: '100', t: 'Greitos svetainės', d: 'Core Web Vitals, mobili versija ir greitas įkėlimas — ne priedas, o standartas.' },
  { glyph: 'SEO', t: 'Techninė SEO iš karto', d: 'Teisinga struktūra, meta žymos ir sitemap — svetainė paruošta Google.' },
  { glyph: 'LT', t: 'Komanda Vilniuje', d: 'Kalbame jūsų kalba ir suprantame vietinę rinką bei klientus.' },
];

/* ── Darbai ── */
const WORK = [
  {
    title: 'Sell-Auto',
    desc: 'Automobilių užsakymo ir parvežimo iš Europos svetainė — nuo paieškos iki parvežimo.',
    img: '/work/sellauto.webp',
    url: 'sell-auto.lt',
    tags: [{ t: 'Svetainė', c: 'green' }, { t: 'Automobiliai', c: 'blue' }],
  },
  {
    title: 'Innomode',
    desc: 'Saulės elektrinių, energijos kaupiklių ir EV įkrovimo sprendimų įmonės svetainė.',
    img: '/work/innomode.webp',
    url: 'innomode.lt',
    tags: [{ t: 'Svetainė', c: 'green' }, { t: 'Energetika', c: 'sand' }],
  },
  {
    title: 'Artvomit Studios',
    desc: 'Londono kūrybinės studijos, kuriančios TV, kino ir reklamos projektus, svetainė.',
    img: '/work/artvomit.webp',
    url: 'artvomitstudios.com',
    tags: [{ t: 'Svetainė', c: 'green' }, { t: 'Kūryba', c: 'pink' }],
  },
  {
    title: 'EKIE namas',
    desc: 'Namų projektavimo ir statybos visoje Lietuvoje svetainė.',
    img: '/work/ekie.webp',
    url: 'ekie.lt',
    tags: [{ t: 'Svetainė', c: 'green' }, { t: 'Statyba', c: 'sand' }],
  },
  {
    title: 'Kretingos architektūros studija',
    desc: 'Architektūros studijos svetainė, kurioje pagrindinis dėmesys — projektams.',
    img: '/work/architektura.webp',
    url: 'architekturos-studija.lt',
    tags: [{ t: 'Svetainė', c: 'green' }, { t: 'Architektūra', c: 'blue' }],
  },
  {
    title: 'Vivasend',
    desc: 'Naujienlaiškių siuntimo platformos svetainė.',
    img: '/work/vivasend.webp',
    url: 'vivasend.lt',
    tags: [{ t: 'Svetainė', c: 'green' }, { t: 'SaaS', c: 'pink' }],
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'KOMA Studio',
  url: 'https://www.koma-studio.lt',
  email: CONTACT_EMAIL,
  image: 'https://www.koma-studio.lt/og-image.webp',
  address: { '@type': 'PostalAddress', addressLocality: 'Vilnius', addressCountry: 'LT' },
  areaServed: 'LT',
  knowsAbout: ['Google Ads', 'Meta Ads', 'SEO optimizacija', 'Svetainių kūrimas'],
};

export default function Home() {
  return (
    <div className="k-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />

      <main>
        {/* ═════ HERO ═════ */}
        <div className="k-hero-wrap">
          <section className={`k-hero k-hero--home${HERO_BG === 'mesh' ? ' k-hero--mesh' : ''}`} aria-labelledby="hero-title">
            {HERO_BG === 'mesh' ? (
              <div className="k-mesh" aria-hidden="true">
                <span className="k-mesh__blob k-mesh__blob--violet" />
                <span className="k-mesh__blob k-mesh__blob--blue" />
                <span className="k-mesh__blob k-mesh__blob--peach" />
                <span className="k-mesh__blob k-mesh__blob--white" />
              </div>
            ) : (
              <>
                <div className="k-hero__bg k-hero__bg--full">
                  <Image src="/scenes/hero-hills-v2.webp" alt="" fill preload sizes="100vw" />
                </div>
                <div className="k-hero__ascii"><AsciiField bands={HERO_BANDS} /></div>
              </>
            )}

            <div className="k-hero__copy">
              <h1 id="hero-title" className="k-h1">Reklama ir svetainės, <span className="k-accent">kurios atneša klientų</span></h1>
              <p className="k-lead">
                Google Ads, Meta Ads, SEO ir modernių svetainių kūrimas — viena komanda, aiški strategija ir pamatuojami rezultatai.
              </p>
              <div className="k-hero__actions">
                <ConsultButton className="k-btn k-btn--dark">Nemokama konsultacija</ConsultButton>
                <Link href="#darbai" className="k-btn k-btn--light">Peržiūrėti darbus</Link>
              </div>
            </div>

            <HeroDemo />
          </section>
        </div>

        {/* ═════ KLIENTAI ═════ */}
        <section className="k-logos" aria-label="Mūsų klientai">
          <div className="k-shell k-logos__row">
            <p className="k-logos__label">Mumis <b>pasitiki</b> augantys Lietuvos verslai:</p>
            <div className="k-marquee">
              <div className="k-marquee__track">
                {[...LOGOS, ...LOGOS].map((l, i) => (
                  <Image
                    key={i}
                    src={l.src}
                    alt={i < LOGOS.length ? l.alt : ''}
                    aria-hidden={i >= LOGOS.length || undefined}
                    width={l.w}
                    height={l.h}
                    className="k-logo"
                    style={{ filter: l.f, height: l.h2 ?? 40 }}
                    sizes="200px"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ═════ PROCESAS ═════ */}
        <ProcessSplit />

        {/* ═════ TAMSI DALIS ═════ */}
        <div className="k-dark">
          {/* Kodėl mes */}
          <section className="k-section" aria-labelledby="why-title">
            <div className="k-shell k-center k-section__head">
              <span className="k-pill k-pill--light k-reveal">Kodėl KOMA</span>
              <h2 id="why-title" className="k-h2 k-reveal" data-d="1">Rezultatai, kuriuos galima pamatuoti</h2>
              <p className="k-lead k-reveal" data-d="2">
                Kuriame ne tik vizualiai stiprius sprendimus, bet ir sistemas, kurios padeda verslui augti, generuoti užklausas ir išsiskirti rinkoje.
              </p>
              <div className="k-reveal" data-d="3" style={{ marginTop: 36 }}>
                <ConsultButton className="k-btn k-btn--ghost-dark">Aptarkime jūsų tikslus</ConsultButton>
              </div>
            </div>
            <div className="k-why">
              <div className="k-why__track">
                {[...WHY, ...WHY].map((w, i) => (
                  <article key={i} className="k-dotcard" aria-hidden={i >= WHY.length || undefined}>
                    <div className="k-dotcard__art"><DotGlyph text={w.glyph} /></div>
                    <h3 className="k-dotcard__t">{w.t}</h3>
                    <p className="k-dotcard__d">{w.d}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Paslaugos */}
          <section id="paslaugos" className="k-section k-section--tight-top" aria-labelledby="svc-title">
            <div className="k-shell">
              <div className="k-center k-section__head">
                <span className="k-pill k-pill--light k-reveal">Paslaugos</span>
                <h2 id="svc-title" className="k-h2 k-reveal" data-d="1">Viskas, ko reikia augimui — vienoje komandoje</h2>
                <p className="k-lead k-reveal" data-d="2">
                  Reklama atveda žmones, svetainė juos paverčia klientais, o SEO užtikrina, kad jus rastų ir be reklamos.
                </p>
              </div>
              <div className="k-svc-grid">
                {SERVICES.map((s, i) => (
                  <Link key={s.key} href={s.href} className="k-svc k-reveal" data-d={String(i)}>
                    <div className="k-svc__bg">
                      <Image src={s.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1180px) 50vw, 25vw" />
                    </div>
                    <span className="k-svc__icon"><ServiceIcon k={s.key} /></span>
                    <h3 className="k-svc__t">{s.title}</h3>
                    <p className="k-svc__d">{s.description}</p>
                    <div className="k-chips">
                      {s.tags.map((t) => <span key={t} className="k-chip">{t}</span>)}
                    </div>
                    <span className="k-svc__more">Plačiau <ArrowRight aria-hidden="true" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Darbai */}
          <section id="darbai" className="k-section k-section--tight-top" aria-labelledby="work-title">
            <div className="k-shell">
              <div className="k-section__head k-section__head--row">
                <div>
                  <span className="k-pill k-pill--light k-reveal">Darbai</span>
                  <h2 id="work-title" className="k-h2 k-reveal" data-d="1">Neseniai paleisti projektai</h2>
                  <p className="k-lead k-reveal" data-d="2">Kiekvienas projektas — pritaikytas konkrečiam verslui, jo klientams ir tikslams.</p>
                </div>
              </div>

              <div className="k-works">
                {WORK.map((w, i) => (
                  <a
                    key={w.url}
                    href={`https://${w.url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="k-work k-reveal"
                    data-d={String(i % 3)}
                    aria-label={`${w.title} — atidaryti ${w.url} naujame lange`}
                  >
                    <div className="k-work__shot">
                      <div className="k-work__chrome"><i /><i /><i /><span>{w.url}</span><ArrowUpRight aria-hidden="true" /></div>
                      <Image src={w.img} alt={`${w.title} svetainės pagrindinis puslapis`} width={1600} height={900} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
                    </div>
                    <div className="k-work__body">
                      <div>
                        <h3 className="k-work__t">{w.title}</h3>
                        <p className="k-work__d">{w.desc}</p>
                      </div>
                      <div className="k-work__tags">
                        {w.tags.map((t) => <span key={t.t} className={`k-tag k-tag--${t.c}`}>{t.t}</span>)}
                      </div>
                    </div>
                  </a>
                ))}
              </div>

              <Link href="#kontaktai" className="k-work k-work--cta k-work--strip k-reveal">
                <span className="k-dotword" aria-hidden="true">JŪSŲ PROJEKTAS</span>
                <div className="k-work__body">
                  <div>
                    <h3 className="k-work__t">Kitas galite būti jūs</h3>
                    <p className="k-work__d">Papasakokite apie savo idėją — pasiūlysime, nuo ko pradėti.</p>
                  </div>
                  <span className="k-btn k-btn--white k-btn--sm">Pradėkime <ArrowUpRight aria-hidden="true" /></span>
                </div>
              </Link>
            </div>
          </section>

          {/* CTA + kontaktai */}
          <div className="k-cta-wrap" id="kontaktai">
            <section className="k-cta" aria-labelledby="cta-title">
              <div className="k-cta__bg"><Image src="/scenes/cta-dunes.webp" alt="" fill sizes="100vw" /></div>
              <div className="k-cta__ascii"><AsciiField bands={CTA_BANDS} /></div>
              <div className="k-shell k-cta__grid">
                <div className="k-cta__copy">
                  <span className="k-pill">Kontaktai</span>
                  <h2 id="cta-title" className="k-h2" style={{ marginTop: 22 }}>Aptarkime jūsų projektą</h2>
                  <p className="k-lead">Parašykite mums — atsakysime per 24 val. ir aptarsime, kaip galėtume padėti jūsų verslui augti.</p>
                  <div className="k-cta__contacts">
                    <a className="k-cta__contact" href={`mailto:${CONTACT_EMAIL}`}>
                      <span><Mail aria-hidden="true" /></span>
                      <span><small>El. paštas</small>{CONTACT_EMAIL}</span>
                    </a>
                    <div className="k-cta__contact">
                      <span><MapPin aria-hidden="true" /></span>
                      <span><small>Miestas</small>Vilnius, Lietuva</span>
                    </div>
                  </div>
                </div>
                <ContactForm />
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
      <CookieBar />
      <RevealObserver />
    </div>
  );
}

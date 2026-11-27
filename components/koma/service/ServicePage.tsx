import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CircleCheck, Mail, MapPin, Plus } from 'lucide-react';

import '../koma.css';
import SiteHeader from '../SiteHeader';
import SiteFooter from '../SiteFooter';
import HeroDemo from '../HeroDemo';
import RevealObserver from '../RevealObserver';
import CookieBar from '../CookieBar';
import ConsultButton from '../ConsultButton';
import ServiceIcon from '../ServiceIcon';
import ContactForm from '@/components/ContactForm';
import { SERVICES, CONTACT_EMAIL } from '../data';
import type { ServiceContent } from './types';

const pad = (i: number) => String(i + 1).padStart(2, '0');

export default function ServicePage({ c }: { c: ServiceContent }) {
  const others = SERVICES.filter((s) => s.key !== c.key);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: c.eyebrow,
      serviceType: c.eyebrow,
      description: c.lead,
      areaServed: 'LT',
      provider: { '@type': 'ProfessionalService', name: 'KOMA Studio', url: 'https://www.koma-studio.lt' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: c.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <div className="k-page" data-service={c.key}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader />

      <main>
        {/* ═════ HERO ═════ */}
        <div className="k-hero-wrap">
          <section className="k-hero k-hero--svc" aria-labelledby="svc-h1">
            <div className="k-hero__bg k-hero__bg--full">
              <Image src={c.heroImage} alt="" fill preload sizes="100vw" />
            </div>
            <div className="k-hero__copy">
              <span className="k-pill">
                <span className="k-pill__icon"><ServiceIcon k={c.key} /></span>
                {c.eyebrow}
              </span>
              <h1 id="svc-h1" className="k-h1" style={{ marginTop: 24 }}>
                {c.h1} <span className="k-h1__soft">{c.h1Soft}</span>
              </h1>
              <p className="k-lead">{c.lead}</p>
              <div className="k-hero__actions">
                <ConsultButton className="k-btn k-btn--dark" service={c.formService}>{c.primaryCta}</ConsultButton>
                <a href={c.secondaryCta.href} className="k-btn k-btn--light">{c.secondaryCta.label}</a>
              </div>
            </div>
            <HeroDemo initial={c.key} single />
          </section>
        </div>

        {/* ═════ PROBLEMA ═════ */}
        {c.problem && (
          <section id="problema" className="k-split" aria-labelledby="problem-title">
            <div className="k-shell k-split__grid">
              <div className="k-split__copy">
                <span className="k-pill k-reveal">Problema</span>
                <h2 id="problem-title" className="k-h2 k-reveal" data-d="1">{c.problem.title}</h2>
                {c.problem.lead && <p className="k-lead k-reveal" data-d="2">{c.problem.lead}</p>}
                <ul className="k-plist">
                  {c.problem.items.map((it, i) => (
                    <li key={it.t} className="k-reveal" data-d={String(Math.min(i, 3))}>
                      <span className="k-plist__x" aria-hidden="true" />
                      <div>
                        <div className="k-plist__t">{it.t}</div>
                        {it.d && <p className="k-plist__d">{it.d}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="k-scene k-reveal" data-d="1">
                <Image className="k-scene__bg" src={c.problem.image} alt="" fill sizes="(max-width: 960px) 100vw, 50vw" />
                <div className="k-glass k-glass--bottom">
                  <div className="k-glass__card">
                    <div className="k-glass__title">{c.problem.cardTitle}</div>
                    <p className="k-glass__text">{c.problem.cardText}</p>
                    <ConsultButton className="k-btn k-btn--dark k-btn--sm" service={c.formService}>
                      Kalbėkimės <ArrowRight className="k-arrow" aria-hidden="true" />
                    </ConsultButton>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ═════ SPRENDIMAS ═════ */}
        <section id="sprendimas" className="k-split k-split--rev" aria-labelledby="solution-title">
          <div className="k-shell k-split__grid">
            <div className="k-split__copy">
              <span className="k-pill k-reveal">Sprendimas</span>
              <h2 id="solution-title" className="k-h2 k-reveal" data-d="1">{c.solution.title}</h2>
              {c.solution.paragraphs?.map((p, i) => (
                <p key={i} className="k-lead k-lead--sm k-reveal" data-d="2">{p}</p>
              ))}
              <div className="k-reveal" data-d="3" style={{ marginTop: 34 }}>
                <ConsultButton className="k-btn k-btn--dark" service={c.formService}>
                  {c.solution.cta} <ArrowRight className="k-arrow" aria-hidden="true" />
                </ConsultButton>
              </div>
            </div>
            <div className="k-scene k-reveal" data-d="1">
              <Image className="k-scene__bg" src={c.solution.image} alt="" fill sizes="(max-width: 960px) 100vw, 50vw" />
              <div className="k-glass">
                <div className="k-glass__card">
                  <div className="k-glass__label">{c.solution.cardLabel}</div>
                  <ol className="k-numlist">
                    {c.solution.points.map((p, i) => (
                      <li key={p.t}>
                        <span className="k-numlist__n">{pad(i)}</span>
                        <span>
                          <span className="k-numlist__t">{p.t}</span>
                          {p.d && <span className="k-numlist__d">{p.d}</span>}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═════ TAMSI DALIS ═════ */}
        <div className="k-dark">
          {c.explainers && c.explainers.length > 0 && (
            <section className="k-section" aria-label="Kaip tai veikia">
              <div className="k-shell k-explain">
                {c.explainers.map((e) => (
                  <div key={e.title} className="k-explain__row k-reveal">
                    <div>
                      <span className="k-pill k-pill--light">{e.tag}</span>
                      <h2 className="k-h3 k-explain__t">{e.title}</h2>
                    </div>
                    <div>
                      {e.text.map((t, i) => <p key={i} className="k-explain__p">{t}</p>)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {c.included && (
            <section id="kas-ieina" className={`k-section${c.explainers ? ' k-section--tight-top' : ''}`} aria-labelledby="inc-title">
              <div className="k-shell">
                <div className="k-center k-section__head">
                  <span className="k-pill k-pill--light k-reveal">{c.included.tag}</span>
                  <h2 id="inc-title" className="k-h2 k-reveal" data-d="1">{c.included.title}</h2>
                  {c.included.intro?.map((p, i) => <p key={i} className="k-lead k-reveal" data-d="2">{p}</p>)}
                </div>
                <div className="k-cards3">
                  {c.included.items.map((it, i) => (
                    <article key={it.t} className="k-ncard k-reveal" data-d={String(i % 3)}>
                      <div className="k-ncard__n" aria-hidden="true">{pad(i)}</div>
                      <h3 className="k-ncard__t">{it.t}</h3>
                      {it.d && <p className="k-ncard__d">{it.d}</p>}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Procesas */}
          <section id="procesas" className="k-section k-section--tight-top" aria-labelledby="proc-title">
            <div className="k-shell">
              <div className="k-section__head">
                <span className="k-pill k-pill--light k-reveal">Procesas</span>
                <h2 id="proc-title" className="k-h2 k-reveal" data-d="1">{c.process.title}</h2>
              </div>
              <ol className="k-proc">
                {c.process.steps.map((s, i) => (
                  <li key={s.t} className="k-proc__step k-reveal" data-d={String(i)}>
                    <div className="k-proc__n" aria-hidden="true">{pad(i)}</div>
                    <div className="k-proc__line" aria-hidden="true" />
                    <h3 className="k-proc__t">{s.t}</h3>
                    {s.d && <p className="k-proc__d">{s.d}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Kam tinka */}
          {c.fit && (
            <section className="k-section k-section--tight-top" aria-labelledby="fit-title">
              <div className="k-shell k-fit">
                <div>
                  <span className="k-pill k-pill--light k-reveal">Kam tinka</span>
                  <h2 id="fit-title" className="k-h2 k-reveal" data-d="1">{c.fit.title}</h2>
                </div>
                <ul className={`k-fit__list${c.fit.items.some((i) => i.d) ? ' k-fit__list--rich' : ''}`}>
                  {c.fit.items.map((it, i) => (
                    <li key={it.t} className="k-reveal" data-d={String(i % 3)}>
                      <CircleCheck aria-hidden="true" />
                      <div>
                        <div className="k-fit__t">{it.t}</div>
                        {it.d && <p className="k-fit__d">{it.d}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Skaidrumas */}
          {c.trust && (
            <section className="k-section k-section--tight-top" aria-labelledby="trust-title">
              <div className="k-shell">
                <div className="k-center k-section__head">
                  <span className="k-pill k-pill--light k-reveal">{c.trust.tag}</span>
                  <h2 id="trust-title" className="k-h2 k-reveal" data-d="1">{c.trust.title}</h2>
                  {c.trust.lead?.map((p, i) => <p key={i} className="k-lead k-reveal" data-d="2">{p}</p>)}
                </div>
                <div className={`k-cards2${c.trust.items.length % 2 ? ' k-cards2--odd' : ''}`}>
                  {c.trust.items.map((it, i) => (
                    <article key={it.t} className="k-tcard k-reveal" data-d={String(i % 2)}>
                      <h3 className="k-tcard__t">{it.t}</h3>
                      {it.d && <p className="k-tcard__d">{it.d}</p>}
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* DUK */}
          <section id="duk" className="k-section k-section--tight-top" aria-labelledby="faq-title">
            <div className="k-shell k-faq">
              <div>
                <span className="k-pill k-pill--light k-reveal">DUK</span>
                <h2 id="faq-title" className="k-h2 k-reveal" data-d="1">Dažni klausimai</h2>
                <p className="k-lead k-reveal" data-d="2" style={{ marginTop: 20 }}>
                  Neradote atsakymo? Parašykite <a href={`mailto:${CONTACT_EMAIL}`} className="k-link">{CONTACT_EMAIL}</a>
                </p>
              </div>
              <div className="k-faq__list">
                {c.faq.map((f, i) => (
                  <details key={f.q} className="k-faq__item k-reveal" data-d={String(Math.min(i, 3))}>
                    <summary>
                      {f.q}
                      <span className="k-faq__icon" aria-hidden="true"><Plus /></span>
                    </summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Kitos paslaugos */}
          <section className="k-section k-section--tight-top" aria-labelledby="more-title">
            <div className="k-shell">
              <div className="k-section__head">
                <span className="k-pill k-pill--light k-reveal">Kitos paslaugos</span>
                <h2 id="more-title" className="k-h2 k-reveal" data-d="1">Geriausiai veikia kartu</h2>
              </div>
              <div className="k-more">
                {others.map((s, i) => (
                  <Link key={s.key} href={s.href} className="k-more__card k-reveal" data-d={String(i)}>
                    <Image src={s.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw" className="k-more__bg" />
                    <span className="k-svc__icon"><ServiceIcon k={s.key} /></span>
                    <span>
                      <span className="k-more__t">{s.title}</span>
                      <span className="k-more__d">{s.short}</span>
                    </span>
                    <ArrowRight className="k-more__arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* CTA + forma */}
          <div className="k-cta-wrap" id="kontaktai">
            <section className="k-cta" aria-labelledby="cta-title">
              <div className="k-cta__bg"><Image src="/scenes/cta-dunes.webp" alt="" fill sizes="100vw" /></div>
              <div className="k-shell k-cta__grid">
                <div className="k-cta__copy">
                  <span className="k-pill">Kontaktai</span>
                  <h2 id="cta-title" className="k-h2" style={{ marginTop: 22 }}>{c.final.title}</h2>
                  <p className="k-lead">{c.final.lead}</p>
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
                <ContactForm defaultService={c.formService} />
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

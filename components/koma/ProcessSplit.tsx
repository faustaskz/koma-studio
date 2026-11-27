'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronRight, CircleCheck } from 'lucide-react';

const STEP_MS = 6500;

const STEPS = [
  {
    title: 'Pokalbis ir auditas',
    desc: 'Išsiaiškiname tikslus, peržiūrime esamą svetainę, reklamas ir konkurentus.',
    label: '01 · Pradžia',
    card: 'Ką sužinome pirmiausia',
    items: [
      'Kokie jūsų verslo tikslai ir kas yra idealus klientas',
      'Kas šiandien veikia, o kur išleidžiami pinigai be grąžos',
      'Ką daro konkurentai paieškoje ir socialiniuose tinkluose',
    ],
    chips: ['Svetainės auditas', 'Reklamų paskyrų peržiūra', 'Konkurentai'],
  },
  {
    title: 'Strategija ir planas',
    desc: 'Sudarome aiškų planą: kanalai, biudžetas, žinutės ir ką matuosime.',
    label: '02 · Planas',
    card: 'Ką gaunate',
    items: [
      'Kanalų planą — Google, Meta, SEO ar svetainė',
      'Rekomenduojamą biudžetą ir lūkesčius',
      'Sutartus rodiklius, pagal kuriuos vertinsime rezultatą',
    ],
    chips: ['Biudžetas', 'Auditorijos', 'KPI'],
  },
  {
    title: 'Kūrimas ir paleidimas',
    desc: 'Kuriame svetainę ar kampanijas, nustatome konversijų stebėjimą ir paleidžiame.',
    label: '03 · Paleidimas',
    card: 'Prieš paleidžiant',
    items: [
      'Sukuriame ar atnaujiname svetainę, tekstus ir reklamas',
      'Įdiegiame konversijų stebėjimą (GA4, Google Ads, Meta Pixel)',
      'Patikriname greitį, mobilų vaizdą ir techninę SEO',
    ],
    chips: ['Dizainas', 'Konversijų stebėjimas', 'Testavimas'],
  },
  {
    title: 'Optimizavimas ir augimas',
    desc: 'Nuolat stebime duomenis, testuojame ir geriname — kad kiekvienas euras dirbtų.',
    label: '04 · Augimas',
    card: 'Kas vyksta toliau',
    items: [
      'Reguliarus kampanijų ir svetainės optimizavimas',
      'A/B testai: antraštės, vizualai, auditorijos',
      'Aiškios ataskaitos — matote, kas veikia ir kodėl',
    ],
    chips: ['Ataskaitos', 'A/B testai', 'Optimizavimas'],
  },
];

export default function ProcessSplit() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, paused, inView]);

  const step = STEPS[active];

  return (
    <section
      id="procesas"
      ref={ref}
      className="k-split"
      data-paused={paused || !inView}
      style={{ ['--k-step-ms' as string]: `${STEP_MS}ms` }}
    >
      <div className="k-shell k-split__grid">
        <div className="k-split__copy">
          <span className="k-pill k-reveal">Kaip dirbame</span>
          <h2 className="k-h2 k-reveal" data-d="1">Nuo pirmo pokalbio iki rezultato</h2>
          <p className="k-lead k-reveal" data-d="2">
            Be nereikalingo sudėtingumo. Dirbame aiškiai, greitai ir orientuotai į rezultatą — visada žinote, kas vyksta.
          </p>
          <div
            className="k-steps"
            role="tablist"
            aria-label="Darbo etapai"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {STEPS.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                id={`${id}-s${i}`}
                aria-selected={active === i}
                aria-controls={`${id}-panel`}
                className="k-step"
                onClick={() => setActive(i)}
              >
                <span>
                  <span className="k-step__t"><span className="k-step__n">0{i + 1}</span>{s.title}</span>
                  <span className="k-step__d" style={{ display: 'block' }}>{s.desc}</span>
                </span>
                <span className="k-step__chev" aria-hidden="true"><ChevronRight /></span>
                <span className="k-step__bar" aria-hidden="true"><i key={active === i ? `on-${active}` : 'off'} /></span>
              </button>
            ))}
          </div>
        </div>

        <div className="k-scene k-reveal" data-d="1">
          <Image
            className="k-scene__bg"
            src="/scenes/heather-coast.webp"
            alt=""
            fill
            sizes="(max-width: 960px) 100vw, 50vw"
          />
          <div className="k-glass" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-s${active}`}>
            <div key={active} className="k-fade-swap">
              <div className="k-glass__card">
                <div className="k-glass__label">{step.label}</div>
                <div className="k-glass__title">{step.card}</div>
                <ul className="k-check">
                  {step.items.map((it) => (
                    <li key={it}><CircleCheck aria-hidden="true" />{it}</li>
                  ))}
                </ul>
              </div>
              <div className="k-glass__card">
                <div className="k-chips">
                  {step.chips.map((c) => <span key={c} className="k-chip">{c}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

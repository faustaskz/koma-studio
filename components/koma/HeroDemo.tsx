'use client';

import { useId, useState, type ReactNode } from 'react';
import { Search, ArrowUp, ArrowUpRight } from 'lucide-react';
import type { ServiceKey } from './data';

/* Visi skaičiai — iliustraciniai pavyzdžiai, ne realūs klientų duomenys. */

const TABS: { key: ServiceKey; label: string }[] = [
  { key: 'google', label: 'Google Ads' },
  { key: 'meta', label: 'Meta Ads' },
  { key: 'seo', label: 'SEO' },
  { key: 'web', label: 'Svetainės' },
];

const DATA = {
  google: {
    query: 'santechnikas vilniuje',
    results: [
      {
        ad: true,
        fav: 'J',
        name: 'Jūsų verslas',
        url: 'jusuverslas.lt › santechnika',
        title: 'Santechnikas Vilniuje — atvykstame tą pačią dieną',
        desc: 'Avarinis iškvietimas, vamzdynų keitimas ir montavimas. Fiksuota kaina iš anksto, garantija darbams.',
      },
      {
        ad: false,
        fav: 'J',
        name: 'Jūsų verslas',
        url: 'jusuverslas.lt › kainos',
        title: 'Santechnikos darbų kainos 2026 | Jūsų verslas',
        desc: 'Aiškus kainynas be paslėptų mokesčių. Užsisakykite internetu per 2 minutes.',
      },
    ],
    kpis: [
      { l: 'Parodymai', v: '48 210', d: '+31 %' },
      { l: 'Paspaudimai', v: '2 614', d: '+44 %' },
      { l: 'CTR', v: '5,4 %', d: '+1,2 p.p.' },
      { l: 'Konversijos', v: '187', d: '+62 %' },
    ],
  },
  meta: {
    rows: [
      { name: 'Rudens akcija — Reels', status: 'Aktyvi', reach: '112 400', leads: '236', cpl: '3,12 €' },
      { name: 'Retargeting — svetainės lankytojai', status: 'Aktyvi', reach: '18 950', leads: '94', cpl: '2,05 €' },
      { name: 'Panašios auditorijos 1 %', status: 'Aktyvi', reach: '76 300', leads: '141', cpl: '3,48 €' },
      { name: 'Prekės ženklo žinomumas', status: 'Pristabdyta', reach: '204 800', leads: '—', cpl: '—' },
    ],
  },
  seo: {
    rows: [
      { kw: 'buhalterinė apskaita vilnius', pos: 2, delta: 14 },
      { kw: 'buhalterinės paslaugos įmonėms', pos: 3, delta: 9 },
      { kw: 'mažos įmonės buhalterija', pos: 5, delta: 21 },
      { kw: 'buhalteris uab kaina', pos: 7, delta: 12 },
    ],
    traffic: '+182 %',
  },
  web: {
    scores: [
      { l: 'Našumas', v: 98 },
      { l: 'Prieinamumas', v: 100 },
      { l: 'Gera praktika', v: 100 },
      { l: 'SEO', v: 100 },
    ],
    vitals: [
      { l: 'LCP', v: '0,8 s' },
      { l: 'CLS', v: '0' },
      { l: 'INP', v: '48 ms' },
    ],
  },
};

const META: Record<ServiceKey, { query: string; found: string }> = {
  google: { query: DATA.google.query, found: 'Paieškos kampanija · 30 d.' },
  meta: { query: 'Kampanijos · Facebook ir Instagram', found: '4 kampanijos · 30 d.' },
  seo: { query: 'Raktažodžių pozicijos · Google.lt', found: 'Organinis srautas ' + DATA.seo.traffic + ' per 6 mėn.' },
  web: { query: 'jusuverslas.lt', found: 'PageSpeed Insights · mobilus' },
};

/* Paprastas JSON sintaksės paryškinimas */
function JsonView({ value }: { value: unknown }) {
  const json = JSON.stringify(value, null, 2);
  const parts: ReactNode[] = [];
  const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(-?\d+(?:\.\d+)?)\b|\b(true|false|null)\b/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(json))) {
    if (m.index > last) parts.push(json.slice(last, m.index));
    if (m[1]) parts.push(<span key={i++} className={m[2] ? 'k' : 's'}>{m[1]}</span>, m[2] ?? '');
    else if (m[3]) parts.push(<span key={i++} className="n">{m[3]}</span>);
    else if (m[4]) parts.push(<span key={i++} className="b">{m[4]}</span>);
    last = re.lastIndex;
  }
  parts.push(json.slice(last));
  return <pre className="k-code">{parts}</pre>;
}

function Gauge({ v }: { v: number }) {
  const r = 34, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 84 84" aria-hidden="true">
      <circle cx="42" cy="42" r={r} fill="none" stroke="#dcfce7" strokeWidth="7" />
      <circle
        cx="42" cy="42" r={r} fill="none" stroke="#16a34a" strokeWidth="7" strokeLinecap="round"
        strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} transform="rotate(-90 42 42)"
      />
      <text x="42" y="43" textAnchor="middle" dominantBaseline="middle" fontSize="22" fontWeight="600" fill="#166534" fontFamily="inherit">{v}</text>
    </svg>
  );
}

function Visual({ tab }: { tab: ServiceKey }) {
  if (tab === 'google') {
    return (
      <>
        <div className="k-res">
          {DATA.google.results.map((r, i) => (
            <div key={i} className="k-res__item">
              <div className="k-res__src">
                {r.ad && <span className="k-res__ad">Remiama</span>}
                <span className="k-res__fav">{r.fav}</span>
                <span className="k-res__name">{r.name}</span>
                <span>·</span>
                <span>{r.url}</span>
              </div>
              <div className="k-res__title">{r.title}</div>
              <div className="k-res__desc">{r.desc}</div>
            </div>
          ))}
        </div>
        <div className="k-kpis">
          {DATA.google.kpis.map((k) => (
            <div key={k.l} className="k-kpi">
              <div className="k-kpi__l">{k.l}</div>
              <div className="k-kpi__v">{k.v}</div>
              <div className="k-kpi__d">{k.d}</div>
            </div>
          ))}
        </div>
      </>
    );
  }
  if (tab === 'meta') {
    return (
      <div className="k-table-wrap">
        <table className="k-table">
          <thead>
            <tr><th>Kampanija</th><th>Būsena</th><th>Pasiekiamumas</th><th>Užklausos</th><th>Kaina / užkl.</th></tr>
          </thead>
          <tbody>
            {DATA.meta.rows.map((r) => (
              <tr key={r.name}>
                <td>{r.name}</td>
                <td><span className={`k-status${r.status === 'Aktyvi' ? '' : ' k-status--pause'}`}>{r.status}</span></td>
                <td>{r.reach}</td>
                <td>{r.leads}</td>
                <td>{r.cpl}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (tab === 'seo') {
    return (
      <div className="k-table-wrap">
        <table className="k-table">
          <thead>
            <tr><th>Raktažodis</th><th>Pozicija</th><th>Pokytis</th></tr>
          </thead>
          <tbody>
            {DATA.seo.rows.map((r) => (
              <tr key={r.kw}>
                <td>{r.kw}</td>
                <td>#{r.pos}</td>
                <td className="k-up">▲ {r.delta}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <>
      <div className="k-gauges">
        {DATA.web.scores.map((s) => (
          <div key={s.l} className="k-gauge">
            <Gauge v={s.v} />
            <div className="k-gauge__l">{s.l}</div>
          </div>
        ))}
      </div>
      <div className="k-vitals">
        {DATA.web.vitals.map((v) => (
          <div key={v.l} className="k-vital">{v.l}<b>{v.v}</b></div>
        ))}
      </div>
    </>
  );
}

export default function HeroDemo({ initial = 'google', single = false }: { initial?: ServiceKey; single?: boolean }) {
  const [tab, setTab] = useState<ServiceKey>(initial);
  const [mode, setMode] = useState<'visual' | 'json'>('visual');
  const id = useId();

  return (
    <div className={`k-demo${single ? ' k-demo--single' : ''}`}>
      {!single && (
      <div className="k-demo__tabs" role="tablist" aria-label="Paslaugų pavyzdžiai">
        {TABS.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            id={`${id}-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`${id}-panel`}
            className="k-demo__tab"
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      )}
      <div className="k-demo__frame">
        <div
          className="k-demo__panel"
          role={single ? undefined : 'tabpanel'}
          id={`${id}-panel`}
          aria-labelledby={single ? undefined : `${id}-tab-${tab}`}
        >
          <div className="k-demo__bar">
            <Search aria-hidden="true" />
            <span className="k-demo__query">{META[tab].query}</span>
            <a href="#kontaktai" className="k-btn k-btn--dark k-btn--sm">
              {tab === 'google' ? 'Ieškoti' : 'Noriu tokių rezultatų'}
              {tab === 'google' ? <ArrowUp aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
            </a>
          </div>
          <div className="k-demo__meta">
            <span>{META[tab].found}</span>
            <span className="k-demo__note">Iliustracinis pavyzdys</span>
            <div className="k-seg" role="group" aria-label="Rodinys">
              <button type="button" aria-pressed={mode === 'visual'} onClick={() => setMode('visual')}>Vaizdas</button>
              <button type="button" aria-pressed={mode === 'json'} onClick={() => setMode('json')}>JSON</button>
            </div>
          </div>
          <div key={tab + mode} className="k-fade-swap">
            {mode === 'visual' ? <Visual tab={tab} /> : <JsonView value={DATA[tab]} />}
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect, Suspense } from 'react';
import { PRESELECT_EVENT } from '@/components/koma/ConsultButton';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Google Ads',
  'Meta Ads',
  'Svetainių kūrimas',
  'SEO optimizacija',
  'Konsultacija',
  'Kita',
];

function ContactFormInner({ defaultService = '' }: { defaultService?: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const searchParams = useSearchParams();
  // Leidžia iš anksto pasirinkti paslaugą per nuorodą, pvz. /?paslauga=Meta%20Ads#kontaktai
  const [paslauga, setPaslauga] = useState(() => {
    const p = searchParams.get('paslauga') ?? searchParams.get('platforma') ?? defaultService;
    return SERVICE_OPTIONS.includes(p) ? p : '';
  });
  const [planas, setPlanas] = useState(() => searchParams.get('planas') ?? '');

  // Mygtukai „Nemokama konsultacija“ ir pan. gali iš anksto pažymėti paslaugą
  useEffect(() => {
    const onPreselect = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (v && SERVICE_OPTIONS.includes(v)) setPaslauga(v);
    };
    window.addEventListener(PRESELECT_EVENT, onPreselect);
    return () => window.removeEventListener(PRESELECT_EVENT, onPreselect);
  }, []);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');

    const form = e.currentTarget;
    const val = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | null)?.value ?? '';
    const data = {
      vardas: val('vardas'),
      email: val('email'),
      zinute: val('zinute'),
      paslauga,
      planas,
      company: val('company'), // apsauga nuo botų — žmonės šio lauko nemato
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setStatus('ok');
        form.reset();
        setPaslauga('');
        setPlanas('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="k-form" onSubmit={handleSubmit}>
      <div className="k-form__row">
        <div className="k-field">
          <label htmlFor="cf-vardas">Vardas</label>
          <input id="cf-vardas" className="k-input" type="text" name="vardas" placeholder="Jūsų vardas" autoComplete="name" required />
        </div>
        <div className="k-field">
          <label htmlFor="cf-email">El. paštas</label>
          <input id="cf-email" className="k-input" type="email" name="email" placeholder="vardas@imone.lt" autoComplete="email" required />
        </div>
      </div>
      <div className="k-field">
        <label htmlFor="cf-paslauga">Kas jus domina?</label>
        <select id="cf-paslauga" className="k-input" name="paslauga" value={paslauga} onChange={(e) => setPaslauga(e.target.value)}>
          <option value="">Pasirinkite paslaugą...</option>
          {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>
      <div className="k-field">
        <label htmlFor="cf-zinute">Žinutė</label>
        <textarea id="cf-zinute" className="k-input" name="zinute" placeholder="Trumpai papasakokite apie savo verslą ir tikslus..." required />
      </div>
      <div className="k-hp" aria-hidden="true">
        <label htmlFor="cf-company">Įmonė</label>
        <input id="cf-company" type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <button type="submit" className="k-btn k-btn--dark" disabled={status === 'sending'}>
        {status === 'sending' ? 'Siunčiama...' : 'Siųsti žinutę'}
        {status !== 'sending' && <ArrowRight className="k-arrow" aria-hidden="true" />}
      </button>
      <div aria-live="polite">
        {status === 'ok' && <div className="k-form__msg k-form__msg--ok">Žinutė išsiųsta! Atsakysime per 24 val.</div>}
        {status === 'error' && <div className="k-form__msg k-form__msg--err">Nepavyko išsiųsti. Bandykite dar kartą arba parašykite tiesiogiai el. paštu.</div>}
      </div>
      <p className="k-form__fine">
        Siųsdami sutinkate, kad jūsų duomenis naudosime tik atsakyti į užklausą. <Link href="/privatumo-politika">Privatumo politika</Link>.
      </p>
    </form>
  );
}

export default function ContactForm({ defaultService }: { defaultService?: string }) {
  return (
    <Suspense fallback={null}>
      <ContactFormInner defaultService={defaultService} />
    </Suspense>
  );
}

import { Resend } from 'resend';
import { NextRequest, NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Netinkami duomenys' }, { status: 400 });
  }

  // Botų spąstai: paslėptas laukas, kurio žmogus neužpildo.
  // Atsakome "ok", kad botas nesuprastų, jog buvo atmestas.
  if (clip(body.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const vardas = clip(body.vardas, 120);
  const email = clip(body.email, 200);
  const zinute = clip(body.zinute, 5000);
  const paslauga = clip(body.paslauga, 120);
  const planas = clip(body.planas, 120);

  if (!vardas || !email || !zinute) {
    return NextResponse.json({ error: 'Trūksta laukų' }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Neteisingas el. paštas' }, { status: 400 });
  }

  const serviceInfo = [
    paslauga ? `Paslauga: ${paslauga}` : '',
    planas ? `Planas: ${planas}` : '',
  ].filter(Boolean).join('\n');

  const { error } = await resend.emails.send({
    from: 'no-reply@koma-studio.lt',
    to: 'info@komastudio.lt',
    subject: `Naujas užklausimas nuo ${vardas.replace(/[\r\n]+/g, ' ')}${paslauga ? ` — ${paslauga}` : ''}`,
    text: `Vardas: ${vardas}\nEl. paštas: ${email}${serviceInfo ? '\n' + serviceInfo : ''}\n\nŽinutė:\n${zinute}`,
    replyTo: email,
  });

  if (error) {
    return NextResponse.json({ error: 'Nepavyko išsiųsti' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}

'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const KEY = 'koma-cookie';

export default function CookieBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try { stored = localStorage.getItem(KEY); } catch { /* privatus režimas */ }
    if (stored !== null) return;
    const t = setTimeout(() => setShow(true), 1800);
    return () => clearTimeout(t);
  }, []);

  const choose = (v: '1' | '0') => {
    try { localStorage.setItem(KEY, v); } catch { /* ignoruojame */ }
    // Kitiems skriptams (pvz. būsimai analitikai) pranešame apie pasirinkimą
    window.dispatchEvent(new CustomEvent('koma-consent', { detail: v === '1' }));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="k-cookie" role="dialog" aria-live="polite" aria-label="Slapukų sutikimas">
      Naudojame slapukus svetainės veikimui.{' '}
      <Link href="/privatumo-politika">Sužinoti daugiau</Link>.
      <div className="k-cookie__btns">
        <button type="button" className="k-btn k-btn--light k-btn--sm" onClick={() => choose('0')}>Atmesti</button>
        <button type="button" className="k-btn k-btn--dark k-btn--sm" onClick={() => choose('1')}>Sutinku</button>
      </div>
    </div>
  );
}

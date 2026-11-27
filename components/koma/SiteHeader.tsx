'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { SERVICES } from './data';
import ServiceIcon from './ServiceIcon';
import { goToContact } from './ConsultButton';

const LINKS = [
  { label: 'Procesas', href: '/#procesas' },
  { label: 'Darbai', href: '/#darbai' },
  { label: 'Kontaktai', href: '/#kontaktai' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!ddOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDdOpen(false);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setDdOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [ddOpen, mobileOpen]);

  const enter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDdOpen(true);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setDdOpen(false), 140);
  };
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={`k-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="k-header__bar">
        <Link href="/" className="k-header__logo" aria-label="KOMA Studio — pradžia">
          <Image src="/brand/koma-logo-3-black.webp" alt="KOMA Studio" width={900} height={223} preload />
        </Link>

        <nav className="k-nav" aria-label="Pagrindinė navigacija">
          <div className="k-nav__dd" ref={ddRef} onMouseEnter={enter} onMouseLeave={leave}>
            <button
              type="button"
              className="k-nav__trigger"
              aria-expanded={ddOpen}
              aria-controls="k-dd-services"
              onClick={() => setDdOpen((v) => !v)}
            >
              Paslaugos <ChevronDown aria-hidden="true" />
            </button>
            <div id="k-dd-services" className={`k-dd${ddOpen ? ' is-open' : ''}`}>
              {SERVICES.map((s) => (
                <Link key={s.key} href={s.href} className="k-dd__item" onClick={() => setDdOpen(false)}>
                  <span className="k-dd__icon"><ServiceIcon k={s.key} /></span>
                  <span>
                    <span className="k-dd__title">{s.title}</span>
                    <span className="k-dd__desc" style={{ display: 'block' }}>{s.short}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="k-nav__link"
              onClick={l.href === '/#kontaktai' ? (e) => goToContact('', e) : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="k-header__actions">
          <Link href="/#kontaktai" className="k-btn k-btn--light k-btn--sm" onClick={(e) => goToContact('Konsultacija', e)}>
            Nemokama konsultacija
          </Link>
          <Link href="/#kontaktai" className="k-btn k-btn--dark k-btn--sm" onClick={(e) => goToContact('', e)}>Susisiekti</Link>
          <button
            type="button"
            className="k-burger"
            aria-label={mobileOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            aria-expanded={mobileOpen}
            aria-controls="k-mnav"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id="k-mnav" className={`k-mnav${mobileOpen ? ' is-open' : ''}`}>
        <div className="k-mnav__label">Paslaugos</div>
        {SERVICES.map((s) => (
          <Link key={s.key} href={s.href} className="k-mnav__link" onClick={closeMobile}>
            {s.title} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
        <div className="k-mnav__sep" />
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="k-mnav__link"
            onClick={(e) => { closeMobile(); if (l.href === '/#kontaktai') goToContact('', e); }}
          >
            {l.label}
          </Link>
        ))}
        <div className="k-mnav__cta">
          <Link href="/#kontaktai" className="k-btn k-btn--light k-btn--sm" onClick={(e) => { closeMobile(); goToContact('Konsultacija', e); }}>
            Konsultacija
          </Link>
          <Link href="/#kontaktai" className="k-btn k-btn--dark k-btn--sm" onClick={(e) => { closeMobile(); goToContact('', e); }}>Susisiekti</Link>
        </div>
      </div>
    </header>
  );
}

'use client';

import Link from 'next/link';
import type { ReactNode, MouseEvent } from 'react';

export const PRESELECT_EVENT = 'koma-preselect';

/**
 * Nuveda prie kontaktų formos (#kontaktai) ir iš anksto pažymi paslaugą.
 * Jei puslapyje formos nėra — nukreipia į pagrindinio puslapio kontaktus.
 */
export function goToContact(service = 'Konsultacija', e?: MouseEvent) {
  const el = document.getElementById('kontaktai');
  if (!el) return; // leidžiame nuorodai veikti įprastai (/#kontaktai)
  e?.preventDefault();
  window.dispatchEvent(new CustomEvent(PRESELECT_EVENT, { detail: service }));
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', '#kontaktai');
}

export default function ConsultButton({
  className,
  children,
  service = 'Konsultacija',
}: {
  className?: string;
  children: ReactNode;
  service?: string;
}) {
  return (
    <Link href="/#kontaktai" className={className} onClick={(e) => goToContact(service, e)}>
      {children}
    </Link>
  );
}

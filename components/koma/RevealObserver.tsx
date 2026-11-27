'use client';

import { useEffect } from 'react';

/**
 * Atsiradimo animacija .k-reveal elementams.
 * Be JS turinys visada matomas. Su JS — elementai, jau esantys ekrane, lieka matomi,
 * o žemiau esantys paslepiami ir švelniai atsiranda priartėjus.
 */
export default function RevealObserver() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const els = Array.from(document.querySelectorAll<HTMLElement>('.k-reveal:not(.is-in)'));
    const vh = window.innerHeight;
    // Kas jau matoma — nerodome iš naujo (kad nemirgėtų)
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add('is-in');
    });
    document.documentElement.classList.add('k-anim');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    els.forEach((el) => { if (!el.classList.contains('is-in')) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return null;
}

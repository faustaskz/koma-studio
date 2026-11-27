'use client';

import { useEffect, useRef } from 'react';

/**
 * Tekstas ar simbolis, nupieštas iš taškų (halftone stilius).
 * Taškų dydis priklauso nuo atstumo iki formos krašto ir lėtai "kvėpuoja".
 */
export default function DotGlyph({ text, step = 7 }: { text: string; step?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let pts: { x: number; y: number; a: number; s: number }[] = [];
    let w = 0, h = 0, raf = 0, visible = false, last = 0;

    const build = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const off = document.createElement('canvas');
      off.width = Math.round(w); off.height = Math.round(h);
      const o = off.getContext('2d', { willReadFrequently: true });
      if (!o) return;
      const family = getComputedStyle(canvas).fontFamily || 'sans-serif';
      let size = h * 0.62;
      o.font = `800 ${size}px ${family}`;
      const mw = o.measureText(text).width;
      if (mw > w * 0.84) size *= (w * 0.84) / mw;
      o.font = `800 ${size}px ${family}`;
      o.textAlign = 'center';
      o.textBaseline = 'middle';
      o.fillStyle = '#fff';
      o.fillText(text, w / 2, h / 2 + size * 0.04);
      // švelnus spindesys aplink raides
      o.filter = 'blur(6px)';
      o.globalAlpha = 0.45;
      o.fillText(text, w / 2, h / 2 + size * 0.04);

      const data = o.getImageData(0, 0, off.width, off.height).data;
      pts = [];
      for (let y = step / 2; y < h; y += step) {
        for (let x = step / 2; x < w; x += step) {
          const i = (Math.floor(y) * off.width + Math.floor(x)) * 4;
          const a = data[i + 3] / 255;
          if (a > 0.04) pts.push({ x, y, a, s: Math.random() * Math.PI * 2 });
        }
      }
    };

    const draw = (tMs: number) => {
      const t = tMs / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const pulse = reduced ? 1 : 0.8 + 0.2 * Math.sin(t * 1.4 + p.s + p.x * 0.02);
        const rad = Math.max(0.4, (step / 2) * 0.92 * Math.sqrt(p.a) * pulse);
        const g = Math.round(110 + 110 * p.a);
        ctx.fillStyle = `rgb(${g},${g},${g + 4})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (tMs: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || tMs - last < 60) return;
      last = tMs;
      draw(tMs);
    };

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      build();
      draw(0);
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    // palaukiame, kol šriftai įsikels, kad raidžių forma būtų teisinga
    if (document.fonts?.ready) document.fonts.ready.then(start); else start();

    const ro = new ResizeObserver(() => { if (started) { build(); draw(performance.now()); } });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [text, step]);

  return <canvas ref={ref} aria-hidden="true" style={{ fontFamily: 'var(--k-font)' }} />;
}

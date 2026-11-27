'use client';

import { useEffect, useRef } from 'react';

/**
 * Banguojančios simbolių juostos ("@#=+-.") ant peizažo — tarsi gamta virsta duomenimis.
 * Juostos aprašomos santykinėmis koordinatėmis (0–1), todėl prisitaiko prie bet kokio dydžio.
 */
export interface AsciiBand {
  /** juostos centro aukštis (0 = viršus, 1 = apačia) */
  y: number;
  /** pradžia ir pabaiga horizontaliai (0–1) */
  x0?: number;
  x1?: number;
  /** bangos amplitudė (dalis aukščio) */
  amp?: number;
  /** bangų skaičius per plotį */
  waves?: number;
  /** juostos storis pikseliais */
  thick?: number;
  /** pasvirimas: kiek y pasikeičia nuo kairės iki dešinės */
  tilt?: number;
  speed?: number;
  phase?: number;
}

const RAMP = ' .-:=+*#%@';

export default function AsciiField({
  bands,
  color = '255,255,255',
  cell = 10,
  opacity = 0.9,
  className,
}: {
  bands: AsciiBand[];
  color?: string;
  cell?: number;
  opacity?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1;
    let raf = 0;
    let visible = true;
    let last = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `600 ${cell}px ui-monospace, "SFMono-Regular", Menlo, monospace`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
    };

    const draw = (tMs: number) => {
      const t = tMs / 1000;
      ctx.clearRect(0, 0, w, h);
      const cols = Math.ceil(w / cell);
      const rowH = cell * 1.15;
      // mažesniuose ekranuose juostos plonesnės
      const scale = Math.min(1, Math.max(0.55, w / 1300));

      for (const b of bands) {
        const x0 = (b.x0 ?? 0) * w, x1 = (b.x1 ?? 1) * w;
        const amp = (b.amp ?? 0.03) * h;
        const waves = b.waves ?? 1.2;
        const thick = (b.thick ?? 26) * scale;
        const speed = b.speed ?? 0.35;
        const phase = b.phase ?? 0;
        const tilt = (b.tilt ?? 0) * h;

        for (let c = 0; c < cols; c++) {
          const x = c * cell + cell / 2;
          if (x < x0 || x > x1) continue;
          const u = (x - x0) / Math.max(1, x1 - x0);
          // galai nusmailėja
          const taper = Math.min(1, u / 0.12, (1 - u) / 0.12);
          const cy = b.y * h + tilt * u + amp * Math.sin(u * Math.PI * 2 * waves + phase + t * speed);
          const th = thick * (0.55 + 0.45 * Math.sin(u * 9 + phase * 2 + t * 0.4) ** 2) * taper;
          if (th < 2) continue;
          const r0 = Math.floor((cy - th) / rowH), r1 = Math.ceil((cy + th) / rowH);
          for (let r = r0; r <= r1; r++) {
            const y = r * rowH;
            const d = Math.abs(y - cy) / th;
            if (d > 1) continue;
            const n =
              0.55 +
              0.45 * Math.sin(c * 0.37 + r * 1.7 + t * 1.6 + phase) * Math.cos(c * 0.11 - t * 0.7 + r * 0.6);
            const v = (1 - d * d) * n;
            if (v < 0.12) continue;
            const ch = RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
            if (ch === ' ') continue;
            ctx.fillStyle = `rgba(${color},${(opacity * Math.min(1, v * 1.4)).toFixed(3)})`;
            ctx.fillText(ch, x, y);
          }
        }
      }
    };

    const loop = (tMs: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || tMs - last < 50) return; // ~20 kadrų/s užtenka
      last = tMs;
      draw(tMs);
    };

    resize();
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    if (reduced) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [bands, color, cell, opacity]);

  return <canvas ref={ref} className={className} aria-hidden="true" style={{ width: '100%', height: '100%', display: 'block' }} />;
}

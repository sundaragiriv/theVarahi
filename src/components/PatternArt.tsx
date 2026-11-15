/**
 * PatternArt — generative, dithered pixel fields in the HORIZON palette.
 *
 * The site's imagery. Not photographs and not generated "AI pictures": a grid
 * of cells whose brightness comes from a field function, quantised through an
 * ordered (Bayer) dither so it reads as pixel work. Every variant obeys the
 * one rule of the palette: blue carries most of the field and only the
 * brightest cells turn warm, so each piece has one light source in it.
 *
 * Colours are read from the --vn-* tokens at mount; nothing is hard-coded.
 *
 * It animates only while on screen and while the tab is visible, at ~30fps.
 * The pointer lights the cells near it. Under reduced motion it draws one
 * still frame and ignores the pointer.
 */
import React, { useEffect, useRef } from 'react';

export type PatternVariant = 'horizon' | 'rings' | 'flow' | 'grid' | 'bars' | 'scatter';

type Props = {
  variant: PatternVariant;
  /** changes the composition within a variant */
  seed?: number;
  /** cell size in CSS px */
  cell?: number;
  shape?: 'square' | 'dot';
  /** animation speed multiplier */
  speed?: number;
  /** let the pointer light the field */
  interactive?: boolean;
  className?: string;
};

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const LEVELS = 5;

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const rnd = (seed: number, k: number) => hash(seed * 17.13 + k * 3.71);

type Field = (x: number, y: number, t: number, ix: number, iy: number, aspect: number) => number;

function makeField(variant: PatternVariant, seed: number): Field {
  const a = rnd(seed, 1);
  const b = rnd(seed, 2);
  switch (variant) {
    case 'horizon': {
      const sx = 0.3 + a * 0.4;
      const hy = 0.7 + b * 0.12;
      return (x, y, t, ix, iy, aspect) => {
        const dx = (x - sx) * aspect;
        if (y < hy) {
          const dy = hy - y;
          const d = Math.sqrt(dx * dx + dy * dy * 1.6);
          let v = Math.exp(-d * 3.4) * 1.05;
          v += 0.07 * Math.sin(x * 14 + y * 40 - t * 0.9);
          const h = hash(ix * 73.1 + iy * 19.7 + seed);
          if (h > 0.986) v = Math.max(v, 0.35 + 0.3 * Math.sin(t * 1.4 + h * 40));
          return v;
        }
        const dy = y - hy;
        const streak = Math.exp(-Math.abs(dx) * (7 + dy * 18)) * Math.exp(-dy * 5);
        return streak * (0.65 + 0.35 * Math.sin(dy * 90 - t * 2.2)) + 0.05;
      };
    }
    case 'rings': {
      const cx = 0.25 + a * 0.5;
      const cy = 0.3 + b * 0.45;
      return (x, y, t, _ix, _iy, aspect) => {
        const dx = (x - cx) * aspect;
        const dy = y - cy;
        const d = Math.sqrt(dx * dx + dy * dy);
        const wave = 0.5 + 0.5 * Math.sin(d * 30 - t * 1.7);
        return wave * Math.exp(-d * 2.1) * 0.95 + Math.exp(-d * 11) * 0.9;
      };
    }
    case 'flow': {
      const tilt = 0.6 + a * 0.8;
      return (x, y, t) => {
        const u = x * 5 + Math.sin(y * 3.2 + t * 0.45 + a * 6) * 1.1;
        const w = Math.sin(u * tilt * 2.6 + y * 4 - t * 0.9) * 0.5 + 0.5;
        const w2 = Math.sin(u * 1.3 - y * 6 + t * 0.6) * 0.5 + 0.5;
        const mask = 0.25 + 0.75 * Math.pow(x * 0.6 + (1 - y) * 0.4, 1.6);
        return Math.pow(w * w2, 1.4) * mask * 1.25;
      };
    }
    case 'grid': {
      const blk = 4;
      return (_x, _y, t, ix, iy) => {
        const bx = Math.floor(ix / blk);
        const by = Math.floor(iy / blk);
        const h = hash(bx * 31.7 + by * 57.3 + seed * 9.1);
        const inX = ix % blk;
        const inY = iy % blk;
        if (inX === blk - 1 || inY === blk - 1) return 0.04;
        const lit = 0.5 + 0.5 * Math.sin(t * (0.35 + h * 0.5) + h * 6.283);
        // most modules stay blue; only the rare one is allowed to run warm
        const v = Math.pow(lit, 4) * (h > 0.94 ? 1.05 : h > 0.5 ? 0.62 : 0.4);
        return v + 0.1;
      };
    }
    case 'bars': {
      const span = 3;
      return (x, y, t, ix) => {
        const col = Math.floor(ix / span);
        if (ix % span === span - 1) return 0;
        const h = hash(col * 12.9 + seed * 4.3);
        const trend = 0.25 + x * 0.45;
        const height = Math.min(0.92, trend + 0.2 * (0.5 + 0.5 * Math.sin(t * 0.55 + h * 6.283)) + h * 0.08);
        const top = 1 - height;
        if (y < top) return 0.03;
        const fromTop = y - top;
        return 0.18 + Math.exp(-fromTop * 22) * 0.9 * (0.4 + x * 0.7);
      };
    }
    case 'scatter':
    default: {
      const cx = 0.55 + (a - 0.5) * 0.3;
      const cy = 0.55 + (b - 0.5) * 0.3;
      const n = 16;
      return (x, y, t, _ix, _iy, aspect) => {
        let v = 0;
        for (let k = 0; k < n; k++) {
          const ang = rnd(seed, k + 10) * Math.PI * 2;
          const p = (t * 0.045 + rnd(seed, k + 40)) % 1;
          const r = 0.75 * (1 - p);
          const px = cx + Math.cos(ang + p * 1.2) * r;
          const py = cy + Math.sin(ang + p * 1.2) * r * 0.8;
          const dx = (x - px) * aspect;
          const dy = y - py;
          v += Math.exp(-(dx * dx + dy * dy) * 900) * (0.5 + p * 0.6);
        }
        const dx = (x - cx) * aspect;
        const dy = y - cy;
        const d = Math.sqrt(dx * dx + dy * dy);
        return v + Math.exp(-d * 7) * 0.85 + 0.05;
      };
    }
  }
}

type Palette = string[];

function readPalette(el: Element): Palette {
  const cs = getComputedStyle(el);
  const v = (name: string, fb: string) => cs.getPropertyValue(name).trim() || fb;
  const accent = v('--vn-accent-rgb', '40, 84, 230');
  return [
    '',
    `rgba(${accent}, 0.32)`,
    `rgba(${accent}, 0.7)`,
    v('--vn-teal', '#6c96ff'),
    v('--vn-gold', '#f2b233'),
    v('--vn-gold-lit', '#ffd27a'),
  ];
}

const PatternArt: React.FC<Props> = ({
  variant,
  seed = 1,
  cell = 12,
  shape = 'square',
  speed = 1,
  interactive = true,
  className,
}) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const palette = readPalette(canvas);
    const field = makeField(variant, seed);
    const pointer = { x: -1, y: -1, k: 0 };

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = false;
    let last = 0;
    let clock = seed * 3.1;

    const draw = () => {
      const cols = Math.ceil(w / cell);
      const rows = Math.ceil(h / cell);
      const aspect = w / Math.max(h, 1);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (let iy = 0; iy < rows; iy++) {
        const y = (iy + 0.5) / rows;
        for (let ix = 0; ix < cols; ix++) {
          const x = (ix + 0.5) / cols;
          let v = field(x, y, clock, ix, iy, aspect);
          if (pointer.k > 0.01) {
            const dx = (x - pointer.x) * aspect;
            const dy = y - pointer.y;
            v += Math.exp(-(dx * dx + dy * dy) * 60) * 0.75 * pointer.k;
          }
          const dither = (BAYER[(iy & 3) * 4 + (ix & 3)] - 7.5) / 16;
          const q = Math.max(0, Math.min(LEVELS, Math.floor(v * LEVELS + dither + 0.5)));
          if (q === 0) continue;
          ctx.fillStyle = palette[q];
          const s = cell * (0.42 + 0.1 * q);
          const ox = ix * cell + (cell - s) / 2;
          const oy = iy * cell + (cell - s) / 2;
          if (shape === 'dot') {
            ctx.beginPath();
            ctx.arc(ox + s / 2, oy + s / 2, s / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(ox, oy, s, s);
          }
        }
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = last ? Math.min(now - last, 100) : 16;
      if (dt >= 32) {
        last = now;
        clock += (dt / 1000) * speed;
        // the pointer's light decays instead of switching off
        if (pointer.x < 0) pointer.k *= 0.9;
        draw();
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (reduced || raf) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, Math.round(r.width));
      h = Math.max(1, Math.round(r.height));
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(canvas);

    const onVis = () => {
      if (!document.hidden && visible) start();
    };
    document.addEventListener('visibilitychange', onVis);

    // listen on the parent so a card's whole surface drives the light
    const host = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - r.left) / r.width;
      pointer.y = (e.clientY - r.top) / r.height;
      pointer.k = Math.min(1, pointer.k + 0.25);
    };
    const onLeave = () => {
      pointer.x = -1;
    };
    if (interactive && !reduced) {
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
    }

    resize();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [variant, seed, cell, shape, speed, interactive]);

  return <canvas ref={ref} className={`vn-pattern${className ? ` ${className}` : ''}`} aria-hidden="true" />;
};

export default PatternArt;

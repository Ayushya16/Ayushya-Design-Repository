/* Small interaction pieces adapted from React Bits (Dot Grid, Rotating Text, Magnet, Logo Loop)
   and Kokonut UI (Slide to Confirm, Scroll Index, Save Status). No dependencies, no glows,
   and every one of them falls back to a still, usable state under reduced motion. */
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Check, ChevronsRight, Copy } from 'lucide-react';
import { cx } from './ui';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

/* ---------- Dot Grid: faint dots that brighten toward the accent near the cursor ---------- */
export const DotGrid = ({ gap = 28, radius = 150, className = '' }: { gap?: number; radius?: number; className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const live = finePointer() && !reduced();
    let w = 0, h = 0, raf = 0;
    let px = -9999, py = -9999;
    const draw = () => {
      raf = 0;
      ctx.clearRect(0, 0, w, h);
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const d = Math.hypot(x - px, y - py);
          const t = live ? Math.max(0, 1 - d / radius) : 0;
          const e = t * t;
          // white dots at rest, mint (#34d399) when close
          const r = Math.round(255 - 203 * e), g = Math.round(255 - 44 * e), b = Math.round(255 - 102 * e);
          ctx.fillStyle = `rgba(${r},${g},${b},${0.11 + 0.5 * e})`;
          ctx.beginPath();
          ctx.arc(x, y, 1 + 0.9 * e, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      schedule();
    };
    const onLeave = () => { px = py = -9999; schedule(); };
    const host = canvas.parentElement;
    if (live && host) { host.addEventListener('pointermove', onMove); host.addEventListener('pointerleave', onLeave); }
    return () => {
      ro.disconnect(); cancelAnimationFrame(raf);
      if (host) { host.removeEventListener('pointermove', onMove); host.removeEventListener('pointerleave', onLeave); }
    };
  }, [gap, radius]);
  return <canvas ref={ref} aria-hidden="true" className={cx('pointer-events-none absolute inset-0 h-full w-full', className)} />;
};

/* ---------- Rotating Text: cycles words, letters rise in one by one ---------- */
export const RotatingText = ({ words, ms = 2400, className = '' }: { words: string[]; ms?: number; className?: string }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced()) return;
    const id = window.setInterval(() => { if (!document.hidden) setI(v => (v + 1) % words.length); }, ms);
    return () => window.clearInterval(id);
  }, [words.length, ms]);
  return (
    <>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true" className={cx('rot-word inline-flex [clip-path:inset(-0.1em_-0.15em)]', className)} key={i}>
        {words[i].split('').map((ch, k) => (
          <span key={k} style={{ animationDelay: `${k * 0.022}s` }}>{ch === ' ' ? ' ' : ch}</span>
        ))}
      </span>
    </>
  );
};

/* ---------- Magnet: the element leans toward the cursor ---------- */
export const Magnet = ({ children, strength = 0.22, className = '' }: { children: ReactNode; strength?: number; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || reduced()) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * strength;
      const y = (e.clientY - (r.top + r.height / 2)) * strength;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const leave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
  }, [strength]);
  return <span ref={ref} className={cx('magnet inline-flex', className)}>{children}</span>;
};

/* ---------- Logo Loop style marquee: two copies scroll seamlessly, pause on hover ---------- */
export const Marquee = ({ items, label, seconds = 55, dark = false }: { items: ReactNode[]; label: string; seconds?: number; dark?: boolean }) => (
  <div className="marquee group relative overflow-hidden" role="region" aria-label={label}>
    <div className="marquee-track flex w-max gap-3" style={{ animationDuration: `${seconds}s` }}>
      {[0, 1].map(copy => (
        <ul key={copy} className="flex shrink-0 gap-3" aria-hidden={copy === 1 || undefined}>
          {items.map((it, k) => (
            <li key={k} className={cx('inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[13px]',
              dark ? 'bg-white/[0.04] text-neutral-300 ring-1 ring-white/[0.08]' : 'bg-white text-neutral-700 ring-1 ring-black/[0.07]')}>
              {it}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

/* ---------- Slide to Confirm: drag the handle to the end; Enter or Space also works ---------- */
export const SlideToConfirm = ({ disabled, confirmed, onConfirm, label = 'Slide to confirm & run' }: {
  disabled?: boolean; confirmed: boolean; onConfirm: () => void; label?: string;
}) => {
  const track = useRef<HTMLDivElement>(null);
  const start = useRef<number | null>(null);
  const [x, setXState] = useState(0);
  const xRef = useRef(0);
  const setX = (v: number) => { xRef.current = v; setXState(v); };
  const [drag, setDrag] = useState(false);
  const HANDLE = 40;
  const max = () => (track.current?.clientWidth ?? 200) - HANDLE - 8;
  useEffect(() => { if (!confirmed) { xRef.current = 0; setXState(0); } }, [confirmed]);
  const done = () => { setX(max()); onConfirm(); };
  const begin = (clientX: number) => { if (disabled) return; start.current = clientX - xRef.current; setDrag(true); };
  const move = (clientX: number) => { if (start.current === null) return; setX(Math.min(max(), Math.max(0, clientX - start.current))); };
  const end = () => { if (start.current === null) return; start.current = null; setDrag(false); if (xRef.current > max() * 0.85) done(); else setX(0); };
  return (
    <div
      ref={track}
      className={cx('slide-track relative h-12 select-none overflow-hidden rounded-xl ring-1 transition-colors',
        confirmed ? 'bg-emerald-600 ring-emerald-700/30' : 'bg-neutral-950 ring-black/10', disabled && 'opacity-40')}
    >
      <div className="absolute inset-y-0 left-0 rounded-xl bg-white/[0.08]" style={{ width: confirmed ? '100%' : x + HANDLE + 4 }} aria-hidden="true" />
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center pl-8 text-[13px] font-medium text-white transition-opacity"
        style={{ opacity: confirmed ? 1 : Math.max(0, 1 - x / (max() * 0.7)) }}
        aria-hidden="true"
      >
        {confirmed ? <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4" /> Confirmed. Running</span> : label}
      </span>
      {!confirmed && (
        <button
          type="button"
          disabled={disabled}
          aria-label={`${label}. Press Enter to confirm.`}
          onKeyDown={e => { if (!disabled && (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight')) { e.preventDefault(); done(); } }}
          onPointerDown={e => { if (e.pointerType !== 'mouse') return; begin(e.clientX); e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={e => { if (e.pointerType === 'mouse') move(e.clientX); }}
          onPointerUp={e => { if (e.pointerType === 'mouse') end(); }}
          onTouchStart={e => begin(e.touches[0].clientX)}
          onTouchMove={e => move(e.touches[0].clientX)}
          onTouchEnd={end}
          onTouchCancel={() => { start.current = null; setDrag(false); setX(0); }}
          className={cx('absolute top-1 left-1 inline-flex h-10 w-10 cursor-grab touch-none items-center justify-center rounded-lg bg-white text-neutral-950 shadow-sm active:cursor-grabbing disabled:cursor-not-allowed',
            !drag && 'transition-transform duration-300 ease-[cubic-bezier(.16,1,.3,1)]')}
          style={{ transform: `translateX(${x}px)` }}
        >
          <ChevronsRight className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

/* ---------- Scroll Index: a quiet dot rail on wide screens showing where you are ---------- */
export const ScrollIndex = ({ items }: { items: Array<{ id: string; label: string }> }) => {
  const [active, setActive] = useState(items[0]?.id);
  useEffect(() => {
    // Every section on the page maps to the nearest listed entry at or above it,
    // so sections without their own entry still highlight the right one.
    const ids = new Set(items.map(it => it.id));
    const owner = new Map<Element, string>();
    let last = items[0]?.id;
    document.querySelectorAll('section[id]').forEach(el => { if (ids.has(el.id)) last = el.id; if (last) owner.set(el, last); });
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { const id = owner.get(e.target); if (e.isIntersecting && id) setActive(id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    owner.forEach((_, el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);
  return (
    <nav aria-label="Page sections" className="scroll-index fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 min-[1400px]:block">
      <ul className="flex flex-col items-end gap-3">
        {items.map(it => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a href={`#${it.id}`} aria-current={on ? 'true' : undefined} className="group flex items-center gap-3 py-0.5">
                <span className={cx('text-[12px] font-medium whitespace-nowrap text-white transition-[opacity,transform] duration-300',
                  on ? 'opacity-90' : 'translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-70 group-focus-visible:opacity-70')}>{it.label}</span>
                <span className={cx('block h-[2px] rounded-full bg-white transition-all duration-300', on ? 'w-6 opacity-100' : 'w-3 opacity-40 group-hover:opacity-80')} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

/* ---------- Copy button with a save-status tick ---------- */
export const CopyButton = ({ value, label = 'Copy address', className = '' }: { value: string; label?: string; className?: string }) => {
  const [state, setState] = useState<'idle' | 'ok' | 'err'>('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const t = window.setTimeout(() => setState('idle'), 1800);
    return () => window.clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState('ok'); }
    catch { setState('err'); }
  };
  return (
    <button type="button" onClick={copy} className={cx('btn inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 text-[14px] font-medium', className)}>
      <span className="relative inline-flex h-4 w-4" aria-hidden="true">
        <Copy className={cx('absolute h-4 w-4 transition-all duration-300', state === 'ok' ? 'scale-50 opacity-0' : 'scale-100 opacity-100')} />
        <Check className={cx('absolute h-4 w-4 text-emerald-600 transition-all duration-300', state === 'ok' ? 'scale-100 opacity-100' : 'scale-50 opacity-0')} />
      </span>
      <span aria-live="polite">{state === 'ok' ? 'Copied' : state === 'err' ? 'Select and copy' : label}</span>
    </button>
  );
};

/* ---------- Particle logo: the Optimaa mark made of particles. It floats, the cursor pushes
   particles away (they drift back), the green dot orbits the ring, and a click bursts it. ---------- */
export const ParticleLogo = ({ size = 320, logo = 210, className = '' }: { size?: number; logo?: number; className?: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const burst = useRef<() => void>(() => {});
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = reduced();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr; canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Rasterise the mark off-screen, then turn its pixels into particles
    const off = document.createElement('canvas');
    off.width = off.height = logo;
    const o = off.getContext('2d')!;
    const k = logo / 32;
    o.fillStyle = '#fff';
    o.beginPath(); o.roundRect(0, 0, logo, logo, 8 * k); o.fill();
    o.globalCompositeOperation = 'destination-out';
    o.lineWidth = 2.6 * k;
    o.beginPath(); o.arc(16 * k, 16 * k, 7.5 * k, 0, Math.PI * 2); o.stroke();
    o.globalCompositeOperation = 'source-over';
    const data = o.getImageData(0, 0, logo, logo).data;
    const STEP = 4, pad = (size - logo) / 2;
    type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; s: number };
    const ps: P[] = [];
    for (let y = 0; y < logo; y += STEP) for (let x = 0; x < logo; x += STEP) {
      if (data[(y * logo + x) * 4 + 3] > 128) {
        const hx = pad + x, hy = pad + y;
        ps.push({ hx, hy, x: still ? hx : Math.random() * size, y: still ? hy : Math.random() * size, vx: 0, vy: 0, s: 1.7 + Math.random() * 0.9 });
      }
    }
    // The green dot: its own particles, orbiting the ring's centre
    const cx = pad + 16 * k, cy = pad + 16 * k, orbitR = Math.hypot(7.2 * k, 7 * k), dotR = 2.9 * k;
    const baseAng = Math.atan2(-7 * k, 7.2 * k);
    const dots: Array<P & { ox: number; oy: number }> = [];
    for (let y = -dotR; y <= dotR; y += 3) for (let x = -dotR; x <= dotR; x += 3) {
      if (x * x + y * y <= dotR * dotR) dots.push({ ox: x, oy: y, hx: 0, hy: 0, x: still ? cx : Math.random() * size, y: still ? cy : Math.random() * size, vx: 0, vy: 0, s: 2.2 });
    }

    let mx = -9999, my = -9999, raf = 0, visible = true, loose = 0;
    const t0 = performance.now() + (still ? 0 : 2300); // wait for the intro before assembling
    const onMove = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const onLeave = () => { mx = my = -9999; };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    burst.current = () => {
      if (still) return;
      loose = performance.now() + 900;
      for (const p of [...ps, ...dots]) {
        const a = Math.atan2(p.y - size / 2, p.x - size / 2) + (Math.random() - 0.5) * 0.8;
        const f = 26 + Math.random() * 30;
        p.vx += Math.cos(a) * f; p.vy += Math.sin(a) * f;
      }
    };

    const step = (now: number) => {
      raf = 0;
      if (!visible) return;
      const t = (now - t0) / 1000;
      const live = t > 0;
      const float = still ? 0 : Math.sin(now / 1400) * 9;
      const ang = baseAng + (still ? 0 : Math.max(0, t) * 0.55);
      ctx.clearRect(0, 0, size, size);
      const spring = now < loose ? 0.008 : 0.055, damp = now < loose ? 0.93 : 0.84;

      const move = (p: P, hx: number, hy: number) => {
        if (live) {
          const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy, R = 70;
          if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 4.2; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
          p.vx += (hx - p.x) * spring; p.vy += (hy - p.y) * spring;
        }
        p.vx *= damp; p.vy *= damp;
        p.x += p.vx; p.y += p.vy;
      };
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      for (const p of ps) {
        move(p, p.hx, p.hy + float);
        const off = Math.min(1, Math.hypot(p.x - p.hx, p.y - p.hy - float) / 60);
        ctx.globalAlpha = 1 - off * 0.55;
        ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#34d399';
      const dcx = cx + Math.cos(ang) * orbitR, dcy = cy + Math.sin(ang) * orbitR + float;
      for (const p of dots) { move(p, dcx + p.ox, dcy + p.oy); ctx.fillRect(p.x, p.y, p.s, p.s); }
      if (!still) raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(step); });
    io.observe(canvas);
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [size, logo]);
  return (
    <div className={className || 'relative'} style={{ width: size, height: size }}>
      <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      <button
        type="button"
        onClick={() => burst.current()}
        aria-label="Scatter the Optimaa logo"
        title="Click to scatter"
        className="absolute rounded-[28%] cursor-pointer"
        style={{ left: (size - logo) / 2, top: (size - logo) / 2, width: logo, height: logo }}
      />
    </div>
  );
};

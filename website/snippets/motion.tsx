import { useEffect, useRef, useState } from 'react';
import type React from 'react';

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Animated Optimaa mark: the tile lands, the ring draws itself, the dot orbits once
   (the "observer" idea) and settles in its corner with a single ping. Hover replays it. */
export const AnimatedMark = ({ size = 64 }: { size?: number }) => {
  const [run, setRun] = useState(0);
  return (
    <svg
      key={run}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`mark-anim shrink-0 cursor-pointer overflow-visible${run ? ' mark-replay' : ''}`}
      onMouseEnter={() => { if (!reduced()) setRun(r => r + 1); }}
    >
      <rect className="mk-bg" width="32" height="32" rx="8" fill="#fff" />
      <circle className="mk-ring" cx="16" cy="16" r="7.5" fill="none" stroke="#0a0a0a" strokeWidth="2.6" strokeLinecap="round" transform="rotate(-90 16 16)" />
      <g className="mk-orbit">
        <circle className="mk-ping" cx="23.2" cy="9" r="2.6" fill="#34d399" />
        <circle cx="23.2" cy="9" r="2.6" fill="#34d399" />
      </g>
    </svg>
  );
};

export const AnimatedWord = ({ text, className = '' }: { text: string; className?: string }) => (
  <span className={`word-anim inline-flex overflow-hidden ${className}`} aria-label={text} translate="no">
    {text.split('').map((ch, i) => (
      <span key={i} aria-hidden="true" style={{ animationDelay: `${2.45 + i * 0.05}s` }}>{ch}</span>
    ))}
  </span>
);

/* Counts a number up when it scrolls into view. Shows the final value without JS or with reduced motion. */
export const CountUp = ({ to, decimals = 0, prefix = '', suffix = '', duration = 1400 }: { to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    setVal(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(to * eased);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, duration]);
  return <span ref={ref} className="tabular-nums">{prefix}{val.toFixed(decimals)}{suffix}</span>;
};

/* Scroll reveals: [data-reveal] fades and rises once; children of [data-reveal-group] stagger;
   [data-draw] lines scale in from the left. */
export const useScrollReveal = () => {
  useEffect(() => {
    const root = document.documentElement;
    if (reduced()) return;
    root.classList.add('js-reveal');
    document.querySelectorAll<HTMLElement>('[data-reveal-group]').forEach(g => {
      Array.from(g.children).forEach((c, i) => {
        const el = c as HTMLElement;
        el.setAttribute('data-reveal', '');
        el.style.setProperty('--rd', `${Math.min(i, 6) * 90}ms`);
      });
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        if (el.hasAttribute('data-draw')) el.setAttribute('data-draw', 'in');
        if (el.hasAttribute('data-reveal')) {
          el.setAttribute('data-reveal', 'in');
          // hand control back to normal hover transitions once the entrance is done
          window.setTimeout(() => { el.removeAttribute('data-reveal'); el.style.removeProperty('--rd'); }, 1500);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('[data-reveal], [data-draw]').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
};

/* Cycles through a chart's states on its own so people can see it is interactive.
   Stops for good as soon as the visitor picks a state; can also be paused. */
export function useAutoCycle<T>(values: readonly T[], set: React.Dispatch<React.SetStateAction<T>>, ms = 2400) {
  const [auto, setAuto] = useState(() => !reduced());
  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => set(v => values[(values.indexOf(v) + 1) % values.length]), ms);
    return () => window.clearInterval(id);
  }, [auto, ms, set, values]);
  return { auto, stop: () => setAuto(false), toggle: () => setAuto(a => !a) };
}

/* Small pause/play control for auto-cycling charts */
export const AutoToggle = ({ auto, onToggle, hint = 'Tap a point to explore' }: { auto: boolean; onToggle: () => void; hint?: string }) => (
  <span className="inline-flex items-center gap-2 text-[12px] text-neutral-500">
    <span className="hidden sm:inline">{hint}</span>
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={!auto}
      aria-label={auto ? 'Pause the animation' : 'Play the animation'}
      className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md bg-white px-2 font-mono text-[11px] text-neutral-600 ring-1 ring-black/10 transition-colors hover:text-neutral-950"
    >
      {auto ? (
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1" width="2.5" height="8" rx="1" fill="currentColor" /><rect x="6" y="1" width="2.5" height="8" rx="1" fill="currentColor" /></svg>
      ) : (
        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 1.2v7.6L8.6 5z" fill="currentColor" /></svg>
      )}
      {auto ? 'Pause' : 'Play'}
    </button>
  </span>
);

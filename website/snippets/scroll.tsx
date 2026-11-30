/* Scroll layer: Lenis smooth scrolling driven by GSAP's ticker, ScrollTrigger kept in sync,
   and the page-wide scroll scenes (hero parallax, marquee that follows scroll speed).
   Everything is skipped under prefers-reduced-motion, where the page scrolls natively. */
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export const prefersReduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/* Pause smooth scrolling while an overlay (menu, deck) owns the screen */
export const lockScroll = (on: boolean) => {
  if (on) lenis?.stop(); else lenis?.start();
};

/* Scroll to an element or y position, through Lenis when it is running */
export const scrollToTarget = (target: string | number | HTMLElement, offset = 0) => {
  if (lenis) { lenis.scrollTo(target, { offset, duration: 1.2, force: true }); return; }
  if (typeof target === 'number') window.scrollTo({ top: target + offset, behavior: prefersReduced() ? 'auto' : 'smooth' });
  else {
    const el = typeof target === 'string' ? document.querySelector(target) : target;
    el?.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' });
  }
};

export const useSmoothScroll = () => {
  useEffect(() => {
    if (prefersReduced()) return;
    document.documentElement.style.scrollBehavior = 'auto';
    lenis = new Lenis({
      duration: 1.15,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      prevent: node => !!node.closest?.('[role="dialog"], #mobile-menu, [data-lenis-prevent]'),
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // In-page anchors go through Lenis so they glide instead of jumping
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.button !== 0) return;
      const id = a.getAttribute('href')!;
      const el = id === '#top' || id === '#' ? 0 : document.querySelector(id);
      if (el === null) return;
      e.preventDefault();
      // Lenis already applies the CSS scroll-padding-top, so no extra offset here
      // force: links in the phone menu are clicked while scrolling is paused for the menu
      lenis?.scrollTo(el as HTMLElement | number, { duration: 1.3, force: true });
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);

    // The routines marquee follows scroll speed and direction
    const rate = { v: 1 };
    const setRate = gsap.quickTo(rate, 'v', { duration: 0.6, ease: 'power3.out', onUpdate: () => {
      document.querySelectorAll('.marquee-track').forEach(el => el.getAnimations().forEach(a => { a.playbackRate = rate.v; }));
    } });
    lenis.on('scroll', ({ velocity, direction }: { velocity: number; direction: number }) => {
      const boost = 1 + Math.min(5, Math.abs(velocity) * 0.18);
      setRate((direction < 0 ? -1 : 1) * boost);
    });
    let settle = 0;
    const calm = () => { window.clearTimeout(settle); settle = window.setTimeout(() => setRate(1), 160); };
    lenis.on('scroll', calm);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
};

/* Hero: the copy recedes and the product window tilts up into place as you scroll */
export const useHeroScroll = () => {
  useEffect(() => {
    if (prefersReduced()) return;
    const ctx = gsap.context(() => {
      const hero = document.getElementById('top');
      if (!hero) return;
      gsap.to('[data-hero-copy]', {
        yPercent: -18, opacity: 0.25, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to('[data-hero-logo]', {
        y: -160, rotate: -8, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo('[data-hero-window]',
        { rotateX: 14, scale: 0.94, y: 30, transformPerspective: 1600, transformOrigin: '50% 100%' },
        { rotateX: 0, scale: 1, y: 0, ease: 'none',
          scrollTrigger: { trigger: '[data-hero-window]', start: 'top bottom', end: 'top 30%', scrub: true } });
    });
    return () => ctx.revert();
  }, []);
};

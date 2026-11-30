/* "From noise to a routine": a pinned Three.js interlude. Scrolling morphs one particle field
   through three states: a scattered cloud (a week of clicks), five identical rows (the repeat),
   and the Optimaa mark in 3D (the staged routine). Three.js is loaded only when the section
   comes near the viewport. */
import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, prefersReduced } from './scroll';
import { Wrap, cx } from './ui';

const STEPS = [
  { k: '01', title: 'A week of clicks looks like noise', body: 'Hundreds of small actions across a few tools. On its own, a day of work has no visible shape.' },
  { k: '02', title: 'Then the repeat shows up', body: 'The same setup, in the same order, run after run. Optimaa only acts on patterns like this.' },
  { k: '03', title: 'It becomes one step you confirm', body: 'The routine is staged for you, checked, and waits. Nothing runs until you say so.' },
];

export const PatternScene = () => {
  const section = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const progress = useRef(0); // 0..2 across the three states
  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);

  // Scroll: pin the section and map its progress to 0..2
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    if (prefersReduced()) { progress.current = 2; setStage(2); return; }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el, start: 'top top', end: '+=220%', pin: true, scrub: true, anticipatePin: 1,
        onUpdate: self => {
          // hold on each state so it can be read: hold, morph, hold, morph, hold
          const p = self.progress * 3;
          const m = p < 0.6 ? 0 : p < 1.2 ? (p - 0.6) / 0.6 : p < 1.8 ? 1 : p < 2.4 ? 1 + (p - 1.8) / 0.6 : 2;
          progress.current = m;
          setStage(p < 0.9 ? 0 : p < 2.1 ? 1 : 2);
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  // Three.js scene, loaded lazily
  useEffect(() => {
    const host = holder.current;
    if (!host) return;
    let disposed = false, raf = 0, cleanup = () => {};
    const start = async () => {
      const THREE = await import('three');
      if (disposed) return;
      const small = window.innerWidth < 768;
      const N = small ? 1500 : 2600;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.setAttribute('aria-hidden', 'true');
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.set(0, 0, small ? 11.5 : 9.5);

      // Three target layouts for the same N points
      const rnd = (a: number, b: number) => a + Math.random() * (b - a);
      const A = new Float32Array(N * 3), B = new Float32Array(N * 3), C = new Float32Array(N * 3);
      const colA = new Float32Array(N * 3), colC = new Float32Array(N * 3);
      const delay = new Float32Array(N), seed = new Float32Array(N);
      // segments of one "row": the same setup values in the same order
      const segs: Array<[number, number]> = [[-2.6, -1.9], [-1.65, -0.5], [-0.25, 0.7], [0.95, 1.6], [1.85, 2.6]];
      const segLen = segs.reduce((s, [a, b]) => s + (b - a), 0);
      const DOT = Math.floor(N * 0.1);
      for (let i = 0; i < N; i++) {
        // A: a loose, uneven cloud
        const u = Math.random(), v = Math.random(), r = Math.cbrt(Math.random());
        const th = 2 * Math.PI * u, ph = Math.acos(2 * v - 1);
        A.set([Math.sin(ph) * Math.cos(th) * 2.9 * r, Math.cos(ph) * 2.0 * r, Math.sin(ph) * Math.sin(th) * 2.2 * r], i * 3);
        const g = rnd(0.45, 0.75); colA.set([g, g, g], i * 3);
        // B: five identical rows
        const row = i % 5;
        let s = ((Math.floor(i / 5) * 0.618) % 1) * segLen, x = 0;
        for (const [a, b] of segs) { if (s <= b - a) { x = a + s; break; } s -= b - a; }
        B.set([x, (2 - row) * 0.62 + rnd(-0.05, 0.05), rnd(-0.12, 0.12)], i * 3);
        // C: the Optimaa mark. A tile with a ring cut out, and the green dot
        if (i < DOT) {
          const t = 2 * Math.PI * Math.random(), rr = Math.sqrt(Math.random()) * 0.27, zz = rnd(-0.27, 0.27) * Math.sqrt(1 - (rr / 0.27) ** 2);
          C.set([0.72 + Math.cos(t) * rr, 0.70 + Math.sin(t) * rr, zz + 0.25], i * 3);
          colC.set([0.30, 0.92, 0.66], i * 3);
        } else {
          let px = 0, py = 0;
          for (;;) {
            px = rnd(-1.6, 1.6); py = rnd(-1.6, 1.6);
            const cx = Math.max(Math.abs(px) - 0.8, 0), cy = Math.max(Math.abs(py) - 0.8, 0);
            if (Math.hypot(cx, cy) > 0.8) continue; // rounded corners
            const d = Math.hypot(px, py);
            if (d > 0.62 && d < 0.88) continue; // the ring
            break;
          }
          C.set([px, py, rnd(-0.16, 0.16)], i * 3);
          colC.set([0.96, 0.96, 0.95], i * 3);
        }
        delay[i] = Math.random() * 0.35;
        seed[i] = Math.random() * 100;
      }

      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(A);
      const col = new Float32Array(colA);
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      // soft round sprite, no additive blending (no glow)
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const x2 = c.getContext('2d')!;
      const grd = x2.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.55, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      x2.fillStyle = grd; x2.beginPath(); x2.arc(32, 32, 32, 0, Math.PI * 2); x2.fill();
      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.PointsMaterial({ size: small ? 0.06 : 0.05, sizeAttenuation: true, vertexColors: true, map: tex, transparent: true, depthWrite: false, alphaTest: 0.02, opacity: 0.95 });
      const points = new THREE.Points(geo, mat);
      const group = new THREE.Group();
      group.add(points);
      scene.add(group);

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize); ro.observe(host); resize();

      let mx = 0, my = 0;
      const onMove = (e: PointerEvent) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; };
      window.addEventListener('pointermove', onMove, { passive: true });

      const sm = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
      let visible = true, shown = 0;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(frame); });
      io.observe(host);
      const still = prefersReduced();
      const clock = new THREE.Clock();
      function frame() {
        raf = 0;
        if (!visible) return;
        const t = clock.getElapsedTime();
        shown += (progress.current - shown) * (still ? 1 : 0.08);
        const p = shown;
        for (let i = 0; i < N; i++) {
          const k = i * 3, d = delay[i];
          const ab = sm((p - d) / 0.65), bc = sm((p - 1 - d) / 0.65);
          const settle = Math.max(ab * (1 - bc) * 0.85, bc);
          const wob = (1 - settle) * 0.12;
          const sx = Math.sin(t * 0.6 + seed[i]) * wob, sy = Math.cos(t * 0.5 + seed[i] * 1.3) * wob;
          for (let j = 0; j < 3; j++) {
            const ab_ = A[k + j] + (B[k + j] - A[k + j]) * ab;
            pos[k + j] = ab_ + (C[k + j] - ab_) * bc + (j === 0 ? sx : j === 1 ? sy : 0);
            const cAB = colA[k + j] + (0.92 - colA[k + j]) * ab;
            col[k + j] = cAB + (colC[k + j] - cAB) * bc;
          }
        }
        geo.attributes.position.needsUpdate = true;
        geo.attributes.color.needsUpdate = true;
        // turned a little while it is noise or rows, facing you once it is the mark; the cursor tilts it
        const face = sm(p - 1);
        group.rotation.y += ((-0.4 + Math.sin(t * 0.25) * 0.15) * (1 - face) + mx * 0.5 - group.rotation.y) * 0.06;
        group.rotation.x += ((-0.15 + my * 0.3) * (1 - face * 0.6) - group.rotation.x) * 0.06;
        group.rotation.z = (1 - sm(p)) * Math.sin(t * 0.2) * 0.05;
        renderer.render(scene, camera);
        if (!still) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
        window.removeEventListener('pointermove', onMove);
        geo.dispose(); mat.dispose(); tex.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
    };
    // load when within one screen of the viewport
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); start(); } }, { rootMargin: '100% 0px' });
    near.observe(host);
    return () => { disposed = true; near.disconnect(); cleanup(); };
  }, []);

  return (
    <section ref={section} id="pattern" aria-labelledby="pattern-title" className="relative h-[100svh] min-h-[600px] overflow-hidden bg-neutral-950 text-white">
      <div ref={holder} className={cx('absolute inset-x-0 top-16 h-[52%] transition-opacity duration-700 lg:inset-y-0 lg:right-0 lg:left-[38%] lg:h-auto', ready ? 'opacity-100' : 'opacity-0')} />
      <Wrap className="pointer-events-none relative flex h-full flex-col justify-end pb-14 lg:justify-center lg:pb-0">
        <p className="text-sm font-medium text-neutral-500">From noise to a routine</p>
        <h2 id="pattern-title" className="sr-only">From noise to a routine</h2>
        <div className="relative mt-5 min-h-[190px] max-w-md sm:min-h-[170px]">
          {STEPS.map((s, i) => (
            <div key={s.k} aria-hidden={i !== stage} className={cx('absolute inset-x-0 top-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(.16,1,.3,1)]',
              i === stage ? 'translate-y-0 opacity-100' : i < stage ? '-translate-y-4 opacity-0' : 'translate-y-4 opacity-0')}>
              <p className="text-[34px] leading-[1.08] font-medium tracking-[-0.035em] sm:text-[44px]">{s.title}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-neutral-400 sm:text-[17px]">{s.body}</p>
            </div>
          ))}
        </div>
        <ol className="mt-8 flex gap-6 font-mono text-[12px]" aria-label="Progress">
          {STEPS.map((s, i) => (
            <li key={s.k} className={cx('flex items-center gap-2 transition-colors duration-300', i === stage ? 'text-white' : 'text-neutral-600')}>
              <span className={cx('h-[2px] rounded-full transition-all duration-500', i === stage ? 'w-8 bg-emerald-400' : i < stage ? 'w-4 bg-white/40' : 'w-4 bg-white/15')} />
              {s.k}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[12px] text-neutral-600 lg:hidden" aria-hidden="true">Keep scrolling</p>
      </Wrap>
    </section>
  );
};

// Original background track for the explainer, synthesised from scratch (no samples, no licensing).
// node music.mjs <seconds> <out.wav>
import fs from 'node:fs';
const [secArg = '64', out = 'music.wav'] = process.argv.slice(2);
const SR = 44100, DUR = +secArg, N = Math.ceil(SR * DUR);
const L = new Float32Array(N), R = new Float32Array(N);
const hz = m => 440 * Math.pow(2, (m - 69) / 12);

// Fmaj7 - Am7 - Dm7 - Cmaj7, three seconds each (80 bpm, one bar per chord)
const CHORDS = [[53, 57, 60, 64], [57, 60, 64, 67], [50, 53, 57, 60], [48, 52, 55, 59]];
const BAR = 3.0;
const env = (t, a, r, len) => (t < 0 || t > len + r) ? 0 : t < a ? t / a : t < len ? 1 : 1 - (t - len) / r;

for (let i = 0; i < N; i++) {
  const t = i / SR;
  const bar = Math.floor(t / BAR), chord = CHORDS[bar % 4], tb = t - bar * BAR;
  let l = 0, r = 0;
  // pad: current chord plus the tail of the previous one, slightly detuned pairs
  for (const [c, tt] of [[chord, tb], [CHORDS[(bar + 3) % 4], tb + BAR]]) {
    const e = env(tt, 1.4, 1.6, BAR);
    if (!e) continue;
    c.forEach((m, k) => {
      const f = hz(m + 12);
      const v = (Math.sin(2 * Math.PI * (f - .25) * t) + Math.sin(2 * Math.PI * (f + .25) * t) + .25 * Math.sin(2 * Math.PI * 2 * f * t)) * .016 * e;
      l += v * (k % 2 ? .8 : 1.1); r += v * (k % 2 ? 1.1 : .8);
    });
    // bass: chord root an octave down
    const fb = hz(c[0] - 12), vb = Math.sin(2 * Math.PI * fb * t) * .07 * e * (tt === tb ? 1 : 0);
    l += vb; r += vb;
  }
  // plucked arpeggio: eighth notes over the chord tones, two octaves up, alternating sides
  const step = 60 / 80 / 2, n = Math.floor(t / step), tn = t - n * step;
  const order = [0, 2, 1, 3, 2, 1, 3, 2];
  const m = chord[order[n % 8]] + 24, fp = hz(m);
  const pl = Math.exp(-tn * 7) * Math.min(1, tn * 400);
  const vp = (Math.sin(2 * Math.PI * fp * t) + .3 * Math.sin(2 * Math.PI * 2 * fp * t) * Math.exp(-tn * 14)) * .03 * pl * (t > 2 ? 1 : t / 2);
  l += vp * (n % 2 ? .6 : 1); r += vp * (n % 2 ? 1 : .6);
  L[i] = l; R[i] = r;
}
// echo for space (ping-pong)
const d1 = Math.floor(SR * .375), d2 = Math.floor(SR * .5);
for (let i = 0; i < N; i++) {
  if (i >= d1) L[i] += R[i - d1] * .28;
  if (i >= d2) R[i] += L[i - d2] * .28;
}
// gentle low-pass, fades, normalise
let pl = 0, pr = 0, peak = 0;
for (let i = 0; i < N; i++) {
  const t = i / SR, fade = Math.min(1, t / 2.5, (DUR - t) / 3.5);
  pl += (L[i] - pl) * .35; pr += (R[i] - pr) * .35;
  L[i] = pl * Math.max(0, fade); R[i] = pr * Math.max(0, fade);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const g = .6 / peak;
const buf = Buffer.alloc(44 + N * 4);
buf.write('RIFF', 0); buf.writeUInt32LE(36 + N * 4, 4); buf.write('WAVE', 8); buf.write('fmt ', 12);
buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(2, 22); buf.writeUInt32LE(SR, 24);
buf.writeUInt32LE(SR * 4, 28); buf.writeUInt16LE(4, 32); buf.writeUInt16LE(16, 34); buf.write('data', 36); buf.writeUInt32LE(N * 4, 40);
for (let i = 0; i < N; i++) {
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * g)) * 32767), 44 + i * 4);
  buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * g)) * 32767), 46 + i * 4);
}
fs.writeFileSync(out, buf);
console.log('wrote', out, DUR + 's');

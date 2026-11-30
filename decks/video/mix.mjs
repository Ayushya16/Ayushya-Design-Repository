// Encode frames + voiceover + ducked music into the final MP4.
// node mix.mjs <framesDir>   (framesDir holds f00000.jpg... and schedule.json written by the renderer)
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const frames = process.argv[2];
const here = path.dirname(fileURLToPath(import.meta.url));
const sched = JSON.parse(fs.readFileSync(path.join(frames, 'schedule.json'), 'utf8'));
execFileSync('node', [path.join(here, 'music.mjs'), String(sched.duration), path.join(here, 'music.wav')], { stdio: 'inherit' });

const args = ['-y', '-loglevel', 'error', '-framerate', '30', '-i', path.join(frames, 'f%05d.jpg'), '-i', path.join(here, 'music.wav')];
sched.vo.forEach((_, i) => args.push('-i', path.join(here, "vo", `k${i + 1}.wav`)));
const parts = sched.vo.map((v, i) => {
  const ms = Math.round(v.start * 1000);
  return `[${i + 2}:a]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms}|${ms}[v${i}]`;
});
const voices = sched.vo.map((_, i) => `[v${i}]`).join('');
const filter = [
  ...parts,
  `${voices}amix=inputs=${sched.vo.length}:normalize=0,highpass=f=80,volume=1.7,asplit[vkey][vout]`,
  `[1:a][vkey]sidechaincompress=threshold=0.02:ratio=8:attack=30:release=500[duck]`,
  `[duck]volume=0.5[mus]`,
  `[vout][mus]amix=inputs=2:normalize=0,alimiter=limit=0.95,apad[aout]`,
].join(';');
args.push('-filter_complex', filter, '-map', '0:v', '-map', '[aout]', '-t', String(sched.duration),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart',
  path.join(here, 'optimaa-explainer.mp4'));
execFileSync('ffmpeg', args, { stdio: 'inherit' });
console.log('done');

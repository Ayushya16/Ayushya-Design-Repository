# One-Slider Build Recipes (Figma `use_figma`)
> Copy-paste helpers used to build all eight pages in [one-slider-styles.md](one-slider-styles.md). Paste the helper block at the top of each `use_figma` script (no state survives between calls). Load every font you use first.

---

## 1. Helper Block

```javascript
const WARN = [];
const C = h => ({ r: parseInt(h.slice(1,3),16)/255, g: parseInt(h.slice(3,5),16)/255, b: parseInt(h.slice(5,7),16)/255 });
const P = (h, o) => [{ type: 'SOLID', color: C(h), opacity: o == null ? 1 : o }];

// Text. o: f font, st style, s size, c colour, op opacity, lh line height, ls letter spacing,
// ps paragraph spacing, x, y, w (wrap width -> auto height), b (bold style for "Label:" lead-ins),
// hl [[word, colour, style]] to emphasise one word.
function T(par, str, o) {
  const t = figma.createText();
  t.fontName = { family: o.f, style: o.st || 'Regular' };
  t.characters = str; t.fontSize = o.s || 14; t.fills = P(o.c || '#000000', o.op);
  if (o.lh) t.lineHeight = { unit: 'PIXELS', value: o.lh };
  if (o.ls != null) t.letterSpacing = { unit: 'PIXELS', value: o.ls };
  if (o.ps) t.paragraphSpacing = o.ps;
  par.appendChild(t); t.x = o.x || 0; t.y = o.y || 0;
  if (o.w) { t.textAutoResize = 'HEIGHT'; t.resize(o.w, Math.max(1, t.height)); } else t.textAutoResize = 'WIDTH_AND_HEIGHT';
  if (o.b) { let i = 0; for (const line of str.split('\n')) { const k = line.indexOf(':'); if (k > 0 && k < 34) t.setRangeFontName(i, i + k + 1, { family: o.f, style: o.b }); i += line.length + 1; } }
  if (o.hl) for (const [w, col, sty] of o.hl) { const k = str.indexOf(w); if (k >= 0) { t.setRangeFills(k, k + w.length, P(col)); if (sty) t.setRangeFontName(k, k + w.length, { family: o.f, style: sty }); } }
  return t;
}
// Rectangle. dash [2,4] = the house dotted box.
function R(par, o) {
  const r = figma.createRectangle(); par.appendChild(r);
  r.x = o.x; r.y = o.y; r.resize(Math.max(o.w, .01), Math.max(o.h, .01));
  r.fills = o.fill ? P(o.fill, o.fo) : [];
  if (o.stroke) { r.strokes = P(o.stroke, o.so); r.strokeWeight = o.sw || 1; r.strokeAlign = 'INSIDE'; if (o.dash) r.dashPattern = o.dash; }
  if (o.r) r.cornerRadius = o.r; return r;
}
function G(par, name, x, y, w, h) { const f = figma.createFrame(); par.appendChild(f); f.name = name; f.x = x; f.y = y; f.resize(w, h); f.fills = []; f.clipsContent = false; return f; }

// Titled panel with body text and a built-in overflow check (pushes to WARN).
function panel(o) {
  const g = G(FR, o.title.replace(/:.*/, ''), o.x, o.y, o.w, o.h);
  R(g, { x: 0, y: 0, w: o.w, h: o.h, fill: o.fill, stroke: o.stroke, so: o.so, sw: o.sw, dash: o.dash, r: o.r });
  const pl = o.pl || 22; let y = o.pt || 20;
  const t = T(g, o.title, Object.assign({ x: pl, y, w: o.w - 2 * pl }, o.tf)); y += t.height + (o.gap || 10);
  if (o.body) { const b = T(g, o.body, Object.assign({ x: pl, y, w: o.w - 2 * pl }, o.bf)); y += b.height; }
  if (y > o.h - (o.reserve || 14)) WARN.push(o.title + ' +' + Math.round(y - o.h + (o.reserve || 14)));
  return { g, y };
}
// Horizontal comparison bars with direct value labels.
function bars(par, x, y, w, rows, o) {
  const max = Math.max(...rows.map(r => r.v)); let cy = y;
  for (const r of rows) {
    T(par, r.l, { f: o.lf, st: o.lst || 'Regular', s: o.lsz || 11, c: o.tc, x, y: cy + (o.bh - 15) / 2, w: o.lw - 8 });
    const bw = Math.max(4, (w - o.lw - o.vw) * r.v / max);
    R(par, { x: x + o.lw, y: cy, w: bw, h: o.bh, fill: r.c, stroke: o.bs, sw: o.bsw || 1.5, r: o.br || 0 });
    T(par, r.lab, { f: o.vf, st: o.vst, s: o.vs || 15, c: o.vc || o.tc, x: x + o.lw + bw + 8, y: cy + o.bh / 2 - (o.vs || 15) * .66 });
    cy += o.bh + o.gap;
  }
  return cy;
}
```

**Always `return { frame: FR.id, WARN }`.** A non-empty `WARN` means a panel's content runs past its bottom padding; fix it before screenshotting.

## 2. Page Frame and Adaptive Layout

```javascript
const page = await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page);
for (const n of page.children.slice()) n.remove();            // makes the script safe to re-run
const FR = figma.createFrame(); page.appendChild(FR);
FR.resize(1440, 810); FR.fills = P(BG); FR.clipsContent = true;
// header ...
const top = Math.round(sub.y + sub.height + 22), H = 744 - top; // body area ends at 744; footer 758-800
```
Size every column from `H` instead of hard-coding heights, so a longer subtitle reflows rather than overflows.

## 3. Style Signatures

### Bento rows (05)
```javascript
const X = [48, 388, 728, 1068], W = 324;                       // 4 x 324, 16px gutters
const h1 = Math.floor((744 - top - 16) / 2), r2 = top + h1 + 16, h2 = 744 - r2;
```

### Barcode (06)
```javascript
const pat = [2,1,3,1,1,2,4,1,2,1,1,3,2,1,4,1,2,2,1,3,1,1,2,1,3,2,1,1,4,2,1,3];
let cx = 0; pat.forEach((w, i) => { R(bc, { x: cx, y: 0, w, h: 22, fill: '#FFFFFF' }); cx += w + (i % 3 ? 2 : 1); });
```

### Nutrition-label rows (06)
```javascript
const rule = t => { R(fg, { x: L, y, w: Wd, h: t, fill: INK }); y += t + 9; };   // 10px top rule, 5px section rules
const row = (label, value, sub, last) => { /* label left (Narrow Bold 15), value right (Archivo Black 17), sub 12.5 grey, 1px rule */ };
```

### Blueprint grid (07)
```javascript
for (let x = 0; x <= 1440; x += 24) R(grid, { x, y: 0, w: 1, h: 810, fill: '#FFFFFF', fo: x % 120 === 0 ? .09 : .035 });
for (let y = 0; y <= 810; y += 24) R(grid, { x: 0, y, w: 1440, h: 1, fill: '#FFFFFF', fo: y % 120 === 0 ? .09 : .035 });
```
Building: three stacked outline rectangles (floor height 50), a pitched roof as an SVG `<polyline>`, a hatched ground line as an SVG of short diagonals, and dimension lines (1px vertical + 11px end ticks + mono label). Keep floor labels short enough to clear the window rectangles.

### Contour lines (08)
```javascript
function ring(cx, cy, r, k) {
  let d = ''; const n = 90;
  for (let i = 0; i <= n; i++) {
    const a = i / n * Math.PI * 2;
    const rr = r * (1 + .10 * Math.sin(3 * a + k * .5) + .06 * Math.cos(5 * a - k * .3) + .03 * Math.sin(7 * a + k));
    d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a) * .8).toFixed(1);
  }
  return '<path d="' + d + 'Z" fill="none" stroke="#B3A57F" stroke-width="1"/>';
}
let paths = ''; for (let k = 0; k < 12; k++) paths += ring(1270, 110, 26 + k * 34, k);
const svg = figma.createNodeFromSvg('<svg width="1440" height="810" viewBox="0 0 1440 810" xmlns="http://www.w3.org/2000/svg">' + paths + '</svg>');
FR.appendChild(svg); svg.opacity = .75;
```

### Peak chart (08)
```javascript
const peak = (x, w, h, colour) => { const p = figma.createPolygon(); p.pointCount = 3; g.appendChild(p); p.resize(w, h); p.x = x; p.y = baseY - h; p.fills = P(colour, .92); };
// draw the taller peak first, then the smaller one overlapping in front; height = maxH * value / maxValue
```

## 4. Logo Pipeline (Shell + Figma)

```bash
curl -sL -A "Mozilla/5.0 ... Chrome/131" https://company.com/ -o site.html
grep -oiE '(src|href)="[^"]*(logo|brand)[^"]*\.svg[^"]*"' site.html     # hosted SVG
node -e "/* else: pull the first big <svg>...</svg> out of the header */"
# clean: remove class / vector-effect / preserveAspectRatio, set width+height, inline <style> fills,
# map currentColor/black to the slide ink, keep brand accents; preview in headless Chrome
```
Then `upload_assets` (count 1, `currentPageId` = the slide's page) → POST the SVG as multipart `file` → in `use_figma`, `fr.appendChild(logo)`, scale by height, `logo.x = 1392 - logo.width`.

## 5. Export for the Web

`download_assets` with `defaultFormat: 'pdf'` → `pdftoppm -png -r 120 -singlefile` (1440pt → 2400px) → `sharp` to `{key}-full.webp` (2400 × 1350, q82) and `{key}.webp` (960 × 540, q80).

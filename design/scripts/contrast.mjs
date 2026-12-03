#!/usr/bin/env node
/**
 * Contrast checker: WCAG 2.x ratio and APCA Lc (APCA-W3 0.0.98G-4g constants).
 *
 * Usage:
 *   node contrast.mjs <fg> <bg> [<fg> <bg> ...]
 *   node contrast.mjs <fg:bg> [<fg:bg> ...]
 *   node contrast.mjs --json '#777' '#fff'
 *
 * Colors: #rgb, #rgba, #rrggbb, #rrggbbaa, rgb()/rgba(). A translucent foreground is
 * composited over its background before measuring. A translucent background is composited
 * over white unless --over <color> is given.
 *
 * WCAG 2 thresholds: 4.5:1 normal text, 3:1 large text (>=24px, or >=18.66px bold) and UI
 * components/graphical objects. APCA guidance (simplified "Bronze" levels, absolute Lc):
 * 75 body text, 60 large or medium-weight text, 45 headlines and large bold, 30 non-text
 * and placeholder, 15 minimum for anything perceivable.
 */

const args = process.argv.slice(2);
const json = args.includes('--json');
let over = [255, 255, 255];
const rest = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--json') continue;
  if (args[i] === '--over') { over = parseColor(args[++i]).slice(0, 3); continue; }
  if (args[i] === '-h' || args[i] === '--help') { usage(0); }
  rest.push(args[i]);
}

function usage(code) {
  console.log('Usage: node contrast.mjs <fg> <bg> [...]  |  node contrast.mjs <fg:bg> [...]  [--json] [--over <color>]');
  process.exit(code);
}

function parseColor(input) {
  if (!input) throw new Error('missing color');
  const s = String(input).trim().toLowerCase();
  let m = s.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (m) {
    let h = m[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join('');
    const n = (i) => parseInt(h.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?\s*\)$/);
  if (m) {
    let a = 1;
    if (m[4] !== undefined) a = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return [+m[1], +m[2], +m[3], a];
  }
  throw new Error(`unrecognized color "${input}" (use #rrggbb or rgb())`);
}

const composite = ([r, g, b, a], [br, bg, bb]) => [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a)];

function wcagLuminance([r, g, b]) {
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function wcagRatio(fg, bg) {
  const [a, b] = [wcagLuminance(fg), wcagLuminance(bg)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function apcaY([r, g, b]) {
  const c = (v) => (v / 255) ** 2.4;
  let y = 0.2126729 * c(r) + 0.7151522 * c(g) + 0.072175 * c(b);
  if (y < 0.022) y += (0.022 - y) ** 1.414;
  return y;
}

function apcaLc(fg, bg) {
  const yt = apcaY(fg);
  const yb = apcaY(bg);
  if (Math.abs(yb - yt) < 0.0005) return 0;
  let out;
  if (yb > yt) {
    const sapc = (yb ** 0.56 - yt ** 0.57) * 1.14;
    out = sapc < 0.1 ? 0 : sapc - 0.027;
  } else {
    const sapc = (yb ** 0.65 - yt ** 0.62) * 1.14;
    out = sapc > -0.1 ? 0 : sapc + 0.027;
  }
  return out * 100;
}

const hex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

function measure(fgIn, bgIn) {
  const bgRaw = parseColor(bgIn);
  const bg = bgRaw[3] < 1 ? composite(bgRaw, over) : bgRaw.slice(0, 3);
  const fgRaw = parseColor(fgIn);
  const fg = fgRaw[3] < 1 ? composite(fgRaw, bg) : fgRaw.slice(0, 3);
  const ratio = wcagRatio(fg, bg);
  const lc = apcaLc(fg, bg);
  const abs = Math.abs(lc);
  return {
    fg: fgIn, bg: bgIn, fgEffective: hex(fg), bgEffective: hex(bg),
    wcag: {
      ratio: Math.round(ratio * 100) / 100,
      normalText: ratio >= 4.5, largeText: ratio >= 3, uiComponent: ratio >= 3,
      aaaNormalText: ratio >= 7,
    },
    apca: {
      lc: Math.round(lc * 10) / 10,
      bodyText: abs >= 75, largeText: abs >= 60, headline: abs >= 45, nonText: abs >= 30,
    },
  };
}

const pairs = [];
for (let i = 0; i < rest.length; i++) {
  if (rest[i].includes(':') && !rest[i].startsWith('rgb')) {
    const [f, b] = rest[i].split(':');
    pairs.push([f, b]);
  } else {
    if (i + 1 >= rest.length) { console.error(`No background for "${rest[i]}"`); usage(2); }
    pairs.push([rest[i], rest[++i]]);
  }
}
if (!pairs.length) usage(2);

let results;
try {
  results = pairs.map(([f, b]) => measure(f, b));
} catch (e) {
  console.error(e.message);
  process.exit(2);
}

if (json) {
  console.log(JSON.stringify(results, null, 2));
} else {
  const mark = (ok) => (ok ? 'pass' : 'FAIL');
  for (const r of results) {
    const eff = r.fgEffective !== r.fg || r.bgEffective !== r.bg ? `  (measured ${r.fgEffective} on ${r.bgEffective})` : '';
    console.log(`${r.fg} on ${r.bg}${eff}`);
    console.log(`  WCAG 2  ${r.wcag.ratio.toFixed(2)}:1   normal text ${mark(r.wcag.normalText)} (4.5)   large text ${mark(r.wcag.largeText)} (3)   UI/graphics ${mark(r.wcag.uiComponent)} (3)   AAA ${mark(r.wcag.aaaNormalText)} (7)`);
    console.log(`  APCA    Lc ${r.apca.lc.toFixed(1).padStart(5)}   body ${mark(r.apca.bodyText)} (75)   large ${mark(r.apca.largeText)} (60)   headline ${mark(r.apca.headline)} (45)   non-text ${mark(r.apca.nonText)} (30)`);
    if (r.wcag.normalText && !r.apca.largeText) console.log('  note    passes WCAG but APCA Lc < 60: weak for body text, check weight and size');
  }
}

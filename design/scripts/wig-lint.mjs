#!/usr/bin/env node
/**
 * wig-lint: heuristic scan of UI code for mechanical Vercel Web Interface Guidelines
 * violations. A grep with opinions: hits are leads to confirm, not verdicts, and anything
 * needing judgment (copy, hierarchy, contrast in context) is out of scope.
 *
 * Usage: node wig-lint.mjs <file|dir> [...] [--json]
 * Scans .tsx .jsx .ts .js .mjs .html .css .scss .vue .svelte .astro, skipping
 * node_modules, dist, build, .next, .git, coverage, and minified files.
 */

import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const EXT = new Set(['.tsx', '.jsx', '.ts', '.js', '.mjs', '.html', '.htm', '.css', '.scss', '.vue', '.svelte', '.astro']);
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.next', '.git', 'coverage', 'out', '.turbo', '.vercel']);

const args = process.argv.slice(2);
const json = args.includes('--json');
const targets = args.filter((a) => a !== '--json');
if (!targets.length) {
  console.log('Usage: node wig-lint.mjs <file|dir> [...] [--json]');
  process.exit(2);
}

function walk(p, out) {
  let st;
  try { st = statSync(p); } catch { console.error(`skip: ${p} not found`); return; }
  if (st.isDirectory()) {
    if (SKIP_DIRS.has(path.basename(p))) return;
    for (const e of readdirSync(p)) walk(path.join(p, e), out);
  } else if (EXT.has(path.extname(p)) && !/\.min\.(js|css)$/.test(p)) {
    out.push(p);
  }
}

const files = [];
for (const t of targets) walk(t, files);

const findings = [];
const add = (file, src, index, rule, severity, message, cite) => {
  const line = src.slice(0, index).split('\n').length;
  findings.push({ file, line, rule, severity, message, cite });
};

/** Find the end of a JSX/HTML opening tag starting at `start` ('<'), honoring {} and quotes. */
function tagEnd(src, start) {
  let depth = 0;
  let quote = null;
  for (let i = start + 1; i < src.length; i++) {
    const c = src[i];
    if (quote) { if (c === quote && src[i - 1] !== '\\') quote = null; continue; }
    if (c === '"' || c === "'" || c === '`') { quote = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === '>' && depth <= 0) return i;
  }
  return -1;
}

function* tags(src, names) {
  const re = new RegExp(`<(${names})(?=[\\s/>])`, 'g');
  let m;
  while ((m = re.exec(src))) {
    const end = tagEnd(src, m.index);
    if (end < 0) continue;
    yield { name: m[1], index: m.index, end, attrs: src.slice(m.index + m[1].length + 1, end) };
  }
}

const hasAttr = (attrs, name) => new RegExp(`(^|\\s)${name}(\\s*=|\\s|/|$)`, 'i').test(attrs);

let usesMotion = false;
let handlesReducedMotion = false;

for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const ext = path.extname(file);
  const isMarkup = ext !== '.css' && ext !== '.scss';
  const lines = src.split('\n');

  if (/@keyframes|animation\s*:|\banimate-[a-z]|\bmotion\.|framer-motion|\bgsap\b|animejs|useFrame\(|\.animate\(/.test(src)) usesMotion = true;
  if (/prefers-reduced-motion|useReducedMotion|motion-reduce:|motion-safe:|reducedMotion/.test(src)) handlesReducedMotion = true;

  for (const [i, text] of lines.entries()) {
    const lineNo = i + 1;
    const push = (rule, severity, message, cite) => findings.push({ file, line: lineNo, rule, severity, message, cite });

    if (/transition\s*:\s*all\b|transition-property\s*:\s*all\b|(^|[\s"'`:])transition-all\b/.test(text))
      push('transition-all', 'error', 'Transition lists properties explicitly; never `transition: all` / `transition-all`', 'WIG › Animation');

    if (/outline\s*:\s*(none|0)\b|(^|[\s"'`:])outline-none\b/.test(text) && !/focus-visible|focus:ring|focus-visible:ring|ring-/.test(text))
      push('outline-none', 'error', 'Outline removed without a visible :focus-visible replacement on the same rule/element', 'WIG › Interactions › Keyboard');

    if (/user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0)?\b/.test(text))
      push('zoom-disabled', 'error', 'Never disable browser zoom', 'WIG › Interactions › Targets & Input');

    if (isMarkup && /[\p{L}\p{N}]\.\.\.(?=\s*["'`<]|\s*$|\s*\{)/u.test(text) && !/^\s*(\/\/|\*|\/\*)/.test(text))
      push('ellipsis', 'warn', 'Use the ellipsis character `…`, not three dots', 'WIG › Content & Accessibility');

    if (/transition(-property)?\s*:[^;]*\b(top|left|right|bottom|width|height|margin|padding)\b/.test(text) ||
        /transition-\[(width|height|top|left|right|bottom|margin|padding)/.test(text) ||
        /(animate|initial|exit|whileHover|whileInView)\s*=\s*\{\{[^}]*\b(width|height|top|left|right|bottom)\s*:/.test(text))
      push('layout-animation', 'error', 'Animate only compositor-friendly properties (transform, opacity), not layout properties', 'WIG › Animation');

    if (/tabIndex\s*=\s*\{?\s*["']?[1-9]|tabindex\s*=\s*["']?[1-9]/.test(text))
      push('positive-tabindex', 'warn', 'Positive tabIndex breaks natural focus order', 'WIG › Interactions › Keyboard');

    if (/disabled\s*=\s*\{\s*!\s*(isValid|valid|formState\.isValid|canSubmit|isDirty|formValid|isFormValid)\b/.test(text))
      push('pre-disabled-submit', 'warn', 'Keep submit enabled until the request starts; validate on submit and show inline errors', 'WIG › Interactions › Forms');

    if (/\bautoFocus\b|\bautofocus\b/.test(text))
      push('autofocus', 'info', 'Autofocus only for a single primary input on desktop; rarely on mobile', 'WIG › Interactions › Autofocus');

  }

  if (/onPaste|['"]paste['"]/.test(src)) {
    const re = /onPaste|['"]paste['"]/g;
    let m;
    while ((m = re.exec(src))) {
      const window = src.slice(m.index, m.index + 300);
      if (/preventDefault\(\)|return\s+false/.test(window))
        add(file, src, m.index, 'paste-blocked', 'error', 'Never block paste in inputs or textareas', 'WIG › Interactions › Forms');
    }
  }

  if (!isMarkup) continue;

  for (const t of tags(src, 'div|span|li|td|tr|p|section|article|img|svg|label')) {
    if (/\sonClick\s*=/.test(' ' + t.attrs) && !/role\s*=\s*["'](button|link|checkbox|tab|menuitem|switch|option)["']/.test(t.attrs))
      add(file, src, t.index, 'clickable-non-interactive', 'error', `<${t.name} onClick> is not keyboard-accessible; use <button> for actions or <a>/<Link> for navigation`, 'WIG › Interactions › State & Navigation');
  }

  for (const t of tags(src, 'a')) {
    if (!hasAttr(t.attrs, 'href') && /\sonClick\s*=/.test(' ' + t.attrs))
      add(file, src, t.index, 'anchor-no-href', 'error', '<a> with onClick but no href; use <button> for actions or give it a real href', 'WIG › Interactions › State & Navigation');
  }

  for (const t of tags(src, 'img')) {
    if (!(hasAttr(t.attrs, 'width') && hasAttr(t.attrs, 'height')))
      add(file, src, t.index, 'img-dimensions', 'warn', '<img> without explicit width and height causes layout shift (or reserve space with aspect-ratio)', 'WIG › Performance');
    if (!hasAttr(t.attrs, 'alt'))
      add(file, src, t.index, 'img-alt', 'error', '<img> without alt; use alt="" for decorative images', 'WIG › Content & Accessibility');
  }

  {
    const re = /<button\b/g;
    let m;
    while ((m = re.exec(src))) {
      const end = tagEnd(src, m.index);
      if (end < 0) continue;
      const attrs = src.slice(m.index + 7, end);
      const close = src.indexOf('</button>', end);
      if (close < 0) continue;
      const inner = src.slice(end + 1, close);
      if (/aria-label|aria-labelledby|title\s*=/.test(attrs)) continue;
      const stripped = inner.replace(/<[^>]*>/g, '').replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, '').trim();
      if (!stripped && /</.test(inner) && !/sr-only|visually-hidden|VisuallyHidden/.test(inner))
        add(file, src, m.index, 'icon-button-label', 'error', 'Icon-only <button> needs a descriptive aria-label', 'WIG › Content & Accessibility');
      const formOpen = src.lastIndexOf('<form', m.index);
      const insideForm = formOpen >= 0 && src.lastIndexOf('</form>', m.index) < formOpen;
      if (!/\btype\s*=/.test(attrs) && insideForm)
        add(file, src, m.index, 'button-type', 'info', '<button> inside a <form> has no explicit type; it defaults to submit', 'WIG › Interactions › Forms');
    }
  }

  for (const t of tags(src, 'input|textarea|select')) {
    const cls = (t.attrs.match(/class(Name)?\s*=\s*(\{`[^`]*`\}|"[^"]*"|'[^']*'|\{[^}]*\})/) || [])[2] || '';
    if (/(^|[\s"'`])text-(xs|sm)\b/.test(cls) && !/(^|[\s"'`])text-(base|lg|\[16px\])\b/.test(cls))
      add(file, src, t.index, 'input-font-size', 'warn', 'Input text below 16px makes iOS zoom on focus; use text-base on mobile (e.g. text-base md:text-sm)', 'WIG › Interactions › Targets & Input');
    const type = (t.attrs.match(/type\s*=\s*["']([a-z-]+)["']/) || [])[1];
    const name = (t.attrs.match(/name\s*=\s*["']([^"']+)["']/) || [])[1] || '';
    const wantsAutocomplete = ['email', 'tel', 'password'].includes(type) || /email|phone|tel|first.?name|last.?name|full.?name|address|city|zip|postal|cap|nome|cognome|telefono|indirizzo/i.test(name);
    if (t.name === 'input' && wantsAutocomplete && !/autoComplete|autocomplete/.test(t.attrs))
      add(file, src, t.index, 'autocomplete', 'warn', `Input${type ? ` type="${type}"` : ''}${name ? ` name="${name}"` : ''} has no autocomplete attribute`, 'WIG › Interactions › Forms');
  }

  if (/\.html?$/.test(file) && /<html\b/.test(src) && !/<html\b[^>]*\blang\s*=/.test(src))
    add(file, src, src.indexOf('<html'), 'html-lang', 'error', '<html> has no lang attribute', 'WIG › Content & Accessibility');
}

if (usesMotion && !handlesReducedMotion)
  findings.push({ file: '(scanned files)', line: 0, rule: 'reduced-motion', severity: 'error', message: 'Animation found but no prefers-reduced-motion handling in the scanned files (check global CSS too)', cite: 'WIG › Animation' });

const order = { error: 0, warn: 1, info: 2 };
findings.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line || order[a.severity] - order[b.severity]);

if (json) {
  console.log(JSON.stringify({ files: files.length, findings }, null, 2));
} else {
  for (const f of findings) console.log(`${f.file}:${f.line}  ${f.severity.padEnd(5)}  ${f.rule.padEnd(26)} ${f.message}  (${f.cite})`);
  const count = (s) => findings.filter((f) => f.severity === s).length;
  console.log(`\n${files.length} file(s) scanned: ${count('error')} error, ${count('warn')} warn, ${count('info')} info. Confirm each hit in context before reporting it.`);
}

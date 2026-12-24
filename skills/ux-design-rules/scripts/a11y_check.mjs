// Automatic UX/a11y checks for one HTML file or URL.
// Usage: node a11y_check.mjs <file.html|url> [--width 1440] [--height 900] [--channel chrome]
// Requires: playwright and axe-core (npm install in this folder).
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); }
catch { ({ chromium } = await import('playwright')); }
const axePath = require.resolve('axe-core/axe.min.js');

const args = process.argv.slice(2);
const target = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? Number(args[i + 1]) : d; };
if (!target) { console.error('Usage: node a11y_check.mjs <file.html|url> [--width 1440]'); process.exit(2); }
const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const width = opt('width', 1440), height = opt('height', 900);

const ch = args.indexOf('--channel');
const browser = await chromium.launch(ch >= 0 ? { channel: args[ch + 1] } : {});
const page = await browser.newPage({ viewport: { width, height } });
await page.goto(url, { waitUntil: 'load' });
await page.addScriptTag({ content: fs.readFileSync(axePath, 'utf8') });

const axeAll = await page.evaluate(async () => {
  const r = await window.axe.run(document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] },
  });
  const m = v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.map(n => n.target.join(' ')).slice(0, 5) });
  return { violations: r.violations.map(m), incomplete: r.incomplete.map(m) };
});
const axe = axeAll.violations, review = axeAll.incomplete;

const extra = await page.evaluate(() => {
  const sel = 'a[href], button, input:not([type=hidden]), select, textarea, [role=button], [role=link], [role=tab], [role=menuitem], [tabindex]:not([tabindex="-1"])';
  const small = [];
  for (const el of document.querySelectorAll(sel)) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    // inline text links inside a sentence are exempt (WCAG 2.5.8 inline exception)
    if (el.tagName === 'A' && cs.display === 'inline' && el.parentElement && el.parentElement.textContent.trim().length > el.textContent.trim().length + 20) continue;
    if (r.width < 44 || r.height < 44) small.push(`${el.tagName.toLowerCase()} «${(el.getAttribute('aria-label') || el.textContent || el.value || '').trim().slice(0, 40)}» ${Math.round(r.width)}×${Math.round(r.height)}`);
  }
  const h1 = document.querySelectorAll('h1').length;
  const levels = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(h => Number(h.tagName[1]));
  const skips = levels.filter((l, i) => i > 0 && l - levels[i - 1] > 1).length;
  const overflowX = document.documentElement.scrollWidth > window.innerWidth;
  return { small, h1, skips, overflowX };
});

await browser.close();

const ok = b => (b ? 'PASS' : 'FAIL');
console.log(`Target: ${target} @ ${width}px`);
console.log(`axe WCAG 2.2 AA + best practice: ${ok(axe.length === 0)} (${axe.length} violations)`);
for (const v of axe) console.log(`  - [${v.impact}] ${v.id}: ${v.help}\n      ${v.nodes.join('\n      ')}`);
if (review.length) console.log(`axe needs manual review: ${review.length} (e.g. contrast over images or unknown backgrounds)`);
for (const v of review) console.log(`  - ${v.id}: ${v.help}\n      ${v.nodes.join('\n      ')}`);
console.log(`Targets >= 44px: ${ok(extra.small.length === 0)} (${extra.small.length} below)`);
for (const s of extra.small.slice(0, 20)) console.log(`  - ${s}`);
console.log(`Exactly one h1: ${ok(extra.h1 === 1)} (${extra.h1})`);
console.log(`Heading levels in order: ${ok(extra.skips === 0)} (${extra.skips} skips)`);
console.log(`No horizontal scroll: ${ok(!extra.overflowX)}`);
const failed = axe.length || extra.small.length || extra.h1 !== 1 || extra.skips || extra.overflowX;
process.exit(failed ? 1 : 0);

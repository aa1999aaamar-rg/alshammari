const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const site = path.join(__dirname, '..', 'site');
const html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(site, 'styles.css'), 'utf8');

test('arabic RTL document with title and viewport', () => {
  assert.match(html, /<html lang="ar" dir="rtl">/);
  assert.match(html, /<title>[^<]*شركة الشمري التجارية[^<]*<\/title>/);
  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1/);
});

test('core sections and content present', () => {
  for (const id of ['about', 'services', 'why', 'contact']) assert.ok(html.includes(`id="${id}"`), id);
  for (const t of ['المطاعم', 'النقليات', 'التجارة', 'ثقة وجودة في كل ما نقدمه', 'من نحن', 'لماذا نحن', 'تواصل معنا']) assert.ok(html.includes(t), t);
  assert.match(html, /<footer/);
  assert.match(html, /wa\.me\//);
  assert.match(html, /<form/);
});

test('all local assets exist', () => {
  const refs = [...html.matchAll(/(?:src|href)="([^"#][^"]*)"/g), ...css.matchAll(/url\(([^)]+)\)/g)].map(m => m[1]);
  const local = refs.filter(r => !/^(https?:|mailto:|tel:)/.test(r));
  assert.ok(local.length > 5);
  for (const r of local) assert.ok(fs.existsSync(path.join(site, r)), 'missing ' + r);
});

test('no broken template placeholders or remote assets', () => {
  assert.doesNotMatch(html, /lorem|TODO|\{\{|undefined|NaN/i);
  assert.doesNotMatch(html, /<(?:link|script|img)[^>]+(?:src|href)="https?:/);
});

const js = fs.readFileSync(path.join(site, 'script.js'), 'utf8');

test('motion layer: loader, hero reveal, dividers, marquee, counters', () => {
  assert.match(html, /class="loader"/);
  assert.match(html, /class="particles"/);
  assert.match(html, /class="scroll-cue"/);
  assert.ok((html.match(/class="divider /g) || []).length >= 4, 'dividers');
  assert.match(html, /class="marquee"/);
  for (const n of ['3', '24', '100', '2030']) assert.ok(html.includes(`data-count="${n}"`), 'counter ' + n);
  assert.match(css, /@keyframes loaderOut/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(js, /IntersectionObserver/);
  assert.match(js, /\.ripple|'ripple'/);
});

test('demo contact data kept', () => {
  for (const t of ['0551234567', 'tel:+966551234567', 'wa.me/966551234567', 'info@alshammari-trading.sa', 'الرياض، حي العليا', 'السبت – الخميس، 8 صباحاً – 10 مساءً']) assert.ok(html.includes(t), t);
  assert.match(js, /WHATSAPP_NUMBER = '966551234567'/);
});

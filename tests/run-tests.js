/*
 * Automated checks for the personal website (Playwright, Chromium).
 *
 * Local run (starts its own static server for ./src):
 *     node tests/run-tests.js
 * Against the deployed site (run on your own computer, results go to a separate file):
 *     BASE_URL=https://your-site.freedev.app node tests/run-tests.js
 *
 * Output: docs/tests.csv (local) or docs/tests-deployed.csv (deployed), screenshots in docs/evidence/.
 * Every row is written from what the script really observed. Nothing is filled in by hand.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const http = require('http');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const EVIDENCE = path.join(ROOT, 'docs', 'evidence');
const DEPLOYED = Boolean(process.env.BASE_URL);
const OUT = path.join(ROOT, 'docs', DEPLOYED ? 'tests-deployed.csv' : 'tests.csv');
const DATE = process.env.TEST_DATE || new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format(new Date());
const PREFIX = DEPLOYED ? 'D' : 'T';

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      let urlPath = decodeURIComponent(req.url.split('?')[0]);
      if (urlPath.endsWith('/')) { urlPath += 'index.html'; }
      const file = path.join(SRC, path.normalize(urlPath));
      if (!file.startsWith(SRC) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404, { 'Content-Type': MIME['.html'] });
        res.end(fs.readFileSync(path.join(SRC, '404.html')));
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(fs.readFileSync(file));
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const rows = [];
function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function writeCsv() {
  const head = 'test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix';
  const lines = rows.map((r) => [r.id, r.ac, r.category, r.steps, r.expected, r.actual, r.result, DATE, r.evidence, r.fix].map(csvCell).join(','));
  fs.writeFileSync(OUT, [head].concat(lines).join('\n') + '\n', 'utf8');
}

const LANG_TEXT = {
  kk: { h2: 'Білім', navSubjects: 'Пәндер', name: 'Даниял Мухтарбек', uni: 'ҚБТУ', privacy: 'Құпиялылық' },
  ru: { h2: 'Образование', navSubjects: 'Предметы', name: 'Даниял Мухтарбек', uni: 'КБТУ', privacy: 'Конфиденциальность' },
  en: { h2: 'Education', navSubjects: 'Subjects', name: 'Daniyal Mukhtarbek', uni: 'KBTU', privacy: 'Privacy' }
};
// Defects found during development, attached to the test that now guards against them.
const FIXES = {
  'T-01': 'Defect: section labels such as "01 / education" stayed English in ru and kk (seen in screenshot t01.png). Added idx.* keys to translations.js and the check for Latin labels.',
  'T-02': 'Same defect as T-01 for kk; check for Latin section labels added to this test.'
};
FIXES['T-27'] = 'First version of this scan flagged the word "secrets" in requirements.csv (false positive). Rewritten to look for secret-like values (key=value with 8+ characters, private key headers, known token prefixes) instead of words.';
FIXES['T-20'] = 'First version ran at desktop width where the menu button is hidden (test error, not a site defect). Test now runs at 375 px.';
FIXES['T-18'] = 'Defect found by agentic review and confirmed in the browser: between 720 and 899 px the language buttons were pushed off screen (right edge 898 px in a 720 px window) and hidden by overflow-x:hidden. Fix: inline navigation only from 1040 px, overflow-x:hidden removed. The earlier no-scroll check passed only because of that hiding.';
const SECTIONS = ['intro', 'education', 'subjects', 'activities', 'projects', 'plans', 'contact', 'privacy'];

(async () => {
  const server = DEPLOYED ? null : await startServer();
  const BASE = DEPLOYED ? process.env.BASE_URL.replace(/\/$/, '') + '/' : `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  fs.mkdirSync(EVIDENCE, { recursive: true });

  async function newPage(opts) {
    const context = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 800 } }, opts || {}));
    const page = await context.newPage();
    page.errors = [];
    page.on('pageerror', (e) => page.errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') { page.errors.push(m.text()); } });
    return { context, page };
  }
  const shot = async (page, name) => { const p = `docs/evidence/${name}.png`; await page.screenshot({ path: path.join(ROOT, p) }); return p; };
  const num = (n) => `${PREFIX}-${String(n).padStart(2, '0')}`;

  let counter = 0;
  async function test(ac, category, steps, expected, fn) {
    counter += 1;
    const id = num(counter);
    const row = { id, ac, category, steps, expected, actual: '', result: 'FAIL', evidence: '', fix: '' };
    const { context, page } = await newPage(fn.opts);
    try {
      const out = await fn(page, context);
      row.actual = out.actual;
      row.result = out.ok ? 'PASS' : 'FAIL';
      row.fix = FIXES[id] || '';
      row.evidence = await shot(page, id.toLowerCase().replace('-', ''));
    } catch (e) {
      row.actual = 'Error: ' + String(e.message).split('\n')[0];
      row.result = 'FAIL';
      try { row.evidence = await shot(page, id.toLowerCase().replace('-', '')); } catch (e2) { /* page closed */ }
    }
    rows.push(row);
    console.log(row.result, id, ac, row.actual.slice(0, 110));
    await context.close();
  }

  const lang = (page) => page.evaluate(() => document.documentElement.lang);
  const bodyText = (page) => page.evaluate(() => document.body.innerText);
  const open = async (page, q) => { await page.goto(BASE + (q || ''), { waitUntil: 'load' }); await page.waitForSelector('[data-testid="lang-en"]'); };

  // ---- language ----
  await test('AC-01', 'language', 'Open home, click RU (data-testid=lang-ru)', 'html lang=ru, Russian name, heading and nav, no English section titles left', async (page) => {
    await open(page); await page.click('[data-testid="lang-ru"]');
    const l = await lang(page); const h2 = await page.textContent('#education-title'); const h1 = await page.textContent('h1');
    const text = await bodyText(page);
    const idx = await page.$$eval('.idx', (els) => els.map((e) => e.textContent));
    const leftovers = ['Education', 'Completed subjects', 'Future plans', 'Contact me'].filter((w) => text.includes(w)).concat(idx.filter((t) => /[a-z]{4,}/i.test(t)));
    return { ok: l === 'ru' && h2 === LANG_TEXT.ru.h2 && h1 === LANG_TEXT.ru.name && leftovers.length === 0, actual: `lang=${l}; h1="${h1}"; h2="${h2}"; English leftovers: ${leftovers.length ? leftovers.join(', ') : 'none'}` };
  });
  await test('AC-02', 'language', 'Open home, click KK (data-testid=lang-kk)', 'html lang=kk, Kazakh heading, Kazakh-specific letters rendered', async (page) => {
    await open(page); await page.click('[data-testid="lang-kk"]');
    const l = await lang(page); const h2 = await page.textContent('#education-title'); const text = await bodyText(page);
    const hasKz = /[әөүұқғңһі]/i.test(text);
    const idxLatin = (await page.$$eval('.idx', (els) => els.map((e) => e.textContent))).filter((t) => /[a-z]{4,}/i.test(t));
    return { ok: l === 'kk' && h2 === LANG_TEXT.kk.h2 && hasKz && !text.includes('Education') && idxLatin.length === 0, actual: `lang=${l}; h2="${h2}"; Kazakh letters present: ${hasKz}; Latin section labels: ${idxLatin.length}` };
  });
  await test('AC-03', 'language', 'Open home, click KK, then click EN', 'html lang=en and English text returns', async (page) => {
    await open(page); await page.click('[data-testid="lang-kk"]'); await page.click('[data-testid="lang-en"]');
    const l = await lang(page); const h2 = await page.textContent('#education-title'); const pressed = await page.getAttribute('[data-testid="lang-en"]', 'aria-pressed');
    return { ok: l === 'en' && h2 === 'Education' && pressed === 'true', actual: `lang=${l}; h2="${h2}"; EN aria-pressed=${pressed}` };
  });
  await test('AC-04', 'language', 'Click RU, reload the page', 'Russian is kept after reload', async (page) => {
    await open(page); await page.click('[data-testid="lang-ru"]'); await page.reload({ waitUntil: 'load' });
    const l = await lang(page); const h2 = await page.textContent('#education-title');
    return { ok: l === 'ru' && h2 === LANG_TEXT.ru.h2, actual: `after reload lang=${l}; h2="${h2}"` };
  });
  await test('AC-05', 'language', 'Open /?lang=kk in a fresh browser', 'Page opens in Kazakh', async (page) => {
    await open(page, '?lang=kk');
    const l = await lang(page); const title = await page.title();
    return { ok: l === 'kk' && title.includes('жеке сайт'), actual: `lang=${l}; title="${title}"` };
  });

  // ---- navigation ----
  await test('AC-06', 'navigation', 'Check the 8 data-section blocks, click every nav link on desktop', 'All 8 sections exist; each nav link scrolls its section into view', async (page) => {
    await open(page);
    const present = await page.evaluate((s) => s.filter((n) => document.querySelector(`[data-section="${n}"]`)), SECTIONS);
    const failed = [];
    const hrefs = await page.$$eval('#site-nav a', (as) => as.map((a) => a.getAttribute('href')));
    for (const href of hrefs) {
      await page.click(`#site-nav a[href="${href}"]`);
      await page.waitForTimeout(700);
      const inView = await page.evaluate((id) => { const r = document.querySelector(id).getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; }, href);
      if (!inView) { failed.push(href); }
    }
    return { ok: present.length === 8 && failed.length === 0 && hrefs.length === 7, actual: `sections found: ${present.length}/8; nav links: ${hrefs.length}; not scrolled into view: ${failed.length ? failed.join(', ') : 'none'}` };
  });
  const mobile = { viewport: { width: 375, height: 667 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
  const t7 = async (page) => {
    await open(page);
    const menuVisible = await page.isVisible('[data-testid="menu"]');
    const navHidden = !(await page.isVisible('#site-nav'));
    await page.click('[data-testid="menu"]');
    const opened = await page.isVisible('#site-nav'); const exp1 = await page.getAttribute('[data-testid="menu"]', 'aria-expanded');
    await page.click('#site-nav a[href="#subjects"]'); await page.waitForTimeout(400);
    const closed = !(await page.isVisible('#site-nav'));
    return { ok: menuVisible && navHidden && opened && exp1 === 'true' && closed, actual: `menu button visible=${menuVisible}; nav hidden at start=${navHidden}; opens=${opened} (aria-expanded=${exp1}); closes after link tap=${closed}` };
  };
  t7.opts = mobile;
  await test('AC-07', 'navigation', 'At 375x667 open the page, tap the menu button, tap "Subjects"', 'Menu opens (aria-expanded=true), link scrolls and menu closes', t7);

  // ---- content ----
  await test('AC-08', 'content', 'For kk, ru, en read the Education section', 'University name, major and Shymkent school shown in every language', async (page) => {
    await open(page); const res = [];
    for (const l of ['kk', 'ru', 'en']) {
      await page.click(`[data-testid="lang-${l}"]`);
      const t = await page.textContent('[data-section="education"]');
      const needles = { kk: [LANG_TEXT.kk.uni, 'Ақпараттық жүйелер', 'Шымкент'], ru: [LANG_TEXT.ru.uni, 'Информационные системы', 'Шымкент'], en: ['KBTU', 'Information Systems', 'Shymkent'] }[l];
      res.push(`${l}:${needles.every((n) => t.includes(n)) ? 'ok' : 'MISSING'}`);
    }
    return { ok: res.every((r) => r.endsWith('ok')), actual: res.join(', ') };
  });
  await test('AC-09', 'content', 'For kk, ru, en count subject cards and read their text; compare translation keys', '6 subject cards with non-empty text in each language; the three dictionaries have identical keys', async (page) => {
    await open(page); const res = [];
    for (const l of ['kk', 'ru', 'en']) {
      await page.click(`[data-testid="lang-${l}"]`);
      const cards = await page.$$eval('[data-section="subjects"] li', (els) => els.map((e) => e.innerText.trim()));
      res.push(`${l}:${cards.length} cards${cards.every((c) => c.length > 8) ? '' : ' (empty!)'}`);
    }
    const keys = await page.evaluate(() => { const k = (o) => Object.keys(o).sort().join('|'); return k(I18N.kk) === k(I18N.ru) && k(I18N.ru) === k(I18N.en) ? Object.keys(I18N.en).length : -1; });
    return { ok: res.every((r) => r.includes('6 cards') && !r.includes('empty')) && keys > 0, actual: `${res.join(', ')}; identical keys in all dictionaries: ${keys > 0 ? keys + ' keys' : 'NO'}` };
  });

  // ---- contact ----
  await test('AC-10', 'links', 'Read the href of the email link', 'mailto: link with the published address and nothing else', async (page) => {
    await open(page); const href = await page.getAttribute('.mail-link', 'href');
    return { ok: href === 'mailto:muhtarbekdanial@gmail.com', actual: `href=${href}` };
  });
  const t11 = async (page, context) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await open(page); await page.click('[data-testid="lang-ru"]'); await page.click('#copy-mail');
    await page.waitForTimeout(200);
    const status = await page.textContent('#copy-status'); const clip = await page.evaluate(() => navigator.clipboard.readText());
    return { ok: status === 'Скопировано' && clip === 'muhtarbekdanial@gmail.com', actual: `status="${status}"; clipboard="${clip}"` };
  };
  await test('AC-11', 'forms', 'Switch to RU, click the Copy button', 'Address copied and confirmation shown in Russian', t11);

  // ---- responsive ----
  const t12 = async (page) => {
    const res = [];
    for (const l of ['kk', 'ru', 'en']) {
      await open(page, `?lang=${l}`);
      const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
      res.push(`${l}: scrollWidth ${m.sw} / clientWidth ${m.cw}`);
      if (m.sw > m.cw) { res.push('OVERFLOW'); }
    }
    await open(page, '?lang=ru');
    return { ok: !res.includes('OVERFLOW'), actual: res.join('; ') };
  };
  t12.opts = mobile;
  await test('AC-12', 'responsive', 'At 375x667 open the page in kk, ru and en and compare scrollWidth with clientWidth', 'No horizontal scrolling in any language', t12);

  // ---- privacy ----
  await test('AC-13', 'privacy', 'Read the Privacy section in 3 languages; scan page text for phone-like numbers; read cookies', 'Privacy statement present in all languages, no phone number, no cookies', async (page, context) => {
    await open(page); const res = []; let phone = false;
    for (const l of ['kk', 'ru', 'en']) {
      await page.click(`[data-testid="lang-${l}"]`);
      const t = await page.textContent('[data-section="privacy"]');
      res.push(`${l}:${t.length > 120 ? 'ok' : 'SHORT'}`);
      const all = await bodyText(page);
      if (/(\+?\d[\s().-]?){9,}/.test(all)) { phone = true; }
    }
    const cookies = await context.cookies();
    return { ok: res.every((r) => r.endsWith('ok')) && !phone && cookies.length === 0, actual: `${res.join(', ')}; phone-like number found: ${phone}; cookies set: ${cookies.length}` };
  });

  // ---- accessibility ----
  await test('AC-14', 'accessibility', 'Inspect images, buttons, h1 count, html lang, meta tags, titles in 3 languages', 'Every img has alt; every button has a name; one h1; charset and viewport present; 3 different titles', async (page) => {
    await open(page);
    const info = await page.evaluate(() => ({
      imgs: [...document.images].map((i) => i.getAttribute('alt')),
      buttons: [...document.querySelectorAll('button')].map((b) => (b.getAttribute('aria-label') || b.textContent).trim()),
      h1: document.querySelectorAll('h1').length,
      charset: !!document.querySelector('meta[charset="utf-8"]'),
      viewport: !!document.querySelector('meta[name="viewport"]')
    }));
    const titles = [];
    for (const l of ['kk', 'ru', 'en']) { await page.click(`[data-testid="lang-${l}"]`); titles.push(await page.title()); }
    const imgsOk = info.imgs.length > 0 && info.imgs.every((a) => a && a.trim().length > 3);
    const buttonsOk = info.buttons.every((b) => b.length > 0);
    return { ok: imgsOk && buttonsOk && info.h1 === 1 && info.charset && info.viewport && new Set(titles).size === 3, actual: `images with alt: ${info.imgs.length}/${info.imgs.length} ok=${imgsOk}; buttons named ok=${buttonsOk}; h1=${info.h1}; charset=${info.charset}; viewport=${info.viewport}; distinct titles=${new Set(titles).size}` };
  });

  // ---- error handling ----
  await test('AC-15', 'error-handling', 'Open /no-such-page.html', 'HTTP 404 status and a trilingual page with a link home', async (page) => {
    const resp = await page.goto(BASE + 'no-such-page.html', { waitUntil: 'load' });
    const status = resp.status(); const t = await page.textContent('body'); const link = await page.getAttribute('main a', 'href');
    return { ok: status === 404 && /404/.test(t) && link === '/', actual: `status=${status}; link home href=${link}; has ru/kk/en text=${/Страница|Такой страницы/.test(t) && /Мұндай/.test(t) && /does not exist/.test(t)}` };
  });

  // ---- security ----
  await test('AC-16', 'security', 'Load the page and log every network request and console error', 'Only same-origin requests, none over plain http to other hosts, no console errors, CSP meta present', async (page) => {
    const urls = []; page.on('request', (r) => urls.push(r.url()));
    await open(page);
    const origin = new URL(BASE).origin;
    const foreign = urls.filter((u) => !u.startsWith(origin) && !u.startsWith('data:'));
    const csp = await page.evaluate(() => !!document.querySelector('meta[http-equiv="Content-Security-Policy"]'));
    const insecure = urls.filter((u) => u.startsWith('http://') && !u.startsWith(origin));
    return { ok: foreign.length === 0 && insecure.length === 0 && page.errors.length === 0 && csp, actual: `requests=${urls.length}; foreign=${foreign.length}; insecure foreign=${insecure.length}; console errors=${page.errors.length}; CSP meta=${csp}` };
  });
  await test('AC-17', 'error-handling', 'Block localStorage (it throws), open the page, click RU', 'Language still switches, no JavaScript error', async (page) => {
    await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
    await open(page); await page.click('[data-testid="lang-ru"]');
    const l = await lang(page);
    return { ok: l === 'ru' && page.errors.length === 0, actual: `lang=${l}; page errors=${page.errors.length}` };
  });

  const tHeader = async (page) => {
    const bad = []; let checked = 0;
    for (const w of [320, 375, 600, 720, 768, 900, 1024, 1040, 1280]) {
      await page.setViewportSize({ width: w, height: 700 });
      for (const l of ['kk', 'ru', 'en']) {
        await open(page, `?lang=${l}`); checked += 1;
        const m = await page.evaluate(() => { const r = document.querySelector('.lang').getBoundingClientRect(); const d = document.documentElement; return { right: r.right, left: r.left, vw: d.clientWidth, sw: d.scrollWidth }; });
        if (m.right > m.vw + 0.5 || m.left < 0 || m.sw > m.vw) { bad.push(`${l}@${w}: lang buttons ${Math.round(m.left)}..${Math.round(m.right)} of ${m.vw}, scrollWidth ${m.sw}`); }
      }
    }
    await page.setViewportSize({ width: 768, height: 700 }); await open(page, '?lang=ru');
    return { ok: bad.length === 0, actual: `${checked} width/language combinations checked (320 to 1280 px); problems: ${bad.length ? bad.join('; ') : 'none'}` };
  };
  await test('AC-12', 'responsive', 'For widths 320, 375, 600, 720, 768, 900, 1024, 1040, 1280 and each language check that the three language buttons are fully inside the window and the page has no horizontal scroll', 'Language buttons always reachable; no horizontal scroll', tHeader);
  await test('AC-04', 'language', 'Open /?lang=kk, click RU, reload', 'The address bar follows the choice, so the page stays Russian after reload', async (page) => {
    await open(page, '?lang=kk'); await page.click('[data-testid="lang-ru"]'); await page.reload({ waitUntil: 'load' });
    const l = await lang(page); const url = page.url();
    return { ok: l === 'ru' && url.includes('lang=ru'), actual: `after reload lang=${l}; url ends with ${url.slice(url.indexOf('?'))}` };
  });
  const tEsc = async (page) => {
    await open(page); await page.click('[data-testid="menu"]'); await page.keyboard.press('Escape');
    const closed = !(await page.isVisible('#site-nav')); const focus = await page.evaluate(() => document.activeElement.getAttribute('data-testid'));
    return { ok: closed && focus === 'menu', actual: `menu closed=${closed}; focused element data-testid=${focus}` };
  };
  tEsc.opts = mobile;
  await test('AC-07', 'accessibility', 'At 375 px open the menu, press Escape', 'Menu closes and focus returns to the menu button', tEsc);
  await test('', 'content', 'Compare the English text written in index.html with the en dictionary for every data-i18n element', 'Both copies are identical, so the no-JavaScript fallback never drifts from the dictionary', async (page) => {
    await page.addInitScript(() => { Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } }); });
    await page.route('**/js/app.js', (route) => route.abort());
    await page.goto(BASE + '?lang=en', { waitUntil: 'load' });
    const diffs = await page.evaluate(() => [...document.querySelectorAll('[data-i18n]')].filter((e) => e.textContent.trim() !== window.I18N.en[e.getAttribute('data-i18n')]).map((e) => e.getAttribute('data-i18n')));
    return { ok: diffs.length === 0, actual: `${await page.evaluate(() => document.querySelectorAll('[data-i18n]').length)} elements compared (app.js blocked); differences: ${diffs.length ? diffs.join(', ') : 'none'}` };
  });
  await test('', 'accessibility', 'Tab to the language button KK and look at its focus ring', 'Focus ring is not clipped by the button group', async (page) => {
    await open(page); await page.keyboard.press('Tab'); await page.focus('[data-testid="lang-kk"]');
    const o = await page.evaluate(() => { const e = document.querySelector('[data-testid="lang-kk"]'); const cs = getComputedStyle(e); return { off: cs.outlineOffset, w: cs.outlineWidth }; });
    return { ok: parseInt(o.off, 10) < 0, actual: `outline ${o.w}, offset ${o.off} (negative offset keeps the ring inside the overflow-hidden group)` };
  });

  // ---- extra tests without AC ----
  await test('', 'links', 'Request every local href/src found in index.html', 'Every internal link, script, stylesheet and image returns 200', async (page) => {
    await open(page);
    const refs = await page.evaluate(() => [...document.querySelectorAll('a[href], link[href], script[src], img[src]')].map((e) => e.getAttribute('href') || e.getAttribute('src')).filter((u) => u && !u.startsWith('#') && !u.startsWith('mailto:')));
    const bad = [];
    for (const r of refs) { const resp = await page.request.get(new URL(r, BASE).href); if (resp.status() !== 200) { bad.push(`${r} -> ${resp.status()}`); } }
    return { ok: bad.length === 0, actual: `${refs.length} references checked; broken: ${bad.length ? bad.join(', ') : 'none'}` };
  });
  await test('', 'performance', 'Sum the size of index.html, css, js and svg files', 'Whole page under 200 KB with no external requests', async (page) => {
    await open(page);
    const files = ['index.html', 'css/style.css', 'js/app.js', 'js/translations.js', 'assets/favicon.svg', 'assets/monogram.svg'];
    let total = 0;
    for (const f of files) { const r = await page.request.get(new URL(f, BASE).href); total += (await r.body()).length; }
    return { ok: total < 200 * 1024, actual: `total ${(total / 1024).toFixed(1)} KB for ${files.length} files` };
  });
  await test('', 'accessibility', 'Press Tab once from the top of the page', 'First focus goes to the skip link, which is then visible', async (page) => {
    await open(page); await page.keyboard.press('Tab');
    const f = await page.evaluate(() => { const a = document.activeElement; const r = a.getBoundingClientRect(); return { cls: a.className, top: r.top }; });
    return { ok: f.cls === 'skip' && f.top >= 0, actual: `focused element class="${f.cls}", top=${Math.round(f.top)}px` };
  });
  await test('', 'accessibility', 'Compute contrast ratios of text colours against the background from the CSS tokens', 'All text pairs at least 4.5:1', async (page) => {
    await open(page);
    const ratios = await page.evaluate(() => {
      const css = getComputedStyle(document.documentElement);
      const get = (n) => css.getPropertyValue(n).trim();
      const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
      const cr = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
      return { text: cr(get('--text'), get('--bg')), muted: cr(get('--muted'), get('--bg')), mutedSurface: cr(get('--muted'), get('--surface')), accent: cr(get('--accent'), get('--bg')), btn: cr(get('--accent-ink'), get('--accent')) };
    });
    const min = Math.min(...Object.values(ratios));
    return { ok: min >= 4.5, actual: Object.entries(ratios).map(([k, v]) => `${k} ${v.toFixed(1)}`).join(', ') };
  });
  if (!DEPLOYED) {
    await test('', 'security', 'Scan all tracked text files for secret patterns, http:// URLs and private data', 'No keys, tokens, passwords, phone numbers; no http:// resource URLs', async (page) => {
      const files = [];
      (function walk(d) { for (const f of fs.readdirSync(d)) { if (['node_modules', '.git'].includes(f)) { continue; } const p = path.join(d, f); if (fs.statSync(p).isDirectory()) { walk(p); } else if (/\.(html|css|js|md|json|csv|txt|mmd|puml|svg|htaccess)$/.test(f) || f === '.htaccess') { files.push(p); } } })(ROOT);
      const hits = [];
      for (const f of files) {
        if (f.endsWith(path.join('tests', 'run-tests.js'))) { continue; }
        const t = fs.readFileSync(f, 'utf8');
        const rel = path.relative(ROOT, f);
        if (/((api[_-]?key|secret|passwd|password|token)["']?\s*[:=]\s*["'][A-Za-z0-9\/+_.-]{8,}["'])|-----BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}/i.test(t)) { hits.push(rel + ': secret-like value'); }
        if (/["'(]http:\/\/(?!www\.w3\.org)/.test(t) && rel.startsWith('src')) { hits.push(rel + ': http:// URL'); }
        if (/(\+7|8)[\s(-]*\d{3}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/.test(t)) { hits.push(rel + ': phone-like number'); }
      }
      return { ok: hits.length === 0, actual: `${files.length} files scanned; findings: ${hits.length ? hits.join('; ') : 'none'}` };
    });
  }

  writeCsv();
  await browser.close();
  if (server) { server.close(); }
  const failed = rows.filter((r) => r.result !== 'PASS').length;
  console.log(`\n${rows.length} tests, ${rows.length - failed} PASS, ${failed} FAIL -> ${path.relative(ROOT, OUT)}`);
  process.exit(failed ? 1 : 0);
})();

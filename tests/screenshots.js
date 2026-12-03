/* Takes the evidence screenshots used in the report. Usage: node tests/screenshots.js [BASE_URL] */
'use strict';
const path = require('path');
const http = require('http');
const fs = require('fs');
const { chromium } = require('playwright');
const SRC = path.resolve(__dirname, '..', 'src');
const OUT = path.resolve(__dirname, '..', 'docs', 'evidence');
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
(async () => {
  let base = process.argv[2];
  let server;
  if (!base) {
    server = http.createServer((q, r) => { let u = q.url.split('?')[0]; if (u.endsWith('/')) u += 'index.html'; const f = path.join(SRC, u); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
    await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
    base = `http://127.0.0.1:${server.address().port}/`;
  }
  const b = await chromium.launch();
  const jobs = [['desktop', { width: 1280, height: 800 }, false], ['mobile', { width: 375, height: 667 }, true]];
  for (const [name, vp, mob] of jobs) {
    for (const lang of ['kk', 'ru', 'en']) {
      const ctx = await b.newContext({ viewport: vp, isMobile: mob, hasTouch: mob, deviceScaleFactor: mob ? 2 : 1, reducedMotion: 'reduce' });
      const p = await ctx.newPage();
      await p.goto(base + '?lang=' + lang, { waitUntil: 'load' });
      await p.screenshot({ path: path.join(OUT, `site-${name}-${lang}.png`), fullPage: true });
      if (mob && lang === 'kk') { await p.click('[data-testid="menu"]'); await p.screenshot({ path: path.join(OUT, 'site-mobile-menu-open-kk.png') }); }
      await ctx.close();
    }
  }
  await b.close(); if (server) server.close();
})();

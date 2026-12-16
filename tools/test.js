// Opens every page in Chrome, reports JS errors, CSP violations and empty results. Usage: node tools/test.js [page ...]
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const fs = require('fs'), path = require('path');
const BASE = process.env.BASE || 'http://localhost:8787';
(async () => {
  const dist = path.join(__dirname, '..', 'dist');
  let pages = process.argv.slice(2);
  if (!pages.length) pages = fs.readdirSync(dist).filter(f => f.endsWith('.html')).map(f => f.replace(/\.html$/, ''));
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  let bad = 0;
  for (const p of pages) {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'en-US' });
    const page = await ctx.newPage(); const errs = [];
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
    const url = BASE + '/' + (p === 'index' ? '' : p);
    const r = await page.goto(url, { waitUntil: 'load' });
    await page.waitForTimeout(300);
    const OPTIONAL = ['need', 'out@random-picker', 'pay', 'st@zakat-calculator'];
    const empty = (await page.evaluate(() => [...document.querySelectorAll('.big .v, .stats b')].filter(e => e.textContent.trim() === '–').map(e => e.id))).filter(id => !OPTIONAL.includes(id) && !OPTIONAL.includes(id + '@' + p));
    const status = r.status();
    const okStatus = status === 200;
    const real = errs.filter(e => !/cloudflareinsights/.test(e));
    if (!okStatus || real.length || empty.length) { bad++; console.log('FAIL', p, status, real.join(' | '), empty.length ? 'empty:' + empty.join(',') : ''); }
    await ctx.close();
  }
  console.log(pages.length - bad, 'ok,', bad, 'failing');
  await browser.close();
  process.exit(bad ? 1 : 0);
})();

// node tools/shots.js outdir page:width[:height][:locale] ...
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
(async () => {
  const out = process.argv[2]; const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  for (const spec of process.argv.slice(3)) {
    const [p, w, h, loc] = spec.split(':');
    const c = await b.newContext({ viewport: { width: +w, height: +(h || 1000) }, deviceScaleFactor: +w < 500 ? 2 : 1, locale: loc || 'en-US' });
    const pg = await c.newPage(); await pg.goto('http://localhost:8787/' + (p === 'index' ? '' : p)); await pg.waitForTimeout(500);
    await pg.screenshot({ path: `${out}/${p}-${w}.png`, fullPage: !h });
    await c.close();
  }
  await b.close();
})();

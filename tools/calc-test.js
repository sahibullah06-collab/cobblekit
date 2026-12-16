// Regression test for money and health calculators: known inputs must give the hand-checked results below.
// Usage: BASE=http://localhost:8787 node tools/calc-test.js
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const BASE = process.env.BASE || 'http://localhost:8787';
const CASES = [
  ['mortgage-calculator', null, 'en-US', { out: '$2,486.96', pi: '$1,970.30', mtax: '$366.67', loan: '$320,000', int: '$389,306' }],
  ['mortgage-calculator', async p => { await p.fill('#extra', '200'); }, 'en-US', { end: 'Jun 2050 (6.5 yr sooner)', saved: '$99,019' }],
  ['mortgage-calculator', async p => { await p.fill('#dp', '10'); await p.fill('#extra', '200'); }, 'en-US', { out: '$2,883.25', mpmi: '$150.00' }],
  ['auto-loan-calculator', null, 'en-US', { out: '$694.31', fin: '$34,650', int: '$7,009', stax: '$2,450' }],
  ['paycheck-calculator', null, 'en-US', { out: '$2,146.83', fed: '$263.27', ss: '$178.85', med: '$41.83', ynet: '$55,818' }],
  ['paycheck-calculator', async p => { await p.selectOption('#year', '2027'); await p.selectOption('#status', 'm'); await p.selectOption('#per', 'h'); await p.fill('#pay', '30'); }, 'en-US', { ygross: '$62,400', fed: '$100.68' }],
  ['take-home-pay-calculator-uk', async p => { await p.fill('#pen', '0'); }, 'en-GB', { out: '£2,393.30', ty: '£4,486', ny: '£1,794' }],
  ['take-home-pay-calculator-uk', async p => { await p.fill('#sal', '120000'); await p.selectOption('#reg', 's'); await p.selectOption('#ptype', 'ss'); await p.selectOption('#sl', '2'); }, 'en-GB', { out: '£5,159.33', ty: '£40,182' }],
  ['sales-tax-calculator', null, 'en-US', { out: '$107.25', tax: '$7.25' }],
  ['sales-tax-calculator', async p => { await p.selectOption('#reg', 'ca8'); await p.selectOption('#m', 'rem'); await p.fill('#a', '113'); }, 'en-CA', { net: 'CA$100.00', tax: 'CA$13.00' }],
  ['fuel-cost-calculator', null, 'en-US', { out: '$34.29', l: '10.7 gallons' }],
  ['fuel-cost-calculator', async p => { await p.selectOption('#u', 'uk'); await p.fill('#e', '45'); await p.fill('#p', '1.40'); }, 'en-GB', { out: '£42.43', l: '30.3 litres' }],
  ['calorie-calculator', null, 'en-US', { out: '2,370 kcal', bmr: '1,720 kcal' }],
  ['bmi-calculator', null, 'en-US', { out: '24.1', rng: '118 – 159 lb' }],
  ['loan-calculator', null, 'en-US', { out: '$1,580', int: '$318,861' }],
];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' }); let fail = 0;
  for (const [page, setup, locale, want] of CASES) {
    const c = await b.newContext({ locale }), p = await c.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(BASE + '/' + page); if (setup) await setup(p); await p.waitForTimeout(150);
    const bad = [];
    for (const [id, v] of Object.entries(want)) { const got = (await p.textContent('#' + id)).trim(); if (got !== v) bad.push(`#${id} = "${got}", expected "${v}"`); }
    if (errs.length) bad.push('JS error: ' + errs[0]);
    if (bad.length) { fail++; console.log('FAIL', page, bad.join('; ')); }
    await c.close();
  }
  console.log(CASES.length - fail + ' calculator checks ok, ' + fail + ' failing'); await b.close(); process.exit(fail ? 1 : 0);
})();

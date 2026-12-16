{
$('f').addEventListener('submit', e => e.preventDefault());
// Sources: IRS inflation adjustments for 2026 and 2027 (Rev. Proc. releases), SSA wage base.
const RATES = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
const TAX = {
  2026: { std: { s: 16100, m: 32200, h: 24150 }, ss: 184500,
    b: { s: [12400, 50400, 105700, 201775, 256225, 640600], m: [24800, 100800, 211400, 403550, 512450, 768700], h: [17700, 67450, 105700, 201750, 256200, 640600] } },
  2027: { std: { s: 16600, m: 33200, h: 24925 }, ss: 192300,
    b: { s: [12800, 52025, 109125, 208325, 264550, 661375], m: [25600, 104050, 218250, 416650, 529100, 793650], h: [18250, 69650, 109100, 208300, 264550, 661350] } }
};
const PER = { y: 1, m: 12, s: 24, b: 26, w: 52 };
const yr = $('year');
if (!localStorage.getItem('tools:paycheck-calculator.html')) { const y = new Date().getFullYear(); yr.value = TAX[y] ? String(y) : y > 2027 ? '2027' : '2026'; }
function fedTax(t, br) {
  let tax = 0, lo = 0;
  for (let i = 0; i < RATES.length; i++) { const hi = i < br.length ? br[i] : Infinity; if (t > lo) tax += (Math.min(t, hi) - lo) * RATES[i]; lo = hi; }
  return tax;
}
function marginal(t, br) { let i = 0; while (i < br.length && t > br[i]) i++; return RATES[i]; }
function calc() {
  const Y = TAX[yr.value] || TAX[2026], st = $('status').value, per = $('per').value, freq = PER[$('freq').value];
  $('hrsrow').hidden = per !== 'h';
  const amt = num('pay');
  const G = per === 'h' ? amt * num('hrs') * 52 : amt * PER[per];
  const k401 = G * num('k401') / 100, pre = num('pre') * freq, post = num('post') * freq;
  const fedTaxable = Math.max(0, G - k401 - pre - Y.std[st]);
  const fed = fedTax(fedTaxable, Y.b[st]);
  const ficaWage = Math.max(0, G - pre);
  const ss = Math.min(ficaWage, Y.ss) * 0.062;
  const addl = Math.max(0, ficaWage - (st === 'm' ? 250000 : 200000)) * 0.009;
  const med = ficaWage * 0.0145 + addl;
  const state = Math.max(0, G - k401 - pre) * num('state') / 100;
  const net = G - fed - ss - med - state - k401 - pre - post;
  const p = v => rs2(v / freq);
  $('out').textContent = p(net);
  $('gross').textContent = p(G); $('fed').textContent = p(fed); $('ss').textContent = p(ss); $('med').textContent = p(med);
  $('st').textContent = p(state); $('ded').textContent = p(k401 + pre + post);
  $('ynet').textContent = rs(net); $('ygross').textContent = rs(G);
  $('eff').textContent = G ? fmt((fed + ss + med + state) / G * 100, 1) + '%' : '–';
  $('marg').textContent = fmt(marginal(fedTaxable, Y.b[st]) * 100) + '%';
  $('perlbl').textContent = 'Take-home pay per ' + ({ w: 'weekly', b: 'biweekly', s: 'semimonthly', m: 'monthly' })[$('freq').value] + ' paycheck';
  $('bars').innerHTML = barRows([['Take-home', net], ['Federal', fed], ['Soc. Sec.', ss], ['Medicare', med], ['State', state], ['401(k) etc.', k401 + pre + post]].map(([l, v]) => ({ label: l, a: v, b: 0 })));
}
remember(['year', 'status', 'pay', 'per', 'hrs', 'freq', 'k401', 'pre', 'post', 'state'], calc);
['year', 'status', 'per', 'freq'].forEach(id => $(id).addEventListener('change', calc));
}

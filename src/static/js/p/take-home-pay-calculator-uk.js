{
$('f').addEventListener('submit', e => e.preventDefault());
// 2026/27 rates: GOV.UK "Rates and thresholds for employers 2026 to 2027".
const PA = 12570, TAPER = 100000;
const BANDS = { r: [[37700, 0.20], [125140, 0.40], [Infinity, 0.45]],
  s: [[3967, 0.19], [16956, 0.20], [31092, 0.21], [62430, 0.42], [125140, 0.45], [Infinity, 0.48]] };
const NI_PT = 12570, NI_UEL = 50270;
const SL = { 0: null, 1: 26900, 2: 29385, 4: 33795, 5: 25000 };
function ukTax(income, region, ext) {
  const pa = Math.max(0, PA - Math.max(0, income - TAPER) / 2);
  const t = Math.max(0, income - pa); let tax = 0, lo = 0;
  for (const [hi0, rate] of BANDS[region]) { const hi = hi0 === Infinity ? hi0 : hi0 + ext; if (t > lo) tax += (Math.min(t, hi) - lo) * rate; lo = hi; }
  return { tax, pa };
}
function calc() {
  const S = num('sal') * ($('per').value === 'm' ? 12 : 1), region = $('reg').value, type = $('ptype').value;
  const pen = S * num('pen') / 100;
  let taxInc = S, niInc = S, ext = 0, penCost = pen;
  if (type === 'ss') { taxInc = S - pen; niInc = S - pen; }
  else if (type === 'np') { taxInc = S - pen; }
  else { ext = pen; penCost = pen * 0.8; }
  const { tax, pa } = ukTax(taxInc, region, ext);
  const ni = Math.max(0, Math.min(niInc, NI_UEL) - NI_PT) * 0.08 + Math.max(0, niInc - NI_UEL) * 0.02;
  const plan = $('sl').value, slEarn = niInc;
  const sl = SL[plan] ? Math.max(0, slEarn - SL[plan]) * 0.09 : 0;
  const pg = $('pg').checked ? Math.max(0, slEarn - 21000) * 0.06 : 0;
  const net = S - tax - ni - sl - pg - penCost;
  const set = (id, v) => { $(id + 'y').textContent = rs(v); $(id + 'm').textContent = rs2(v / 12); $(id + 'w').textContent = rs2(v / 52); };
  $('out').textContent = rs2(net / 12);
  set('g', S); set('t', tax); set('n', ni); set('s', sl + pg); set('p', penCost); set('h', net);
  $('pa').textContent = 'Personal allowance used: ' + rs(pa) + (pa < PA ? ' (reduced because income is over £100,000)' : '') + '. Total deductions: ' + (S ? fmt((S - net) / S * 100, 1) : 0) + '% of gross pay.';
}
remember(['sal', 'per', 'reg', 'pen', 'ptype', 'sl'], calc);
['per', 'reg', 'ptype', 'sl', 'pg'].forEach(id => $(id).addEventListener('change', calc));
}

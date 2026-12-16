{
function calc() {
  const c = num('c'), m = num('m') / 100, mu = $('t').value === 'mu';
  if (!mu && m >= 1) { $('out').textContent = '–'; $('alt').textContent = 'Margin must be under 100%'; return; }
  const p = mu ? c * (1 + m) : c / (1 - m);
  $('out').textContent = rs2(p); $('pr').textContent = rs2(p - c);
  $('alt').textContent = mu ? (p ? fmt((p - c) / p * 100, 2) + '% margin' : '–') : (c ? fmt((p - c) / c * 100, 2) + '% markup' : '–');
  $('wt').textContent = rs2(p * (1 + num('tax') / 100));
}
remember(['c', 'm', 't', 'tax'], calc);
}

{
const p = (n, d = 4) => Number.isFinite(n) ? fmt(n, Math.abs(n) < 1000 ? Math.min(d, (String(+n.toFixed(d)).split('.')[1] || '').length) : 2) : '–';
function calc() {
  $('r1').textContent = p(num('a1') * num('a2') / 100);
  $('r2').textContent = num('b2') ? p(num('b1') / num('b2') * 100) + '%' : '–';
  const ch = num('c1') ? (num('c2') - num('c1')) / Math.abs(num('c1')) * 100 : NaN;
  $('r3').textContent = Number.isFinite(ch) ? (ch > 0 ? '+' : '') + p(ch) + '% ' + (ch > 0 ? 'increase' : ch < 0 ? 'decrease' : '') : '–';
  const x = num('d1'), q = num('d2') / 100;
  $('r4').textContent = p(x * (1 + q)) + ' / ' + p(x * (1 - q));
}
remember(['a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'd1', 'd2'], calc);
}

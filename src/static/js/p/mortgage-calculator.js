{
$('f').addEventListener('submit', e => e.preventDefault());
const st = $('start');
if (!st.value) { const d = new Date(); d.setMonth(d.getMonth() + 1); st.value = d.toISOString().slice(0, 7); }
function schedule(P, r, n, pay, extra) {
  let bal = P, m = 0, interest = 0; const years = [];
  let yi = 0, yp = 0;
  while (bal > 0.005 && m < n) {
    const i = bal * r; let p = pay - i + extra;
    if (p > bal) p = bal;
    bal -= p; interest += i; yi += i; yp += p; m++;
    if (m % 12 === 0 || bal <= 0.005 || m === n) { years.push({ y: Math.ceil(m / 12), i: yi, p: yp, b: Math.max(bal, 0) }); yi = 0; yp = 0; }
  }
  return { months: m, interest, years };
}
function when(months) {
  const [y, mo] = (st.value || '').split('-').map(Number);
  if (!y) return fmt(Math.floor(months / 12)) + ' yr ' + (months % 12) + ' mo';
  const d = new Date(y, mo - 1 + months - 1, 1);
  return d.toLocaleString('en-US', { month: 'short', year: 'numeric' });
}
function calc() {
  const price = num('price'), dpv = num('dp');
  const down = Math.min(price, $('dpu').value === 'pct' ? price * dpv / 100 : dpv);
  const P = Math.max(0, price - down), r = num('rate') / 1200, n = +$('term').value * 12;
  const pi = P <= 0 ? 0 : r ? P * r * (1 + r) ** n / ((1 + r) ** n - 1) : P / n;
  const tax = price * num('tax') / 100 / 12, ins = num('ins') / 12, hoa = num('hoa');
  const needPmi = price > 0 && down / price < 0.2;
  const pmi = needPmi ? P * num('pmi') / 100 / 12 : 0;
  const base = schedule(P, r, n, pi, 0), ex = schedule(P, r, n, pi, num('extra'));
  // months until balance <= 78% of price (PMI drops off)
  let pmiMonths = 0;
  if (needPmi && pmi > 0) { let b = P; while (b > 0.78 * price && pmiMonths < n) { b -= pi - b * r + num('extra'); pmiMonths++; } }
  $('out').textContent = rs2(pi + tax + ins + pmi + hoa);
  $('pi').textContent = rs2(pi); $('mtax').textContent = rs2(tax); $('mins').textContent = rs2(ins);
  $('mpmi').textContent = rs2(pmi); $('mhoa').textContent = rs2(hoa);
  $('loan').textContent = rs(P); $('int').textContent = rs(ex.interest);
  $('end').textContent = when(ex.months) + (ex.months < base.months ? ' (' + fmt((base.months - ex.months) / 12, 1) + ' yr sooner)' : '');
  $('saved').textContent = rs(base.interest - ex.interest);
  $('pminote').textContent = needPmi && pmi > 0 ? 'Your down payment is ' + fmt(price ? down / price * 100 : 0, 1) + '% (' + rs(down) + '), so PMI is included. It stops after about ' + fmt(pmiMonths) + ' payments, when the balance falls to 78% of the price.' : 'Down payment: ' + rs(down) + '. No PMI, because the down payment is at least 20%.';
  $('bars').innerHTML = barRows(ex.years.filter((y, i, a) => y.y === 1 || y.y % 5 === 0 || i === a.length - 1).map(y => ({ label: 'Year ' + y.y, a: y.b, b: 0 })));
  $('tbl').tBodies[0].innerHTML = ex.years.map(y => `<tr><td>${y.y}</td><td>${rs(y.i)}</td><td>${rs(y.p)}</td><td>${rs(y.b)}</td></tr>`).join('');
}
remember(['price', 'dp', 'dpu', 'rate', 'term', 'start', 'tax', 'ins', 'pmi', 'hoa', 'extra'], calc);
['dpu', 'term', 'start'].forEach(id => $(id).addEventListener('change', calc));
}

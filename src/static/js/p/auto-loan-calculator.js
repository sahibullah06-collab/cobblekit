{
$('f').addEventListener('submit', e => e.preventDefault());
const pay = (A, r, n) => A <= 0 ? 0 : r ? A * r * (1 + r) ** n / ((1 + r) ** n - 1) : A / n;
function calc() {
  const price = num('price'), down = num('down'), trade = num('trade'), owed = num('owed'), r = num('rate') / 1200, n = +$('term').value;
  const taxBase = Math.max(0, $('taxtrade').checked ? price - trade : price);
  const stax = taxBase * num('tax') / 100, fees = num('fees'), roll = $('roll').checked;
  const A = Math.max(0, price - down - trade + owed + (roll ? stax + fees : 0));
  const m = pay(A, r, n), interest = m * n - A;
  const up = down + (roll ? 0 : stax + fees);
  $('out').textContent = rs2(m); $('fin').textContent = rs(A); $('int').textContent = rs(interest);
  $('stax').textContent = rs(stax); $('up').textContent = rs(up);
  $('tot').textContent = rs(price + stax + fees + owed - trade + interest);
  $('cmp').tBodies[0].innerHTML = [36, 48, 60, 72, 84].map(k => { const p = pay(A, r, k); return `<tr${k === n ? ' style="font-weight:700"' : ''}><td>${k} months</td><td>${rs2(p)}</td><td>${rs(p * k - A)}</td><td>${rs(p * k)}</td></tr>`; }).join('');
  $('neg').textContent = owed > trade ? 'You owe ' + rs(owed - trade) + ' more than the trade-in is worth. That negative equity is added to the new loan.' : '';
}
remember(['price', 'down', 'trade', 'owed', 'rate', 'term', 'tax', 'fees'], calc);
['term', 'taxtrade', 'roll'].forEach(id => $(id).addEventListener('change', calc));
}

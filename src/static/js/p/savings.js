{
const f = document.getElementById('f');
f.addEventListener('submit', e => e.preventDefault());
function calc() {
  const T = num('goal'), n = Math.round(num('years') * 12), cur = num('have'), r = num('rate') / 1200;
  if (n <= 0) return;
  const g = (1 + r) ** n;
  let P = r ? (T - cur * g) * r / (g - 1) : (T - cur) / n;
  const out = document.getElementById('out');
  if (P <= 0) { P = 0; out.textContent = 'Goal already covered'; } else out.textContent = rs(P);
  document.getElementById('put').textContent = rs(cur + P * n);
  document.getElementById('gain').textContent = rs(Math.max(T, cur * g) - cur - P * n);
  document.getElementById('months').textContent = fmt(n);
  const rows = [];
  let bal = cur, put = cur;
  for (let m = 1; m <= n; m++) {
    bal = bal * (1 + r) + P; put += P;
    if (m % 12 === 0 || m === n) rows.push({ label: 'Year ' + fmt(Math.ceil(m / 12)), a: put, b: bal - put });
  }
  document.getElementById('bars').innerHTML = barRows(rows.slice(-40));
}
remember(['goal', 'years', 'have', 'rate'], calc);
}

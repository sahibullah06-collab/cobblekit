{
document.getElementById('f').addEventListener('submit', e => e.preventDefault());
function calc() {
  const P = num('p'), r = num('rate') / 1200, n = Math.max(1, Math.round(num('years') * 12));
  const emi = r ? P * r * (1 + r) ** n / ((1 + r) ** n - 1) : P / n;
  document.getElementById('out').textContent = rs(emi);
  document.getElementById('int').textContent = rs(emi * n - P);
  document.getElementById('tot').textContent = rs(emi * n);
  document.getElementById('n').textContent = fmt(n);
  let bal = P; const rows = [];
  for (let m = 1; m <= n; m++) { bal = bal * (1 + r) - emi; if (m % 12 === 0 || m === n) rows.push({ label: 'Year ' + Math.ceil(m / 12), a: Math.max(bal, 0), b: 0 }); }
  document.getElementById('bars').innerHTML = barRows(rows);
}
remember(['p', 'rate', 'years'], calc);
}

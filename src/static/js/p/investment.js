{
document.getElementById('f').addEventListener('submit', e => e.preventDefault());
function sim(amt, years, r, step) {
  let bal = 0, put = 0, p = amt; const rows = [];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) { bal = (bal + p) * (1 + r); put += p; }
    rows.push({ label: 'Year ' + y, a: put, b: bal - put });
    p *= 1 + step;
  }
  return { bal, put, rows };
}
function calc() {
  const amt = num('amt'), years = Math.max(1, Math.round(num('years'))), r = num('rate') / 1200, step = num('step') / 100, late = Math.round(num('late'));
  const s = sim(amt, years, r, step);
  document.getElementById('out').textContent = rs(s.bal);
  document.getElementById('put').textContent = rs(s.put);
  document.getElementById('gain').textContent = rs(s.bal - s.put);
  const msg = document.getElementById('lateMsg');
  if (late > 0 && late < years) {
    const l = sim(amt, years - late, r, step);
    document.getElementById('lateV').textContent = rs(l.bal);
    msg.textContent = 'Starting ' + late + ' years later leaves you with ' + rs(s.bal - l.bal) + ' less, while you would invest only ' + rs(s.put - l.put) + ' less. Starting early is the real advantage.';
    msg.hidden = false;
  } else { document.getElementById('lateV').textContent = '–'; msg.hidden = true; }
  document.getElementById('bars').innerHTML = barRows(s.rows);
}
remember(['amt', 'years', 'rate', 'step', 'late'], calc);
}

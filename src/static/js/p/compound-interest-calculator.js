{
function calc() {
  const P = num('p'), M = num('m'), r = num('r') / 100, Y = Math.min(60, Math.max(1, Math.round(num('y')))), c = +$('c').value;
  const mr = (1 + r / c) ** (c / 12) - 1;
  let bal = P, dep = P; const rows = [];
  for (let mo = 1; mo <= Y * 12; mo++) { bal = bal * (1 + mr) + M; dep += M; if (mo % 12 === 0) rows.push({ label: 'Year ' + mo / 12, a: dep, b: bal - dep }); }
  $('out').textContent = rs(bal); $('dep').textContent = rs(dep); $('int').textContent = rs(bal - dep);
  $('eff').textContent = fmt(((1 + r / c) ** c - 1) * 100, 2) + '%';
  $('bars').innerHTML = barRows(rows);
}
remember(['p', 'm', 'r', 'y', 'c'], calc);
$('c').addEventListener('change', calc);
}

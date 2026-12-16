{
function calc() {
  const a = num('a'), r = num('r') / 100, y = Math.min(80, Math.max(1, Math.round(num('y')))), f = a * Math.pow(1 + r, y);
  $('out').textContent = rs(f); $('pw').textContent = rs(a / Math.pow(1 + r, y)); $('lost').textContent = fmt((1 - 1 / Math.pow(1 + r, y)) * 100, 1) + '%';
  const rows = []; const step = Math.max(1, Math.ceil(y / 15)); for (let i = step; i <= y; i += step) rows.push({ label: 'Year ' + i, a: a, b: a * Math.pow(1 + r, i) - a }); if (rows[rows.length - 1].label !== 'Year ' + y) rows.push({ label: 'Year ' + y, a: a, b: f - a });
  $('bars').innerHTML = barRows(rows);
}
remember(['a', 'r', 'y'], calc);
}

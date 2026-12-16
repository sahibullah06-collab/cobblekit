{
function calc() {
  const a = ($('t').value.match(/-?\d*\.?\d+(e-?\d+)?/gi) || []).map(Number).filter(Number.isFinite);
  if (!a.length) { ['out', 'med', 'mode', 'rng', 'sum', 'cnt', 'mm', 'sd'].forEach(i => $(i).textContent = '–'); return; }
  const n = a.length, s = a.reduce((x, y) => x + y, 0), m = s / n, b = [...a].sort((x, y) => x - y);
  const med = n % 2 ? b[(n - 1) / 2] : (b[n / 2 - 1] + b[n / 2]) / 2;
  const c = {}; a.forEach(x => c[x] = (c[x] || 0) + 1); const top = Math.max(...Object.values(c));
  const modes = top > 1 ? Object.keys(c).filter(k => c[k] === top) : [];
  const f = x => fmt(x, Number.isInteger(x) ? 0 : 4).replace(/\.?0+$/, '');
  $('out').textContent = f(m); $('med').textContent = f(med); $('mode').textContent = modes.length ? modes.slice(0, 5).join(', ') : 'None';
  $('rng').textContent = f(b[n - 1] - b[0]); $('sum').textContent = f(s); $('cnt').textContent = n; $('mm').textContent = f(b[0]) + ' / ' + f(b[n - 1]);
  $('sd').textContent = n > 1 ? f(Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (n - 1))) : '–';
}
remember(['t'], calc);
}

{
function calc() {
  const o = num('o'), t = num('t'), p = t ? o / t * 100 : NaN;
  $('out').textContent = Number.isFinite(p) ? fmt(p, 2) + '%' : '–';
  $('gr').textContent = !Number.isFinite(p) ? '–' : p >= 80 ? 'A+' : p >= 70 ? 'A' : p >= 60 ? 'B' : p >= 50 ? 'C' : p >= 40 ? 'D' : 'F (fail)';
  const nd = Math.ceil(num('tg') / 100 * t - 1e-9); $('need').textContent = t ? fmt(nd) + (o >= nd ? ' (reached)' : ' (' + fmt(nd - o) + ' more)') : '–';
  $('cg').textContent = Number.isFinite(p) ? Math.min(4, Math.max(0, p / 25)).toFixed(2) : '–';
}
remember(['o', 't', 'tg'], calc);
}

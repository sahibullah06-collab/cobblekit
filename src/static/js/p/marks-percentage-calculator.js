{
const PM = [[93, 'A', 4], [90, 'A−', 3.7], [87, 'B+', 3.3], [83, 'B', 3], [80, 'B−', 2.7], [77, 'C+', 2.3], [73, 'C', 2], [70, 'C−', 1.7], [67, 'D+', 1.3], [63, 'D', 1], [60, 'D−', 0.7], [0, 'F', 0]];
const US = [[90, 'A', 4], [80, 'B', 3], [70, 'C', 2], [60, 'D', 1], [0, 'F', 0]];
function calc() {
  const o = num('o'), t = num('t'), p = t ? o / t * 100 : NaN;
  $('out').textContent = Number.isFinite(p) ? fmt(p, 1) + '%' : '–';
  const g = Number.isFinite(p) ? ($('sc').value === 'us' ? US : PM).find(x => p >= x[0] - 1e-9) : null;
  $('gr').textContent = g ? g[1] : '–'; $('cg').textContent = g ? g[2].toFixed(1) : '–';
  $('miss').textContent = t ? fmt(Math.max(0, t - o), 1) : '–';
  const nd = Math.ceil(num('tg') / 100 * t - 1e-9); $('need').textContent = t ? fmt(nd) + (o >= nd ? ' (reached)' : ' (' + fmt(nd - o, 1) + ' more)') : '–';
}
remember(['o', 't', 'sc', 'tg'], calc);
$('sc').addEventListener('change', calc);
}

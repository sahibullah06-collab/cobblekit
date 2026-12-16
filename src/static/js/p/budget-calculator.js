{
function calc() {
  const I = num('inc'), n = num('n'), w = num('w'), s = num('s'), t = n + w + s;
  $('out').textContent = rs(I * s / 100); $('nd').textContent = rs(I * n / 100); $('wt').textContent = rs(I * w / 100); $('yr').textContent = rs(I * s / 100 * 12);
  $('split').innerHTML = t ? '<i style="flex:' + n + ';background:#2563eb">Needs</i><i style="flex:' + w + ';background:#f59e0b">Wants</i><i style="flex:' + s + ';background:#16a34a">Savings</i>' : '';
  $('msg').textContent = Math.round(t) !== 100 ? 'Your percentages add up to ' + t + '%, not 100%.' : '';
}
remember(['inc', 'n', 'w', 's'], calc);
}

{
function calc() {
  const p = num('p'), d1 = Math.min(100, num('d')) / 100, d2 = Math.min(100, num('d2')) / 100, after = p * (1 - d1) * (1 - d2), tot = after * (1 + num('tax') / 100);
  $('out').textContent = rs(tot); $('save').textContent = rs(p - after); $('eff').textContent = fmt(p ? (1 - after / p) * 100 : 0, 1) + '%'; $('pre').textContent = rs(after);
}
remember(['p', 'd', 'd2', 'tax'], calc);
}

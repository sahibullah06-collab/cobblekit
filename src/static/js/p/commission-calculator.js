{
function calc() {
  const s = num('s'), t = num('t'), r = num('r') / 100, r2 = num('r2') / 100, c = t > 0 && s > t ? t * r + (s - t) * r2 : s * r;
  $('out').textContent = rs(c); $('eff').textContent = s ? fmt(c / s * 100, 2) + '%' : '–'; $('tot').textContent = rs(c + num('base'));
}
remember(['s', 'r', 't', 'r2', 'base'], calc);
}

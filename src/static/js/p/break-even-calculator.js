{
function calc() {
  const fc = num('fc'), p = num('p'), v = num('vc'), cm = p - v;
  if (cm <= 0) { $('out').textContent = 'Never'; $('bs').textContent = '–'; $('tu').textContent = '–'; $('cm').textContent = rs2(cm); $('cr').textContent = 'Price must be above unit cost'; return; }
  const u = Math.ceil(fc / cm);
  $('out').textContent = fmt(u) + ' units'; $('bs').textContent = rs(u * p); $('cm').textContent = rs2(cm); $('tu').textContent = fmt(Math.ceil((fc + num('tp')) / cm)) + ' units'; $('cr').textContent = fmt(cm / p * 100, 1) + '%';
}
remember(['fc', 'p', 'vc', 'tp'], calc);
}

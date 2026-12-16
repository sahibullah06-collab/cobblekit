{
function calc() {
  const c = num('c'), p = num('p'), q = Math.max(1, Math.round(num('q'))), pr = p - c;
  $('out').textContent = p ? fmt(pr / p * 100, 2) + '%' : '–'; $('pr').textContent = rs2(pr); $('mu').textContent = c ? fmt(pr / c * 100, 2) + '%' : '–'; $('tp').textContent = rs(pr * q); $('rev').textContent = rs(p * q);
}
remember(['c', 'p', 'q'], calc);
}

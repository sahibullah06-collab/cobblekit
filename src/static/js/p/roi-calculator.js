{
function calc() {
  const a = num('a'), b = num('b'), y = num('y');
  $('out').textContent = a ? fmt((b - a) / a * 100, 2) + '%' : '–'; $('g').textContent = rs(b - a);
  $('ann').textContent = a && y > 0 && b >= 0 ? fmt((Math.pow(b / a, 1 / y) - 1) * 100, 2) + '% a year' : '–';
  $('x').textContent = a ? fmt(b / a, 2) + '×' : '–';
}
remember(['a', 'b', 'y'], calc);
}

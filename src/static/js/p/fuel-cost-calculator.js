{
function calc() {
  const d = num('d') * ($('rt').checked ? 2 : 1), e = Math.max(0.1, num('e')), l = d / e, c = l * num('p');
  $('out').textContent = rs(c); $('l').textContent = fmt(l, 1) + ' litres'; $('pp').textContent = rs(c / Math.max(1, Math.round(num('n')))); $('pk').textContent = rs2(d ? c / d : 0);
}
remember(['d', 'e', 'p', 'n'], calc); $('rt').addEventListener('change', calc);
}

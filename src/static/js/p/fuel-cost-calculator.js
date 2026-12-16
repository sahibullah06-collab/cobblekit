{
const U = {
  us: ['Distance (miles)', 'Fuel economy (miles per gallon)', 'Fuel price per gallon', 'gallons', 'Cost per mile'],
  uk: ['Distance (miles)', 'Fuel economy (UK miles per gallon)', 'Fuel price per litre', 'litres', 'Cost per mile'],
  l100: ['Distance (km)', 'Fuel use (litres per 100 km)', 'Fuel price per litre', 'litres', 'Cost per km'],
  kml: ['Distance (km)', 'Fuel economy (km per litre)', 'Fuel price per litre', 'litres', 'Cost per km']
};
function calc() {
  const u = $('u').value, L = U[u] || U.us;
  $('dl').textContent = L[0]; $('el').textContent = L[1]; $('pl').innerHTML = esc(L[2]) + ' (<span class="cur">' + esc(curSym()) + '</span>)'; $('pkl').textContent = L[4];
  const d = num('d') * ($('rt').checked ? 2 : 1), e = Math.max(0.01, num('e'));
  const fuel = u === 'us' ? d / e : u === 'uk' ? d / e * 4.54609 : u === 'l100' ? d * e / 100 : d / e;
  const c = fuel * num('p');
  $('out').textContent = rs2(c); $('l').textContent = fmt(fuel, 1) + ' ' + L[3];
  $('pp').textContent = rs2(c / Math.max(1, Math.round(num('n')))); $('pk').textContent = rs2(d ? c / d : 0);
}
remember(['u', 'd', 'e', 'p', 'n'], calc);
$('u').addEventListener('change', calc); $('rt').addEventListener('change', calc);
}

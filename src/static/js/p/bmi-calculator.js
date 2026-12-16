{
function calc() {
  const met = $('u').value === 'm'; $('um').hidden = !met; $('ui').hidden = met;
  const kg = met ? num('kg') : num('lb') * 0.45359237, m = met ? num('cm') / 100 : (num('ft') * 12 + num('inch')) * 0.0254;
  if (kg <= 0 || m <= 0) { $('out').textContent = '–'; return; }
  const b = kg / (m * m);
  $('out').textContent = fmt(b, 1);
  $('cat').textContent = b < 18.5 ? 'Underweight' : b < 25 ? 'Healthy weight' : b < 30 ? 'Overweight' : 'Obese';
  const lo = 18.5 * m * m, hi = 24.9 * m * m;
  $('rng').textContent = met ? fmt(lo, 1) + ' – ' + fmt(hi, 1) + ' kg' : fmt(lo / 0.45359237, 0) + ' – ' + fmt(hi / 0.45359237, 0) + ' lb';
  $('mark').style.left = Math.min(100, Math.max(0, (b - 0) / 40 * 100)) + '%';
}
remember(['u', 'kg', 'cm', 'lb', 'ft', 'inch'], calc);
$('u').addEventListener('change', calc);
}

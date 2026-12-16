{
function calc() {
  const imp = $('u').value === 'i'; $('ui').hidden = !imp; $('um').hidden = imp;
  const kg = imp ? num('lb') * 0.45359237 : num('kg'), cm = imp ? (num('ft') * 12 + num('inch')) * 2.54 : num('cm');
  const male = $('sex').value === 'm';
  const b = 10 * kg + 6.25 * cm - 5 * num('age') + (male ? 5 : -161), t = b * +$('act').value;
  const k = v => fmt(Math.round(v / 10) * 10) + ' kcal';
  const d1 = imp ? 500 : 550, d2 = imp ? 1000 : 1100;
  $('l1').textContent = imp ? 'Lose 1 lb a week' : 'Lose 0.5 kg a week'; $('l2').textContent = imp ? 'Lose 2 lb a week' : 'Lose 1 kg a week'; $('g1').textContent = imp ? 'Gain 1 lb a week' : 'Gain 0.5 kg a week';
  const min = male ? 1500 : 1200;
  $('out').textContent = k(t); $('bmr').textContent = k(b); $('lose').textContent = k(Math.max(t - d1, min)); $('lose2').textContent = k(Math.max(t - d2, min)); $('gain').textContent = k(t + d1);
  $('warn').textContent = t - d2 < min ? 'The weight-loss targets are capped at ' + fmt(min) + ' kcal, the usual safe minimum without medical supervision.' : '';
}
remember(['u', 'sex', 'age', 'lb', 'ft', 'inch', 'kg', 'cm', 'act'], calc);
['u', 'sex', 'act'].forEach(id => $(id).addEventListener('change', calc));
}

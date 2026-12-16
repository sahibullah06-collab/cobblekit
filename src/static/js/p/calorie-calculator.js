{
function calc() {
  const b = 10 * num('kg') + 6.25 * num('cm') - 5 * num('age') + ($('sex').value === 'm' ? 5 : -161), t = b * +$('act').value, k = v => fmt(Math.round(v / 10) * 10) + ' kcal';
  $('out').textContent = k(t); $('bmr').textContent = k(b); $('lose').textContent = k(t - 500); $('lose2').textContent = k(t - 1000); $('gain').textContent = k(t + 500);
}
remember(['sex', 'age', 'kg', 'cm', 'act'], calc);
}

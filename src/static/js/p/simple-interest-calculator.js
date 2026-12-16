{
function calc() {
  const P = num('p'), r = num('r') / 100, u = $('u').value, yrs = u === 'y' ? num('t') : u === 'm' ? num('t') / 12 : num('t') / 365;
  const I = P * r * yrs;
  $('out').textContent = rs(I); $('tot').textContent = rs(P + I); $('py').textContent = rs(P * r); $('pm').textContent = rs(P * r / 12);
}
remember(['p', 'r', 't', 'u'], calc);
$('u').addEventListener('change', calc);
}

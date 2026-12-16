{
function calc() {
  const B = num('b'), r = num('r') / 1200, P = num('p'), M = Math.round(num('m'));
  $('need').textContent = M > 0 ? rs(r ? B * r / (1 - Math.pow(1 + r, -M)) : B / M) + ' a month' : '–';
  if (B <= 0) { $('out').textContent = 'Paid off'; return; }
  if (P <= B * r) { $('out').textContent = 'Never'; $('int').textContent = '–'; $('tot').textContent = '–'; $('msg').textContent = 'Your payment does not cover the monthly interest of ' + rs(B * r) + ', so the balance never goes down.'; return; }
  let bal = B, n = 0, i = 0; while (bal > 0.005 && n < 1200) { const it = bal * r; i += it; bal = bal + it - P; n++; }
  $('out').textContent = (n >= 12 ? Math.floor(n / 12) + ' yr ' : '') + n % 12 + ' mo'; $('int').textContent = rs(i); $('tot').textContent = rs(B + i); $('msg').textContent = 'That is ' + n + ' monthly payments.';
}
remember(['b', 'r', 'p', 'm'], calc);
}

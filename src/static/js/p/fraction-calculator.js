{
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const rd = k => { const w = Math.round(num('w' + k)), n = Math.round(num('n' + k)), d = Math.round(num('d' + k)); if (!d) return null; const s = w < 0 ? -1 : 1; return [w * d + s * n, d]; };
function calc() {
  const a = rd(1), b = rd(2), op = $('op').value; $('msg').textContent = '';
  if (!a || !b) { $('out').textContent = '–'; $('msg').textContent = 'A denominator (bottom number) cannot be 0.'; return; }
  let [n, d] = op === '+' ? [a[0] * b[1] + b[0] * a[1], a[1] * b[1]] : op === '-' ? [a[0] * b[1] - b[0] * a[1], a[1] * b[1]] : op === '*' ? [a[0] * b[0], a[1] * b[1]] : [a[0] * b[1], a[1] * b[0]];
  if (!d) { $('out').textContent = '–'; $('msg').textContent = 'You cannot divide by zero.'; return; }
  if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); n /= g; d /= g;
  $('out').textContent = d === 1 ? String(n) : n + '/' + d;
  const w = Math.trunc(n / d), r = Math.abs(n % d); $('mx').textContent = d === 1 ? String(n) : w ? w + ' ' + r + '/' + d : n + '/' + d;
  $('dec').textContent = +(n / d).toFixed(6) + ''; $('pc').textContent = +(n / d * 100).toFixed(4) + '%';
}
remember(['w1', 'n1', 'd1', 'op', 'w2', 'n2', 'd2'], calc);
}

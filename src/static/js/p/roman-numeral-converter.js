{
const V = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const toR = n => { let s = ''; for (const [v, r] of V) while (n >= v) { s += r; n -= v; } return s; };
const fromR = s => { let i = 0, n = 0; for (const [v, r] of V) while (s.startsWith(r, i)) { n += v; i += r.length; } return i === s.length && s && toR(n) === s ? n : null; };
$('n').addEventListener('input', () => { const n = Math.round(num('n')); if (n < 1 || n > 3999) { $('out').textContent = '–'; $('chk').textContent = 'Use 1 to 3999'; return; } $('r').value = toR(n); $('out').textContent = toR(n); $('chk').textContent = n + ' = ' + toR(n); });
$('r').addEventListener('input', () => { const s = $('r').value.toUpperCase().trim(), n = fromR(s); if (n == null) { $('out').textContent = '–'; $('chk').textContent = s ? 'Not a valid Roman numeral' : ''; return; } $('n').value = n; $('out').textContent = fmt(n); $('chk').textContent = s + ' = ' + n; });
$('n').dispatchEvent(new Event('input'));
}

{
const K = ['C', '(', ')', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '%', '=', '√', '^', '⌫', 'ANS'];
$('keys').innerHTML = K.map(k => '<button type="button" class="' + (/[0-9.]/.test(k) ? 'alt' : k === '=' ? '' : 'op') + '">' + k + '</button>').join('');
let ans = 0;
function evaluate(src) {
  const s = src.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/ANS/g, '(' + ans + ')').replace(/\s/g, ''); let i = 0;
  const peek = () => s[i], eat = c => s[i] === c && ++i;
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') v = s[i++] === '+' ? v + term() : v - term(); return v; }
  function term() { let v = pow(); while (peek() === '*' || peek() === '/') v = s[i++] === '*' ? v * pow() : v / pow(); return v; }
  function pow() { const b = unary(); return eat('^') ? Math.pow(b, pow()) : b; }
  function unary() { if (eat('-')) return -unary(); if (eat('+')) return unary(); if (eat('√')) return Math.sqrt(unary()); return post(); }
  function post() { let v = atom(); while (eat('%')) v /= 100; return v; }
  function atom() { if (eat('(')) { const v = expr(); if (!eat(')')) throw 0; return v; } const m = s.slice(i).match(/^\d*\.?\d+(e[+-]?\d+)?/i); if (!m) throw 0; i += m[0].length; return parseFloat(m[0]); }
  const v = expr(); if (i < s.length) throw 0; return v;
}
const show = v => !Number.isFinite(v) ? 'Error' : Math.abs(v) >= 1e15 || (v && Math.abs(v) < 1e-9) ? v.toExponential(8) : String(+v.toPrecision(12));
function live() { try { $('res').textContent = $('d').value ? show(evaluate($('d').value)) : '0'; } catch (e) { $('res').textContent = '…'; } }
function enter() { try { const v = evaluate($('d').value); if (!Number.isFinite(v)) throw 0; $('hist').insertAdjacentHTML('afterbegin', '<li>' + esc($('d').value) + ' = ' + show(v) + '</li>'); ans = v; $('d').value = show(v); live(); } catch (e) { $('res').textContent = 'Error'; } }
$('keys').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.textContent, d = $('d');
  if (k === 'C') d.value = ''; else if (k === '⌫') d.value = d.value.slice(0, -1); else if (k === '=') return enter(); else d.value += k; live(); d.focus(); });
$('d').addEventListener('input', live); $('d').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); enter(); } if (e.key === 'Escape') { $('d').value = ''; live(); } });
}

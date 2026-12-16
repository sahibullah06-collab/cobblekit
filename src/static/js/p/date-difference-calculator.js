{
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const t = new Date();
if (!$('a').value) $('a').value = iso(t);
if (!$('b').value) $('b').value = iso(new Date(t.getFullYear(), 11, 31));
function calc() {
  if (!$('a').value || !$('b').value) return;
  let a = pd($('a').value), b = pd($('b').value), sign = 1;
  if (b < a) { [a, b] = [b, a]; sign = -1; }
  let days = Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
  if ($('inc').checked) days++;
  $('out').textContent = (sign < 0 ? '-' : '') + fmt(days) + ' day' + (days === 1 ? '' : 's');
  $('wk').textContent = Math.floor(days / 7) + ' weeks, ' + days % 7 + ' days';
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate() + ($('inc').checked ? 1 : 0);
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  $('ym').textContent = y + 'y ' + m + 'm ' + d + 'd';
  let wd = 0; const full = Math.floor(days / 7); wd = full * 5;
  for (let i = 0; i < days % 7; i++) { const dd = (a.getDay() + full * 7 + i) % 7; if (dd && dd < 6) wd++; }
  $('wd').textContent = fmt(wd); $('hr').textContent = fmt(days * 24);
  const s = pd($('a').value); s.setDate(s.getDate() + Math.round(num('ad')));
  $('add').textContent = s.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
}
remember(['a', 'b', 'ad'], calc);
$('inc').addEventListener('change', calc);
}

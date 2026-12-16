{
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const DAY = 864e5;
if (!$('on').value) { const t = new Date(); $('on').value = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); }
function calc() {
  if (!$('dob').value || !$('on').value) return;
  const a = pd($('dob').value), b = pd($('on').value);
  if (b < a) { $('out').textContent = 'Date of birth is after the chosen date'; return; }
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if (m < 0) { y--; m += 12; }
  $('out').textContent = y + ' years, ' + m + ' months, ' + d + ' days';
  const days = Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / DAY);
  $('m').textContent = fmt(y * 12 + m); $('w').textContent = fmt(Math.floor(days / 7)); $('d').textContent = fmt(days);
  let nb = new Date(b.getFullYear(), a.getMonth(), a.getDate()); if (nb <= b) nb = new Date(b.getFullYear() + 1, a.getMonth(), a.getDate());
  const left = Math.round((Date.UTC(nb.getFullYear(), nb.getMonth(), nb.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / DAY);
  $('nb').textContent = left + ' day' + (left === 1 ? '' : 's');
  $('wd').textContent = a.toLocaleDateString('en-US', { weekday: 'long' });
}
remember(['dob', 'on'], calc);
}

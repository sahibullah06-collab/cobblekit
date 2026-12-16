{
const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
if (!$('d').value) { const t = new Date(); t.setDate(t.getDate() - 70); $('d').value = t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0'); }
function calc() {
  if (!$('d').value) return; const base = pd($('d').value), lmp = new Date(base);
  if ($('m').value === 'con') lmp.setDate(lmp.getDate() - 14); else lmp.setDate(lmp.getDate() + Math.round(num('cyc')) - 28);
  const due = new Date(lmp); due.setDate(due.getDate() + 280); const today = new Date(); today.setHours(0, 0, 0, 0);
  const days = Math.round((today - lmp) / 864e5), left = Math.round((due - today) / 864e5);
  $('out').textContent = due.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  $('wk').textContent = days < 0 ? '–' : days > 300 ? 'Past due date' : Math.floor(days / 7) + ' weeks ' + days % 7 + ' days';
  $('tri').textContent = days < 0 || days > 300 ? '–' : days < 98 ? 'First' : days < 196 ? 'Second' : 'Third';
  $('left').textContent = left >= 0 ? fmt(left) : '–';
}
remember(['m', 'd', 'cyc'], calc);
}

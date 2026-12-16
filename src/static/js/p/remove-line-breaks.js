{
function run() {
  let s = $('t').value.replace(/\r\n?/g, '\n');
  const m = document.querySelector('input[name=m]:checked').value, before = (s.match(/\n/g) || []).length;
  if (m === 'space') s = s.replace(/[ \t]*\n[ \t]*/g, ' ');
  else if (m === 'none') s = s.replace(/\n/g, '');
  else s = s.split(/\n[ \t]*\n+/).map(p => p.replace(/[ \t]*\n[ \t]*/g, ' ')).join('\n\n');
  if ($('sp').checked) s = s.replace(/[ \t]{2,}/g, ' ').replace(/^[ \t]+|[ \t]+$/gm, '');
  $('o').value = s;
  $('stat').textContent = before ? (before - (s.match(/\n/g) || []).length) + ' line breaks removed.' : '';
}
['t', 'sp'].forEach(id => $(id).addEventListener('input', run));
document.querySelectorAll('input[name=m]').forEach(r => r.addEventListener('change', run));
copyBtn('copy', 'o');
}

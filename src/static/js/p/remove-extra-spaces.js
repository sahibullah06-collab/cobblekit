{
function run() {
  let s = $('t').value.replace(/\r\n?/g, '\n'); const before = s.length;
  if ($('tb').checked) s = s.replace(/\t/g, ' ');
  if ($('d').checked) s = s.replace(/[ \u00a0]{2,}/g, ' ');
  if ($('e').checked) s = s.replace(/^[ \t\u00a0]+|[ \t\u00a0]+$/gm, '');
  if ($('all').checked) s = s.split('\n').filter(l => l.trim()).join('\n'); else if ($('b').checked) s = s.replace(/\n\s*\n\s*\n+/g, '\n\n');
  $('o').value = s.trim(); $('stat').textContent = before ? (before - $('o').value.length) + ' characters removed.' : '';
}
['t', 'd', 'e', 'b', 'tb', 'all'].forEach(id => $(id).addEventListener('input', run));
copyBtn('copy', 'o');
}

{
$('go').onclick = () => {
  const seen = new Set(), out = []; let removed = 0;
  for (const l of $('t').value.split(/\r?\n/)) {
    const v = $('trim').checked ? l.trim() : l;
    if (!v.trim()) { if ($('empty').checked) { removed++; continue; } out.push(v); continue; }
    const k = $('ic').checked ? v.toLowerCase() : v;
    if (seen.has(k)) { removed++; continue; }
    seen.add(k); out.push(v);
  }
  $('o').value = out.join('\n');
  showMsg('msg', removed + ' line' + (removed === 1 ? '' : 's') + ' removed, ' + out.length + ' kept.');
};
copyBtn('copy', 'o');
}

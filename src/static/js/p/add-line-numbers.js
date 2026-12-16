{
function run() {
  const L = $('t').value.split(/\r?\n/), st = Math.round(num('s')), sk = $('sk').checked, total = L.filter(l => !sk || l.trim()).length, w = String(st + total - 1).length;
  let k = st; $('o').value = L.map(l => { if (sk && !l.trim()) return l; let n = String(k++); if ($('p').value === '1') n = n.padStart(w, '0'); return $('f').value.replace('{n}', n) + l; }).join('\n');
}
['t', 'f', 's', 'p', 'sk'].forEach(id => $(id).addEventListener('input', run));
copyBtn('copy', 'o'); run();
}

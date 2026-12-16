{
function parseCSV(s, d) {
  const rows = [[]]; let f = '', q = false;
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"' && f === '') q = true; else if (c === d) { rows[rows.length - 1].push(f); f = ''; } else if (c === '\n' || c === '\r') { if (c === '\r' && s[i + 1] === '\n') i++; rows[rows.length - 1].push(f); f = ''; rows.push([]); } else f += c; }
  rows[rows.length - 1].push(f); return rows.filter(r => r.length > 1 || r[0] !== '');
}
$('go').onclick = () => {
  const s = $('t').value; let d = $('d').value; if (d === 'auto') { const l = s.split('\n')[0]; d = [',', ';', '\t'].sort((a, b) => l.split(b).length - l.split(a).length)[0]; }
  const rows = parseCSV(s, d), cv = v => $('numc').checked && /^-?(0|[1-9]\d*)(\.\d+)?$/.test(v.trim()) ? +v : v;
  if (!rows.length) return showMsg('msg', 'Paste some CSV first.', true);
  const out = $('mode').value === 'arr' ? rows.map(r => r.map(cv)) : rows.slice(1).map(r => Object.fromEntries(rows[0].map((h, i) => [h.trim() || 'column' + (i + 1), cv(r[i] ?? '')])));
  $('o').value = JSON.stringify(out, null, 2); showMsg('msg', ($('mode').value === 'arr' ? rows.length : rows.length - 1) + ' rows converted.');
};
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob([$('o').value], { type: 'application/json' }), 'data.json');
$('go').click();
}

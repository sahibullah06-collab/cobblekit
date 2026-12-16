{
const flat = (o, p = '', r = {}) => { for (const k in o) { const v = o[k], key = p ? p + '.' + k : k; if (v && typeof v === 'object' && !Array.isArray(v) && $('flat').checked) flat(v, key, r); else r[key] = v; } return r; };
$('go').onclick = () => {
  let data; try { data = JSON.parse($('t').value); } catch (e) { return showMsg('msg', 'Not valid JSON: ' + e.message, true); }
  if (!Array.isArray(data)) data = Array.isArray(Object.values(data)[0]) ? Object.values(data)[0] : [data];
  const rows = data.map(r => r && typeof r === 'object' ? flat(r) : { value: r }), cols = [...new Set(rows.flatMap(Object.keys))], d = $('d').value;
  const cell = v => { if (v == null) return ''; if (typeof v === 'object') v = JSON.stringify(v); v = String(v); return /["\n\r]/.test(v) || v.includes(d) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  $('o').value = [cols.map(cell).join(d), ...rows.map(r => cols.map(c => cell(r[c])).join(d))].join('\r\n');
  showMsg('msg', rows.length + ' rows and ' + cols.length + ' columns.');
};
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob(['\ufeff' + $('o').value], { type: 'text/csv;charset=utf-8' }), 'data.csv');
$('go').click();
}

{
const sortKeys = v => Array.isArray(v) ? v.map(sortKeys) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map(k => [k, sortKeys(v[k])])) : v;
function run(ind) {
  const s = $('t').value; if (!s.trim()) return showMsg('msg', 'Paste some JSON first.', true);
  try {
    let v = JSON.parse(s); if ($('sort').checked) v = sortKeys(v);
    $('o').value = ind === '0' ? JSON.stringify(v) : JSON.stringify(v, null, ind === 't' ? '\t' : +ind);
    showMsg('msg', 'Valid JSON. ' + sizeText(new Blob([$('o').value]).size) + '.');
  } catch (e) {
    const m = e.message.match(/position (\d+)/); let where = '';
    if (m && !/line \d/.test(e.message)) { const p = +m[1], b = s.slice(0, p); where = ' (line ' + b.split('\n').length + ', column ' + (p - b.lastIndexOf('\n')) + ')'; }
    showMsg('msg', 'Not valid JSON: ' + e.message + where, true);
  }
}
document.querySelectorAll('[data-i]').forEach(b => b.onclick = () => run(b.dataset.i));
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob([$('o').value || $('t').value], { type: 'application/json' }), 'data.json');
}

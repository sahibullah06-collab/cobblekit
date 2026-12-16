{
function run() {
  let r; try { r = new RegExp($('re').value, ($('fl').value.replace(/[^dgimsuy]/g, '') + ($('fl').value.includes('g') ? '' : 'g')).split('').filter((c, i, a) => a.indexOf(c) === i).join('')); } catch (e) { showMsg('msg', 'Pattern error: ' + e.message, true); $('hl').textContent = $('t').value; return; }
  const t = $('t').value, ms = []; let m, guard = 0;
  while ((m = r.exec(t)) && guard++ < 5000) { ms.push(m); if (m[0] === '') r.lastIndex++; }
  let html = '', last = 0; ms.forEach(m => { html += esc(t.slice(last, m.index)) + '<mark>' + esc(m[0]) + '</mark>'; last = m.index + m[0].length; }); $('hl').innerHTML = html + esc(t.slice(last));
  $('list').innerHTML = ms.slice(0, 200).map((m, i) => (i + 1) + '. "' + esc(m[0]) + '" at ' + m.index + (m.length > 1 ? ' — groups: ' + m.slice(1).map(g => '"' + esc(g ?? '') + '"').join(', ') : '')).join('<br>');
  showMsg('msg', ms.length + ' match' + (ms.length === 1 ? '' : 'es') + '.');
  try { $('ro').value = $('rp').value ? t.replace(new RegExp($('re').value, $('fl').value.replace(/[^dgimsuy]/g, '')), $('rp').value) : ''; } catch (e) {}
}
['re', 'fl', 't', 'rp'].forEach(id => $(id).addEventListener('input', run)); run();
}

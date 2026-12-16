{
const msg = document.getElementById('msg');
let book = null, fname = 'sheet';
const rowsOf = i => (book.sheets[i] || []).filter(r => r.some(c => String(c).trim()));
function show() {
  const rows = rowsOf(+document.getElementById('sheet').value);
  document.getElementById('tbl').innerHTML = rows.slice(0, 200).map((r, i) => '<tr>' + r.map(c => (i === 0 && document.getElementById('head').checked ? '<th>' : '<td>') + esc(c) + '</td>').join('') + '</tr>').join('') || '<tr><td>This sheet is empty</td></tr>';
}
async function open(file) {
  fname = file.name.replace(/\.[^.]+$/, '');
  document.getElementById('ui').hidden = true;
  msg.innerHTML = '<p class="msg">Reading ' + esc(file.name) + ' (' + sizeText(file.size) + ')…</p>';
  jobStart('drop');
  try {
    book = await readSheetInWorker(file);
    document.getElementById('sheet').innerHTML = book.names.map((n, i) => '<option value="' + i + '">' + esc(n) + '</option>').join('');
    const big = book.sheets.some(s => s.length >= 20000);
    msg.innerHTML = big ? '<p class="msg">Only the first 20,000 rows of each sheet are used.</p>' : '';
    document.getElementById('ui').hidden = false;
    show();
  } catch (e) { book = null; msg.innerHTML = '<p class="msg err">' + (e.name === 'Cancel' ? 'Cancelled.' : e.ck ? esc(e.message) : 'This file could not be opened. ' + esc(e.message)) + '</p>'; }
  jobEnd();
}
dropZone(document.getElementById('drop'), 'xlsx', open);
document.getElementById('sheet').onchange = show;
document.getElementById('head').onchange = show;
document.getElementById('dl').onclick = () => {
  const sel = document.getElementById('sheet'), rows = rowsOf(+sel.value);
  const width = Math.max(...rows.map(r => r.length), 1);
  const norm = rows.map(r => Array.from({ length: width }, (_, i) => String(r[i] ?? '')));
  const hasHead = document.getElementById('head').checked;
  const doc = new jspdf.jsPDF({ orientation: document.getElementById('orient').value, format: document.getElementById('size').value, unit: 'pt' });
  doc.setFontSize(12);
  doc.text(sel.options[sel.selectedIndex].text, 30, 30);
  doc.autoTable({ head: hasHead ? [norm[0]] : undefined, body: hasHead ? norm.slice(1) : norm, startY: 42, margin: 30, styles: { fontSize: width > 10 ? 7 : 9, cellPadding: 3, overflow: 'linebreak' }, headStyles: { fillColor: [11, 12, 13] }, alternateRowStyles: { fillColor: [238, 241, 243] } });
  saveBlob(doc.output('blob'), fname + '.pdf');
};
}

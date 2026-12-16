{
const msg = document.getElementById('msg');
let pages = [], fname = 'converted';
const toVal = s => /^-?[\d,]+(\.\d+)?$/.test(s) && /\d/.test(s) ? parseFloat(s.replace(/,/g, '')) : s;
function pageRows(items) {
  const it = items.filter(i => i.str && i.str.trim()).map(i => ({ s: i.str, x: i.transform[4], y: i.transform[5], w: i.width, h: Math.abs(i.transform[3]) || i.height || 10 }));
  it.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  for (const i of it) {
    const l = lines[lines.length - 1];
    if (l && Math.abs(l.y - i.y) <= Math.max(2, i.h * 0.45)) l.items.push(i); else lines.push({ y: i.y, items: [i] });
  }
  const rows = lines.map(l => {
    l.items.sort((a, b) => a.x - b.x);
    const cells = [];
    for (const i of l.items) {
      const c = cells[cells.length - 1];
      const gap = c ? i.x - c.end : 1e9;
      if (c && gap < i.h * 0.9) { c.s += (gap > i.h * 0.15 ? ' ' : '') + i.s; c.end = i.x + i.w; }
      else cells.push({ x: i.x, end: i.x + i.w, s: i.s });
    }
    return cells;
  });
  // column starts: cluster x positions
  const xs = rows.filter(r => r.length > 1).flat().map(c => c.x).sort((a, b) => a - b);
  const cols = [];
  for (const x of xs) if (!cols.length || x - cols[cols.length - 1].last > 12) cols.push({ min: x, last: x }); else cols[cols.length - 1].last = x;
  const width = Math.max(cols.length, 1);
  return rows.map(cells => {
    if (cells.length === 1) return [cells[0].s.trim()].concat(Array(width - 1).fill(''));
    const out = [];
    for (const c of cells) {
      let k = 0;
      for (let j = 0; j < cols.length; j++) if (cols[j].min <= c.x + 6) k = j;
      out[k] = out[k] == null ? c.s.trim() : out[k] + ' ' + c.s.trim();
    }
    return Array.from({ length: width }, (_, j) => toVal(out[j] ?? ''));
  });
}
function show(i) {
  const rows = i === 'all' ? pages.flat() : pages[i];
  const head = rows.slice(0, 300);
  document.getElementById('tbl').innerHTML = head.length ? head.map(r => '<tr>' + r.map(c => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') : '<tr><td>No text found on this page</td></tr>';
}
async function open(file) {
  fname = file.name.replace(/\.pdf$/i, '');
  document.getElementById('ui').hidden = true;
  jobStart('drop');
  try {
    const doc = await openPdf(file);
    pages = [];
    for (let p = 1; p <= doc.numPages; p++) { jobCheck();
      msg.innerHTML = '<p class="msg">Reading page ' + p + ' of ' + doc.numPages + '…</p>';
      pages.push(pageRows((await (await doc.getPage(p)).getTextContent()).items));
    }
    const total = pages.reduce((s, r) => s + r.length, 0);
    if (!total) { msg.innerHTML = '<p class="msg err">No readable text found. This PDF may be a scanned image.</p>'; return; }
    msg.innerHTML = '<p class="msg">Extracted ' + fmt(total) + ' rows from ' + doc.numPages + ' pages. Check the preview, then download.</p>';
    document.getElementById('pick').innerHTML = '<option value="all">All pages</option>' + pages.map((_, i) => '<option value="' + i + '">Page ' + (i + 1) + '</option>').join('');
    show('all');
    document.getElementById('ui').hidden = false;
  } catch (e) { msg.innerHTML = '<p class="msg err">' + (e.name === 'Cancel' ? 'Cancelled.' : e.ck ? esc(e.message) : 'This file could not be opened. ' + esc(e.message)) + '</p>'; }
  jobEnd();
}
dropZone(document.getElementById('drop'), 'pdf', open);
document.getElementById('pick').onchange = e => show(e.target.value);
document.getElementById('dl').onclick = () => {
  const wb = XLSX.utils.book_new();
  if (document.getElementById('split').checked) pages.forEach((r, i) => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(r.length ? r : [['']]), 'Page ' + (i + 1)));
  else XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(pages.flat()), 'Sheet1');
  saveBlob(new Blob([XLSX.write(wb, { bookType: 'xlsx', type: 'array' })], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), fname + '.xlsx');
};
}

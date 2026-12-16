{
let buf = null, file = null, count = 0;
const loadDoc = () => PDFLib.PDFDocument.load(buf, { ignoreEncryption: true });
dropZone($('drop'), 'pdf', async f => {
  showMsg('msg', 'Opening ' + f.name + '…');
  $('out') && ($('out').innerHTML = '');
  try {
    buf = await f.arrayBuffer(); file = f;
    const d = await loadDoc(); count = d.getPageCount();
    $('info').textContent = f.name + ' · ' + count + ' page' + (count > 1 ? 's' : '');
    $('go').disabled = false; showMsg('msg', '');
  } catch (e) { buf = null; $('go').disabled = true; $('info').textContent = ''; showMsg('msg', 'This file could not be opened. Is it a valid PDF?', true); }
});
const savePdf = async (d, name) => saveBlob(new Blob([await d.save()], { type: 'application/pdf' }), name);

$('go').onclick = async () => {
  try {
    const d = await loadDoc(), font = await d.embedFont(PDFLib.StandardFonts.Helvetica);
    const pages = d.getPages(), start = Math.round(num('start')), size = Math.min(40, Math.max(6, num('size') || 11)), pos = $('pos').value, st = $('fmt').value;
    const last = start + pages.length - 1;
    pages.forEach((p, i) => {
      const k = start + i, t = st === 'of' ? 'Page ' + k + ' of ' + last : st === 'page' ? 'Page ' + k : String(k);
      const { width: w, height: h } = p.getSize(), tw = font.widthOfTextAtSize(t, size), m = 24;
      const x = pos.endsWith('left') ? m : pos.endsWith('right') ? w - m - tw : (w - tw) / 2;
      const y = pos.startsWith('top') ? h - m - size : m;
      p.drawText(t, { x, y, size, font, color: PDFLib.rgb(0.2, 0.2, 0.2) });
    });
    await savePdf(d, baseName(file) + '-numbered.pdf');
    showMsg('msg', 'Done. Numbers added to ' + pages.length + ' pages.');
  } catch (e) { showMsg('msg', 'Something went wrong: ' + e.message, true); }
};
}

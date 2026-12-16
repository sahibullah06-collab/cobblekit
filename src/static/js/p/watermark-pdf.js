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
    const t = $('t').value.trim(); if (!t) throw new Error('Type the watermark text first.');
    const d = await loadDoc(), font = await d.embedFont(PDFLib.StandardFonts.HelveticaBold);
    const size = Math.min(150, Math.max(10, num('size') || 60)), op = Math.min(100, Math.max(5, num('op'))) / 100;
    const [r, g, b] = [1, 3, 5].map(i => parseInt($('col').value.slice(i, i + 2), 16) / 255);
    let tw; try { tw = font.widthOfTextAtSize(t, size); } catch (e) { throw new Error('The watermark can only use English letters, numbers and common symbols.'); }
    const c = Math.SQRT1_2;
    d.getPages().forEach(p => {
      const { width: w, height: h } = p.getSize();
      p.drawText(t, { x: w / 2 - c * tw / 2 + c * size / 2, y: h / 2 - c * tw / 2 - c * size / 2, size, font, color: PDFLib.rgb(r, g, b), opacity: op, rotate: PDFLib.degrees(45) });
    });
    await savePdf(d, baseName(file) + '-watermarked.pdf');
    showMsg('msg', 'Done. Watermark added to ' + d.getPageCount() + ' pages.');
  } catch (e) { showMsg('msg', e.message, true); }
};
}

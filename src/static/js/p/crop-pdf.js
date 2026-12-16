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
    const mm = v => Math.max(0, num(v)) * 72 / 25.4, d = await loadDoc();
    d.getPages().forEach(p => {
      const b = p.getMediaBox(), w = b.width - mm('l') - mm('r'), h = b.height - mm('t') - mm('b');
      if (w < 20 || h < 20) throw new Error('The margins are bigger than the page. Use smaller numbers.');
      p.setCropBox(b.x + mm('l'), b.y + mm('b'), w, h);
    });
    await savePdf(d, baseName(file) + '-cropped.pdf'); showMsg('msg', 'Done. ' + d.getPageCount() + ' pages cropped.');
  } catch (e) { showMsg('msg', e.message, true); }
};
}

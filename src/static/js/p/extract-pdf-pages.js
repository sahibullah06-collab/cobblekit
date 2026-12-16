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
    const src = await loadDoc(), pages = pageList($('r').value, src.getPageCount()).flat();
    const d = await PDFLib.PDFDocument.create();
    (await d.copyPages(src, pages)).forEach(p => d.addPage(p));
    await savePdf(d, baseName(file) + '-extract.pdf');
    showMsg('msg', 'Done. The new PDF has ' + pages.length + ' page' + (pages.length > 1 ? 's' : '') + '.');
  } catch (e) { showMsg('msg', e.message, true); }
};
}

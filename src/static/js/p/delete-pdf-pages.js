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
    const d = await loadDoc(), n = d.getPageCount();
    const del = [...new Set(pageList($('r').value, n).flat())].sort((a, b) => b - a);
    if (del.length >= n) throw new Error('You cannot delete every page. Leave at least one.');
    del.forEach(i => d.removePage(i));
    await savePdf(d, baseName(file) + '-edited.pdf');
    showMsg('msg', 'Done. ' + del.length + ' page' + (del.length > 1 ? 's' : '') + ' removed, ' + (n - del.length) + ' left.');
  } catch (e) { showMsg('msg', e.message, true); }
};
}

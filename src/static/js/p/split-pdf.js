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

$('each').onchange = () => { $('r').disabled = $('each').checked; };
$('go').onclick = async () => {
  try {
    const src = await loadDoc(), n = src.getPageCount();
    const groups = $('each').checked ? src.getPageIndices().map(i => [i]) : pageList($('r').value, n);
    $('out').innerHTML = '';
    for (const g of groups) {
      const d = await PDFLib.PDFDocument.create();
      (await d.copyPages(src, g)).forEach(p => d.addPage(p));
      const url = URL.createObjectURL(new Blob([await d.save()], { type: 'application/pdf' }));
      const name = baseName(file) + '-p' + (g[0] + 1) + (g.length > 1 ? '-' + (g[g.length - 1] + 1) : '') + '.pdf';
      $('out').insertAdjacentHTML('beforeend', '<li><a href="' + url + '" download="' + esc(name) + '">' + esc(name) + '</a><small>' + g.length + ' page' + (g.length > 1 ? 's' : '') + '</small></li>');
    }
    showMsg('msg', groups.length + ' file' + (groups.length > 1 ? 's are' : ' is') + ' ready. Click each name to download it.');
  } catch (e) { showMsg('msg', e.message, true); }
};
}

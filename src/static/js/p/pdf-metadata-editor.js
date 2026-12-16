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

const F = [['ti', 'Title'], ['au', 'Author'], ['su', 'Subject'], ['kw', 'Keywords'], ['cr', 'Creator'], ['pr', 'Producer']];
const obs = new MutationObserver(async () => { if (!buf) return; const d = await loadDoc(); F.forEach(([id, k]) => { const v = d['get' + k](); $(id).value = v == null ? '' : String(v); }); });
obs.observe($('info'), { childList: true, characterData: true, subtree: true });
$('clr').onclick = () => F.forEach(([id]) => $(id).value = '');
$('go').onclick = async () => {
  try {
    const d = await loadDoc();
    d.setTitle($('ti').value); d.setAuthor($('au').value); d.setSubject($('su').value); d.setKeywords($('kw').value.split(',').map(s => s.trim()).filter(Boolean)); d.setCreator($('cr').value); d.setProducer($('pr').value || 'CobbleKit');
    await savePdf(d, baseName(file) + '.pdf'); showMsg('msg', 'Done. The new details are saved in the downloaded file.');
  } catch (e) { showMsg('msg', e.message, true); }
};
}

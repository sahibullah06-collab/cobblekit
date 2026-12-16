{
const MIN_FILES = 2;
let files = [];
function drawList() {
  $('list').innerHTML = files.map((f, i) => '<li><span>' + esc(f.name) + ' <small>' + sizeText(f.size) + '</small></span><span>' +
    '<button type="button" class="alt sm" data-u="' + i + '" aria-label="Move up">↑</button><button type="button" class="alt sm" data-d="' + i + '" aria-label="Move down">↓</button><button type="button" class="alt sm" data-x="' + i + '" aria-label="Remove">✕</button></span></li>').join('');
  $('go').disabled = files.length < MIN_FILES;
}
$('list').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +(b.dataset.u ?? b.dataset.d ?? b.dataset.x);
  if (b.dataset.x != null) files.splice(i, 1);
  else { const j = b.dataset.u != null ? i - 1 : i + 1; if (j < 0 || j >= files.length) return; [files[i], files[j]] = [files[j], files[i]]; }
  drawList();
});

multiDrop($('drop'), fs => { const ok = fs.filter(f => /pdf$/i.test(f.type) || /\.pdf$/i.test(f.name)); if (ok.length < fs.length) showMsg('msg', 'Only PDF files can be merged. Other files were skipped.', true); else showMsg('msg', ''); files.push(...ok); drawList(); });
$('go').onclick = async () => {
  showMsg('msg', 'Merging…'); $('go').disabled = true;
  try {
    const out = await PDFLib.PDFDocument.create();
    for (const f of files) {
      const src = await PDFLib.PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
      (await out.copyPages(src, src.getPageIndices())).forEach(p => out.addPage(p));
    }
    saveBlob(new Blob([await out.save()], { type: 'application/pdf' }), 'merged.pdf');
    showMsg('msg', 'Done. merged.pdf has ' + out.getPageCount() + ' pages.');
  } catch (e) { showMsg('msg', 'Could not merge these files: ' + e.message, true); }
  $('go').disabled = files.length < 2;
};
drawList();
}

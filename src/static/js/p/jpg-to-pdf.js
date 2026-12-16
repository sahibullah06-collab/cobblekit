{
const MIN_FILES = 1;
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

multiDrop($('drop'), fs => { const ok = fs.filter(f => /^image\//.test(f.type)); if (ok.length < fs.length) showMsg('msg', 'Some files were not images and were skipped.', true); else showMsg('msg', ''); files.push(...ok); drawList(); });
$('go').onclick = async () => {
  showMsg('msg', 'Building your PDF…'); $('go').disabled = true;
  try {
    const d = await PDFLib.PDFDocument.create(), mode = $('size').value, m = Math.max(0, num('margin'));
    for (const f of files) {
      const img = await loadImage(f), c = document.createElement('canvas');
      c.width = img.naturalWidth; c.height = img.naturalHeight;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0);
      const jpg = await d.embedJpg(await (await canvasBlob(c, 'image/jpeg', 0.92)).arrayBuffer());
      let pw, ph;
      if (mode === 'fit') { pw = jpg.width * 0.75 + 2 * m; ph = jpg.height * 0.75 + 2 * m; }
      else {
        [pw, ph] = mode === 'a4' ? [595.28, 841.89] : [612, 792];
        const o = $('orient').value;
        if (o === 'land' || (o === 'auto' && jpg.width > jpg.height)) [pw, ph] = [ph, pw];
      }
      const page = d.addPage([pw, ph]);
      const s = Math.min((pw - 2 * m) / jpg.width, (ph - 2 * m) / jpg.height), w = jpg.width * s, h = jpg.height * s;
      page.drawImage(jpg, { x: (pw - w) / 2, y: (ph - h) / 2, width: w, height: h });
    }
    saveBlob(new Blob([await d.save()], { type: 'application/pdf' }), 'images.pdf');
    showMsg('msg', 'Done. ' + files.length + ' image' + (files.length > 1 ? 's' : '') + ' saved as images.pdf.');
  } catch (e) { showMsg('msg', 'Could not build the PDF: ' + e.message, true); }
  $('go').disabled = !files.length;
};
drawList();
}

{

let doc = null, file = null;
dropZone($('drop'), 'pdf', async f => {
  showMsg('msg', 'Opening ' + f.name + '…'); $('out') && ($('out').innerHTML = '');
  try { doc = await openPdf(f); file = f; $('info').textContent = f.name + ' · ' + doc.numPages + ' page' + (doc.numPages > 1 ? 's' : '') + ' · ' + sizeText(f.size); $('go').disabled = false; showMsg('msg', ''); }
  catch (e) { doc = null; $('go').disabled = true; $('info').textContent = ''; showMsg('msg', e.ck ? e.message : 'This file could not be opened. Is it a valid PDF?', true); }
});
async function renderPage(i, scale, gray) {
  const p = await doc.getPage(i), vp = p.getViewport({ scale }), c = document.createElement('canvas');
  c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  await p.render({ canvasContext: x, viewport: vp }).promise;
  if (gray) { const d = x.getImageData(0, 0, c.width, c.height), a = d.data; for (let k = 0; k < a.length; k += 4) { const g = a[k] * .299 + a[k + 1] * .587 + a[k + 2] * .114; a[k] = a[k + 1] = a[k + 2] = g; } x.putImageData(d, 0, 0); }
  return { c, w: p.getViewport({ scale: 1 }).width, h: p.getViewport({ scale: 1 }).height };
}
async function imagesToPdf(scale, q, gray) {
  const out = await PDFLib.PDFDocument.create();
  for (let i = 1; i <= doc.numPages; i++) { jobCheck();
    showMsg('msg', 'Working on page ' + i + ' of ' + doc.numPages + '…');
    const r = await renderPage(i, scale, gray), jpg = await out.embedJpg(await (await canvasBlob(r.c, 'image/jpeg', q)).arrayBuffer());
    out.addPage([r.w, r.h]).drawImage(jpg, { x: 0, y: 0, width: r.w, height: r.h });
  }
  return new Blob([await out.save()], { type: 'application/pdf' });
}

$('go').onclick = async () => {
  jobStart('go');
  const parts = []; $('go').disabled = true;
  try {
    for (let i = 1; i <= doc.numPages; i++) { jobCheck();
      showMsg('msg', 'Reading page ' + i + ' of ' + doc.numPages + '…');
      const tc = await (await doc.getPage(i)).getTextContent(); let s = '', lastY = null;
      for (const it of tc.items) { const y = it.transform ? Math.round(it.transform[5]) : lastY; if (lastY !== null && y !== lastY) s += '\n'; else if (s && !s.endsWith(' ') && it.str && !it.str.startsWith(' ')) s += ''; s += it.str; if (it.hasEOL) s += '\n'; lastY = y; }
      parts.push(s.replace(/\n{3,}/g, '\n\n').trim());
    }
    $('o').value = parts.join($('pg').checked ? '\n\n----- page break -----\n\n' : '\n\n');
    const words = ($('o').value.match(/\S+/g) || []).length;
    showMsg('msg', words ? 'Done. ' + fmt(words) + ' words found.' : 'No text was found. This PDF is probably a scanned image, so it has pictures of text rather than real text.', !words);
  } catch (e) { showMsg('msg', failText(e), true); }
  jobEnd();
  $('go').disabled = false;
};
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob([$('o').value], { type: 'text/plain;charset=utf-8' }), baseName(file) + '.txt');
}

{

let doc = null, file = null;
dropZone($('drop'), 'pdf', async f => {
  showMsg('msg', 'Opening ' + f.name + '…'); $('o').value = '';
  try { doc = await openPdf(f); file = f; $('info').textContent = f.name + ' · ' + doc.numPages + ' page' + (doc.numPages > 1 ? 's' : '') + ' · ' + sizeText(f.size); $('go').disabled = false; showMsg('msg', ''); }
  catch (e) { doc = null; $('go').disabled = true; $('info').textContent = ''; showMsg('msg', e.ck ? e.message : 'This file could not be opened. Is it a valid PDF?', true); }
});
async function renderPage(p, scale) {
  const vp = p.getViewport({ scale }), c = document.createElement('canvas');
  c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  await p.render({ canvasContext: x, viewport: vp }).promise;
  return c;
}
const wordsIn = s => (s.match(/\S+/g) || []).length;

$('go').onclick = async () => {
  jobStart('go');
  const parts = [], useOcr = $('ocr').checked; let ocrPages = 0, conf = [], skipped = 0;
  $('go').disabled = true;
  try {
    for (let i = 1; i <= doc.numPages; i++) { jobCheck();
      showMsg('msg', 'Reading page ' + i + ' of ' + doc.numPages + '…');
      const page = await doc.getPage(i), tc = await page.getTextContent(); let s = '', lastY = null;
      for (const it of tc.items) { const y = it.transform ? Math.round(it.transform[5]) : lastY; if (lastY !== null && y !== lastY) s += '\n'; s += it.str; if (it.hasEOL) s += '\n'; lastY = y; }
      s = s.replace(/\n{3,}/g, '\n\n').trim();
      if (wordsIn(s) < 3) {
        if (useOcr) {
          // Scanned page: draw it at about 200 dpi and read it with OCR
          const base = page.getViewport({ scale: 1 }), scale = Math.min(200 / 72, 3500 / Math.max(base.width, base.height));
          const c = await renderPage(page, scale);
          const r = await ocrImage(c, m => { const t = ocrStatus(m); if (t) showMsg('msg', 'Page ' + i + ' of ' + doc.numPages + ' (scanned): ' + t); });
          s = r.text; ocrPages++; conf.push(r.confidence);
        } else skipped++;
      }
      parts.push(s);
    }
    $('o').value = parts.join($('pg').checked ? '\n\n----- page break -----\n\n' : '\n\n').trim();
    const words = wordsIn($('o').value);
    let note = words ? 'Done. ' + fmt(words) + ' words found.' : (useOcr ? 'No text could be read. The pages may be blank, handwritten or too blurry.' : 'No text was found. This PDF is probably a scan. Tick "Read scanned pages with OCR" and try again.');
    if (ocrPages) note += ' ' + ocrPages + ' scanned page' + (ocrPages > 1 ? 's were' : ' was') + ' read with OCR (average confidence ' + Math.round(conf.reduce((a, b) => a + b, 0) / conf.length) + '%). Check names and numbers.';
    if (skipped && words) note += ' ' + skipped + ' page' + (skipped > 1 ? 's look' : ' looks') + ' scanned; tick OCR to read ' + (skipped > 1 ? 'them' : 'it') + '.';
    showMsg('msg', note, !words);
  } catch (e) { showMsg('msg', failText(e), true); }
  jobEnd();
  $('go').disabled = false;
};
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob([$('o').value], { type: 'text/plain;charset=utf-8' }), baseName(file) + '.txt');
}

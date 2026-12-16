{

let doc = null, file = null;
dropZone($('drop'), 'pdf', async f => {
  showMsg('msg', 'Opening ' + f.name + '…'); $('out').innerHTML = '';
  try { doc = await openPdf(f); file = f; $('info').textContent = f.name + ' · ' + doc.numPages + ' page' + (doc.numPages > 1 ? 's' : ''); $('go').disabled = false; showMsg('msg', ''); }
  catch (e) { doc = null; $('go').disabled = true; showMsg('msg', e.ck ? e.message : 'This file could not be opened. Is it a valid PDF?', true); }
});
$('go').onclick = async () => {
  jobStart('go');
  const sc = +$('q').value, type = $('fmt').value, ext = type === 'image/png' ? 'png' : 'jpg';
  $('out').innerHTML = ''; $('go').disabled = true;
  try {
    for (let i = 1; i <= doc.numPages; i++) { jobCheck();
      showMsg('msg', 'Converting page ' + i + ' of ' + doc.numPages + '…');
      const p = await doc.getPage(i), vp = p.getViewport({ scale: sc }), c = document.createElement('canvas');
      c.width = vp.width; c.height = vp.height;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
      await p.render({ canvasContext: x, viewport: vp }).promise;
      const url = URL.createObjectURL(await canvasBlob(c, type, 0.92)), name = baseName(file) + '-page-' + i + '.' + ext;
      $('out').insertAdjacentHTML('beforeend', '<figure><img src="' + url + '" alt="Page ' + i + '"><a href="' + url + '" download="' + esc(name) + '">Download page ' + i + '</a></figure>');
    }
    showMsg('msg', 'Done. Click under a page to download it.');
  } catch (e) { showMsg('msg', failText(e), true); }
  jobEnd();
  $('go').disabled = false;
};
}

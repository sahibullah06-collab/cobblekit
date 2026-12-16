{
let img = null, file = null;
dropZone($('drop'), 'img', async f => {
  try {
    img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', '');
    $('w').value = img.naturalWidth; $('h').value = img.naturalHeight;
    $('orig').textContent = f.name + ' · ' + img.naturalWidth + ' × ' + img.naturalHeight + ' px · ' + sizeText(f.size);
    if (['image/png', 'image/jpeg', 'image/webp'].includes(f.type)) $('fmt').value = f.type;
  } catch (e) { showMsg('msg', e.message, true); }
});
$('w').addEventListener('input', () => { if ($('lock').checked && img) $('h').value = Math.round(num('w') * img.naturalHeight / img.naturalWidth) || ''; });
$('h').addEventListener('input', () => { if ($('lock').checked && img) $('w').value = Math.round(num('h') * img.naturalWidth / img.naturalHeight) || ''; });
document.querySelectorAll('[data-pct]').forEach(b => b.onclick = () => { if (!img) return; const p = +b.dataset.pct / 100; $('w').value = Math.round(img.naturalWidth * p); $('h').value = Math.round(img.naturalHeight * p); });
$('go').onclick = async () => {
  const w = Math.round(num('w')), h = Math.round(num('h'));
  if (w < 1 || h < 1 || w > 10000 || h > 10000) return showMsg('msg', 'Width and height must be between 1 and 10,000 pixels.', true);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), type = $('fmt').value; x.imageSmoothingQuality = 'high';
  if (type === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
  x.drawImage(img, 0, 0, w, h);
  const b = await canvasBlob(c, type, 0.92);
  saveBlob(b, baseName(file) + '-' + w + 'x' + h + '.' + { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[type]);
  showMsg('msg', 'Done. New image: ' + w + ' × ' + h + ' px, ' + sizeText(b.size) + '.');
};
}

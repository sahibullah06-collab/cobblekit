{
let img = null, file = null;
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); $('orig').textContent = f.name + ' · ' + (f.type || 'unknown type') + ' · ' + sizeText(f.size); } catch (e) { showMsg('msg', e.message, true); } });
$('q').oninput = () => { $('qv').textContent = $('q').value + '%'; };
$('go').onclick = async () => {
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext('2d'), type = $('fmt').value;
  if (type === 'image/jpeg') { x.fillStyle = $('bg').value; x.fillRect(0, 0, c.width, c.height); }
  x.drawImage(img, 0, 0);
  const b = await canvasBlob(c, type, num('q') / 100);
  if (!b || b.type !== type) return showMsg('msg', 'Your browser cannot save this format. Try another one.', true);
  saveBlob(b, baseName(file) + '.' + { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[type]);
  showMsg('msg', 'Done. New file: ' + sizeText(b.size) + '.');
};
}

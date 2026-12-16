{
let img = null, file = null, timer;
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); run(); } catch (e) { showMsg('msg', e.message, true); } });
async function run() {
  if (!img) return;
  const q = num('q') / 100; $('qv').textContent = Math.round(q * 100) + '%';
  const mw = Math.round(num('mw')); let w = img.naturalWidth, h = img.naturalHeight;
  if (mw > 0 && w > mw) { h = Math.round(h * mw / w); w = mw; }
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), type = $('fmt').value;
  if (type === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); }
  x.drawImage(img, 0, 0, w, h);
  const b = await canvasBlob(c, type, q), url = URL.createObjectURL(b);
  $('prev').src = url; $('dl').href = url; $('dl').download = baseName(file) + '-small.' + (type === 'image/webp' ? 'webp' : 'jpg');
  const saved = 1 - b.size / file.size;
  $('res').innerHTML = '<div><span>Original</span><b>' + sizeText(file.size) + '</b></div><div><span>New size</span><b>' + sizeText(b.size) + '</b></div><div><span>Saved</span><b>' + Math.max(0, Math.round(saved * 100)) + '%</b></div><div><span>Dimensions</span><b>' + w + ' × ' + h + '</b></div>';
  showMsg('msg', saved <= 0 ? 'The new file is not smaller. Try a lower quality or a smaller width.' : '');
}
['q', 'mw', 'fmt'].forEach(id => $(id).addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(run, 150); }));
}

{
let img = null, file = null;
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); if (window.onImg) onImg(); } catch (e) { showMsg('msg', e.message, true); } });
const extOf = t => ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[t] || 'png');
const outType = () => ['image/jpeg', 'image/webp'].includes(file.type) ? file.type : 'image/png';

const c = $('cv');
function draw() {
  if (!img) return; const S = +$('sz').value; c.width = c.height = S; const x = c.getContext('2d'); x.clearRect(0, 0, S, S);
  const W = img.naturalWidth, H = img.naturalHeight, z = num('z') / 100, s = Math.min(W, H) / z; $('zv').textContent = Math.round(z * 100) + '%';
  const cx = W / 2 + (W - s) / 2 * num('mx') / 100, cy = H / 2 + (H - s) / 2 * num('my') / 100, bd = Math.max(0, num('bd')) * S / 512;
  x.save(); x.beginPath(); x.arc(S / 2, S / 2, S / 2 - bd, 0, 7); x.clip(); x.drawImage(img, cx - s / 2, cy - s / 2, s, s, 0, 0, S, S); x.restore();
  if (bd > 0) { x.beginPath(); x.arc(S / 2, S / 2, S / 2 - bd / 2, 0, 7); x.lineWidth = bd; x.strokeStyle = $('bc').value; x.stroke(); }
}
window.onImg = draw;
['z', 'mx', 'my', 'bd', 'bc', 'sz'].forEach(id => $(id).addEventListener('input', draw));
$('go').onclick = async () => saveBlob(await canvasBlob(c, 'image/png'), baseName(file) + '-round.png');
}

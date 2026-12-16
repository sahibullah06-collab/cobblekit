{
let img = null, file = null;
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); if (window.onImg) onImg(); } catch (e) { showMsg('msg', e.message, true); } });
const extOf = t => ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[t] || 'png');
const outType = () => ['image/jpeg', 'image/webp'].includes(file.type) ? file.type : 'image/png';

const c = $('cv');
function draw() {
  if (!img) return; const W = img.naturalWidth, H = img.naturalHeight; c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0); const t = $('t').value; $('opv').textContent = $('op').value + '%'; if (!t) return;
  const fs = Math.max(8, W * Math.min(30, Math.max(1, num('sz'))) / 100), m = fs * .6, p = $('pos').value;
  x.font = '600 ' + fs + 'px Inter, Arial, sans-serif'; x.fillStyle = $('col').value; x.globalAlpha = num('op') / 100;
  if ($('sh').checked) { x.shadowColor = '#000a'; x.shadowBlur = fs / 6; x.shadowOffsetY = fs / 20; }
  const tw = x.measureText(t).width;
  if (p === 'tile') { x.save(); x.translate(W / 2, H / 2); x.rotate(-Math.PI / 6); for (let yy = -H; yy < H; yy += fs * 4) for (let xx = -W; xx < W; xx += tw + fs * 3) x.fillText(t, xx, yy); x.restore(); return; }
  x.textBaseline = p.startsWith('t') ? 'top' : p === 'c' ? 'middle' : 'bottom';
  const X = p === 'c' ? (W - tw) / 2 : p.endsWith('l') ? m : W - m - tw, Y = p === 'c' ? H / 2 : p.startsWith('t') ? m : H - m;
  x.fillText(t, X, Y);
}
window.onImg = draw;
['t', 'pos', 'sz', 'col', 'op', 'sh'].forEach(id => $(id).addEventListener('input', draw));
$('go').onclick = async () => { const t = outType(); saveBlob(await canvasBlob(c, t, 0.92), baseName(file) + '-watermark.' + extOf(t)); };
}

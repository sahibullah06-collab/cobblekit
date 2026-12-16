{
let img = null, file = null;
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); if (window.onImg) onImg(); } catch (e) { showMsg('msg', e.message, true); } });
const extOf = t => ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[t] || 'png');
const outType = () => ['image/jpeg', 'image/webp'].includes(file.type) ? file.type : 'image/png';

const c = $('cv'), x = c.getContext('2d'); let sel = null, sc = 1, start = null;
function clamp() {
  if (!img) return;
  const W = img.naturalWidth, H = img.naturalHeight, r = +$('ratio').value;
  let s = { x: Math.round(num('cx')), y: Math.round(num('cy')), w: Math.round(num('cw')), h: Math.round(num('ch')) };
  s.w = Math.max(1, Math.min(s.w, W)); s.h = Math.max(1, Math.min(s.h, H));
  if (r) { s.h = Math.round(s.w / r); if (s.h > H) { s.h = H; s.w = Math.max(1, Math.round(H * r)); } }
  s.x = Math.max(0, Math.min(s.x, W - s.w)); s.y = Math.max(0, Math.min(s.y, H - s.h)); sel = s;
  ['cx', 'cy', 'cw', 'ch'].forEach((id, i) => $(id).value = [s.x, s.y, s.w, s.h][i]); draw();
}
function draw() {
  x.drawImage(img, 0, 0, c.width, c.height); x.fillStyle = '#0008'; x.fillRect(0, 0, c.width, c.height);
  const s = sel; x.drawImage(img, s.x, s.y, s.w, s.h, s.x * sc, s.y * sc, s.w * sc, s.h * sc);
  x.strokeStyle = '#fff'; x.lineWidth = 2; x.setLineDash([6, 4]); x.strokeRect(s.x * sc, s.y * sc, s.w * sc, s.h * sc); x.setLineDash([]);
}
window.onImg = () => {
  const W = img.naturalWidth, H = img.naturalHeight; sc = Math.min(1, 860 / W); c.width = Math.round(W * sc); c.height = Math.round(H * sc);
  $('cx').value = Math.round(W * .1); $('cy').value = Math.round(H * .1); $('cw').value = Math.round(W * .8); $('ch').value = Math.round(H * .8); clamp();
};
['ratio', 'cx', 'cy', 'cw', 'ch'].forEach(id => $(id).addEventListener('change', clamp));
const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width / sc, (e.clientY - r.top) * c.height / r.height / sc]; };
c.addEventListener('pointerdown', e => { if (!img) return; start = pos(e); c.setPointerCapture(e.pointerId); });
c.addEventListener('pointermove', e => { if (!start) return; const p = pos(e); $('cx').value = Math.round(Math.min(start[0], p[0])); $('cy').value = Math.round(Math.min(start[1], p[1])); $('cw').value = Math.round(Math.abs(p[0] - start[0])) || 1; $('ch').value = Math.round(Math.abs(p[1] - start[1])) || 1; clamp(); });
c.addEventListener('pointerup', () => start = null);
$('go').onclick = async () => {
  if (!img || !sel) return showMsg('msg', 'Choose an image first.', true);
  const s = sel, o = document.createElement('canvas'); o.width = s.w; o.height = s.h;
  const t = outType(), ox = o.getContext('2d'); if (t === 'image/jpeg') { ox.fillStyle = '#fff'; ox.fillRect(0, 0, s.w, s.h); }
  ox.drawImage(img, s.x, s.y, s.w, s.h, 0, 0, s.w, s.h);
  saveBlob(await canvasBlob(o, t, 0.92), baseName(file) + '-cropped.' + extOf(t)); showMsg('msg', 'Done. New size: ' + s.w + ' × ' + s.h + ' px.');
};
}

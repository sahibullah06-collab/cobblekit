{
let img = null, file = null, ang = 0, fh = false, fv = false;
const c = $('cv');
function draw() {
  const w = img.naturalWidth, h = img.naturalHeight, s = ang % 180 !== 0;
  c.width = s ? h : w; c.height = s ? w : h;
  const x = c.getContext('2d'); x.save(); x.translate(c.width / 2, c.height / 2); x.rotate(ang * Math.PI / 180); x.scale(fh ? -1 : 1, fv ? -1 : 1); x.drawImage(img, -w / 2, -h / 2); x.restore();
}
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; ang = 0; fh = fv = false; $('opts').hidden = false; showMsg('msg', ''); draw(); } catch (e) { showMsg('msg', e.message, true); } });
$('rl').onclick = () => { ang = (ang + 270) % 360; draw(); };
$('rr').onclick = () => { ang = (ang + 90) % 360; draw(); };
$('fh').onclick = () => { fh = !fh; draw(); };
$('fv').onclick = () => { fv = !fv; draw(); };
$('reset').onclick = () => { ang = 0; fh = fv = false; draw(); };
$('go').onclick = async () => {
  const type = ['image/jpeg', 'image/webp'].includes(file.type) ? file.type : 'image/png';
  saveBlob(await canvasBlob(c, type, 0.92), baseName(file) + '-rotated.' + { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[type]);
};
}

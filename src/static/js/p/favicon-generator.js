{
let src = null;
const SIZES = [16, 32, 48, 180, 192, 512];
function base() {
  const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d');
  if ($('mode').value === 'img') { if (src) { const s = Math.min(src.naturalWidth, src.naturalHeight); x.drawImage(src, (src.naturalWidth - s) / 2, (src.naturalHeight - s) / 2, s, s, 0, 0, 512, 512); } return c; }
  const sh = $('shape').value; x.fillStyle = $('bg').value; x.beginPath();
  if (sh === 'c') x.arc(256, 256, 256, 0, 7); else if (sh === 'r') x.roundRect ? x.roundRect(0, 0, 512, 512, 110) : x.rect(0, 0, 512, 512); else x.rect(0, 0, 512, 512);
  x.fill(); const t = $('t').value.trim(); x.fillStyle = $('fg').value; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '700 ' + (t.length > 2 ? 190 : t.length > 1 ? 250 : 330) + 'px Inter, Arial, sans-serif'; x.fillText(t, 256, 275); return c;
}
const sized = (b, n) => { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, n, n); return c; };
function draw() { $('mtxt').hidden = $('mode').value !== 'txt'; $('mimg').hidden = $('mode').value === 'txt'; const b = base(); $('prev').innerHTML = ''; [16, 32, 48, 180].forEach(n => { const c = sized(b, n); c.title = n + ' × ' + n; const f = document.createElement('figure'); f.append(c); f.insertAdjacentHTML('beforeend', '<figcaption>' + n + 'px</figcaption>'); $('prev').append(f); }); }
['mode', 't', 'bg', 'fg', 'shape'].forEach(id => $(id).addEventListener('input', draw));
dropZone($('drop'), 'img', async f => { try { src = await loadImage(f); showMsg('msg', ''); draw(); } catch (e) { showMsg('msg', e.message, true); } });
$('ico').onclick = async () => {
  const b = base(), pngs = await Promise.all([16, 32, 48].map(async n => new Uint8Array(await (await canvasBlob(sized(b, n), 'image/png')).arrayBuffer())));
  const head = new DataView(new ArrayBuffer(6 + 16 * pngs.length)); head.setUint16(2, 1, true); head.setUint16(4, pngs.length, true);
  let off = 6 + 16 * pngs.length;
  [16, 32, 48].forEach((n, i) => { const o = 6 + 16 * i; head.setUint8(o, n); head.setUint8(o + 1, n); head.setUint16(o + 4, 1, true); head.setUint16(o + 6, 32, true); head.setUint32(o + 8, pngs[i].length, true); head.setUint32(o + 12, off, true); off += pngs[i].length; });
  saveBlob(new Blob([head.buffer, ...pngs], { type: 'image/x-icon' }), 'favicon.ico');
};
$('png').onclick = async () => { const b = base(); for (const n of [180, 192, 512]) { saveBlob(await canvasBlob(sized(b, n), 'image/png'), n === 180 ? 'apple-touch-icon.png' : 'icon-' + n + '.png'); await new Promise(r => setTimeout(r, 400)); } };
draw();
}

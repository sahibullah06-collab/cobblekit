{
let img = null, file = null;
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); if (window.onImg) onImg(); } catch (e) { showMsg('msg', e.message, true); } });
const extOf = t => ({ 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[t] || 'png');
const outType = () => ['image/jpeg', 'image/webp'].includes(file.type) ? file.type : 'image/png';

const c = $('cv'), x = c.getContext('2d', { willReadFrequently: true });
const hex = (r, g, b) => '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
function pick(r, g, b) { $('sw').style.background = hex(r, g, b); $('hex').value = hex(r, g, b); $('rgb').value = 'rgb(' + r + ', ' + g + ', ' + b + ')'; }
window.onImg = () => {
  const s = Math.min(1, 860 / img.naturalWidth); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s); x.drawImage(img, 0, 0, c.width, c.height);
  const d = x.getImageData(0, 0, c.width, c.height).data, bins = {};
  for (let i = 0; i < d.length; i += 16) { if (d[i + 3] < 128) continue; const k = (d[i] >> 5) + ',' + (d[i + 1] >> 5) + ',' + (d[i + 2] >> 5); const b = bins[k] || (bins[k] = [0, 0, 0, 0]); b[0] += d[i]; b[1] += d[i + 1]; b[2] += d[i + 2]; b[3]++; }
  const top = Object.values(bins).sort((a, b) => b[3] - a[3]).slice(0, 8).map(b => b.slice(0, 3).map(v => Math.round(v / b[3])));
  $('pal').innerHTML = top.map(([r, g, b]) => '<button type="button" style="background:' + hex(r, g, b) + '" data-c="' + r + ',' + g + ',' + b + '"><span>' + hex(r, g, b) + '</span></button>').join('');
  if (top[0]) pick(...top[0]);
};
c.addEventListener('click', e => { const r = c.getBoundingClientRect(), p = x.getImageData(Math.floor((e.clientX - r.left) * c.width / r.width), Math.floor((e.clientY - r.top) * c.height / r.height), 1, 1).data; pick(p[0], p[1], p[2]); });
$('pal').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) pick(...b.dataset.c.split(',').map(Number)); });
copyBtn('c1', 'hex'); copyBtn('c2', 'rgb');
}

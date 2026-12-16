{
const MIN_FILES = 2;
let files = [];
function drawList() {
  $('list').innerHTML = files.map((f, i) => '<li><span>' + esc(f.name) + ' <small>' + sizeText(f.size) + '</small></span><span>' +
    '<button type="button" class="alt sm" data-u="' + i + '" aria-label="Move up">↑</button><button type="button" class="alt sm" data-d="' + i + '" aria-label="Move down">↓</button><button type="button" class="alt sm" data-x="' + i + '" aria-label="Remove">✕</button></span></li>').join('');
  $('go').disabled = files.length < MIN_FILES;
}
$('list').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +(b.dataset.u ?? b.dataset.d ?? b.dataset.x);
  if (b.dataset.x != null) files.splice(i, 1);
  else { const j = b.dataset.u != null ? i - 1 : i + 1; if (j < 0 || j >= files.length) return; [files[i], files[j]] = [files[j], files[i]]; }
  drawList();
});

multiDrop($('drop'), fs => { const ok = fs.filter(f => /^image\//.test(f.type)); files.push(...ok); drawList(); showMsg('msg', ok.length < fs.length ? 'Some files were not images and were skipped.' : '', ok.length < fs.length); });
$('go').onclick = async () => {
  try {
    const ims = await Promise.all(files.map(loadImage)), lay = $('lay').value, g = Math.max(0, num('gap')), c = $('cv'), n = ims.length;
    let W, H, place;
    if (lay === 'h') { const h = Math.min(...ims.map(i => i.naturalHeight), 2000); const ws = ims.map(i => i.naturalWidth * h / i.naturalHeight); W = ws.reduce((a, b) => a + b) + g * (n + 1); H = h + 2 * g; let xx = g; place = ims.map((im, k) => { const r = [xx, g, ws[k], h]; xx += ws[k] + g; return r; }); }
    else if (lay === 'v') { const w = Math.min(...ims.map(i => i.naturalWidth), 2000); const hs = ims.map(i => i.naturalHeight * w / i.naturalWidth); W = w + 2 * g; H = hs.reduce((a, b) => a + b) + g * (n + 1); let yy = g; place = ims.map((im, k) => { const r = [g, yy, w, hs[k]]; yy += hs[k] + g; return r; }); }
    else { const cols = Math.ceil(Math.sqrt(n)), rows = Math.ceil(n / cols), cell = Math.min(800, Math.min(...ims.map(i => Math.min(i.naturalWidth, i.naturalHeight)))); W = cols * cell + g * (cols + 1); H = rows * cell + g * (rows + 1); place = ims.map((im, k) => [g + (k % cols) * (cell + g), g + Math.floor(k / cols) * (cell + g), cell, cell, true]); }
    c.width = Math.round(W); c.height = Math.round(H); const x = c.getContext('2d'); x.fillStyle = $('bg').value; x.fillRect(0, 0, W, H);
    ims.forEach((im, k) => { const [px, py, pw, ph, sq] = place[k]; if (sq) { const s = Math.min(im.naturalWidth, im.naturalHeight); x.drawImage(im, (im.naturalWidth - s) / 2, (im.naturalHeight - s) / 2, s, s, px, py, pw, ph); } else x.drawImage(im, px, py, pw, ph); });
    const t = $('fmt').value, b = await canvasBlob(c, t, 0.9); c.hidden = false; $('dl').hidden = false; $('dl').href = URL.createObjectURL(b); $('dl').download = 'combined.' + (t === 'image/png' ? 'png' : 'jpg');
    showMsg('msg', 'Done: ' + c.width + ' × ' + c.height + ' px, ' + sizeText(b.size) + '. Click Download to save it.');
  } catch (e) { showMsg('msg', e.message, true); }
};
drawList();
}

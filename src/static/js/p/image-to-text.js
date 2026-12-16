{

let name = 'image';
async function run(f) {
  if (!/^image\//.test(f.type)) { showMsg('msg', 'Please choose an image file (JPG, PNG, WebP, GIF or BMP).', true); return; }
  if (f.size > 25 * 1048576) { showMsg('msg', 'This image is ' + sizeText(f.size) + '. The limit is 25 MB.', true); return; }

  name = f.name ? f.name.replace(/\.[^.]+$/, '') : 'screenshot'; $('o').value = '';
  $('info').textContent = (f.name || 'Pasted image') + ' · ' + sizeText(f.size);
  try {
    const img = await loadImage(f);
    $('prev').src = img.src; $('prev').hidden = false;
    // Scale very large photos down so phones do not run out of memory
    const s = Math.min(1, 4000 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    showMsg('msg', 'Starting…');
    const r = await ocrImage(c, m => { const t = ocrStatus(m); if (t) showMsg('msg', t); });

    $('o').value = r.text;
    const w = (r.text.match(/\S+/g) || []).length;
    showMsg('msg', w ? 'Done. ' + fmt(w) + ' words found (confidence ' + r.confidence + '%). Check names and numbers.' : 'No text could be read. Try a sharper, straighter photo, or crop it to the text.', !w);
  } catch (e) { showMsg('msg', e.name === 'Cancel' ? 'Cancelled.' : (e.message && /load|choose/.test(e.message) ? e.message : 'This image could not be read. Is it a valid image file?'), true); }

}
dropZone($('drop'), 'image', run);
document.addEventListener('paste', e => {
  const it = [...(e.clipboardData ? e.clipboardData.items : [])].find(i => i.type.startsWith('image/'));
  if (it) { e.preventDefault(); run(it.getAsFile()); }
});
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob([$('o').value], { type: 'text/plain;charset=utf-8' }), name + '.txt');
}

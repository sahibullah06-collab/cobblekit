{
let img = null, file = null;
const c = $('cv');
const F = { grayscale: a => 'grayscale(' + Math.min(a, 100) + '%)', sepia: a => 'sepia(' + Math.min(a, 100) + '%)', invert: a => 'invert(' + Math.min(a, 100) + '%)', blur: a => 'blur(' + (a / 20).toFixed(1) + 'px)', brightness: a => 'brightness(' + a + '%)', contrast: a => 'contrast(' + a + '%)', saturate: a => 'saturate(' + a + '%)' };
const DEF = { grayscale: 100, sepia: 100, invert: 100, blur: 60, brightness: 130, contrast: 130, saturate: 160 };
function draw() {
  if (!img) return;
  const fx = F[$('f').value](num('a')); $('av').textContent = fx;
  c.width = img.naturalWidth; c.height = img.naturalHeight;
  const x = c.getContext('2d');
  if (!('filter' in x)) return showMsg('msg', 'Your browser does not support photo effects. Try Chrome, Edge or Firefox.', true);
  x.filter = fx; x.drawImage(img, 0, 0);
}
dropZone($('drop'), 'img', async f => { try { img = await loadImage(f); file = f; $('opts').hidden = false; showMsg('msg', ''); draw(); } catch (e) { showMsg('msg', e.message, true); } });
$('f').onchange = () => { $('a').value = DEF[$('f').value]; draw(); };
$('a').oninput = draw;
$('go').onclick = async () => saveBlob(await canvasBlob(c, file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.92), baseName(file) + '-' + $('f').value + (file.type === 'image/png' ? '.png' : '.jpg'));
}

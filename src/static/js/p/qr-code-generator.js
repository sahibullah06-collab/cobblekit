{
let timer;
function make() {
  const t = $('t').value, box = $('qr'); box.innerHTML = '';
  if (!t.trim()) { $('dl').disabled = true; return; }
  const s = +$('size').value;
  try { new QRCode(box, { text: t, width: s, height: s, colorDark: $('fg').value, colorLight: $('bg').value, correctLevel: QRCode.CorrectLevel[$('ec').value] }); $('dl').disabled = false; showMsg('msg', ''); }
  catch (e) { box.innerHTML = ''; $('dl').disabled = true; showMsg('msg', 'This text is too long for a QR code. Use shorter text or a lower error correction.', true); }
}
['t', 'size', 'ec', 'fg', 'bg'].forEach(id => $(id).addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(make, 200); }));
$('dl').onclick = () => { const c = $('qr').querySelector('canvas'); if (c) c.toBlob(b => saveBlob(b, 'qr-code.png')); };
if (!$('t').value) $('t').value = 'https://cobblekit.com';
make();
}

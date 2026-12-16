{
dropZone($('drop'), '', f => { const r = new FileReader(); r.onload = () => { $('code').value = r.result; showMsg('msg', f.name + ' loaded.'); }; r.readAsText(f); });
$('go').onclick = async () => {
  const s = $('code').value.trim(); if (!/<svg[\s>]/i.test(s)) return showMsg('msg', 'Please choose an SVG file or paste SVG code that starts with <svg.', true);
  const doc = new DOMParser().parseFromString(s, 'image/svg+xml'), el = doc.documentElement;
  if (el.nodeName !== 'svg') return showMsg('msg', 'This SVG has an error and could not be read.', true);
  let vw = parseFloat(el.getAttribute('width')), vh = parseFloat(el.getAttribute('height')); const vb = (el.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
  if (!(vw && vh) && vb.length === 4) { vw = vb[2]; vh = vb[3]; } if (!(vw && vh)) { vw = vh = 300; }
  if (!el.getAttribute('viewBox')) el.setAttribute('viewBox', '0 0 ' + vw + ' ' + vh);
  const W = Math.min(8000, Math.max(1, Math.round(num('w')))), H = Math.round(W * vh / vw); el.setAttribute('width', W); el.setAttribute('height', H);
  const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(el)], { type: 'image/svg+xml' })), im = new Image();
  im.onload = async () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); if ($('bg').value) { x.fillStyle = $('bg').value; x.fillRect(0, 0, W, H); } x.drawImage(im, 0, 0, W, H); const b = await canvasBlob(c, 'image/png'); $('prev').src = URL.createObjectURL(b); $('prev').hidden = false; saveBlob(b, 'image-' + W + 'x' + H + '.png'); showMsg('msg', 'Done: ' + W + ' × ' + H + ' px, ' + sizeText(b.size) + '.'); };
  im.onerror = () => showMsg('msg', 'This SVG could not be drawn. It may use outside fonts or images.', true);
  im.src = url;
};
}

{
function exifInfo(buf) {
  const v = new DataView(buf); if (v.getUint16(0) !== 0xFFD8) return null; let o = 2;
  while (o + 4 < v.byteLength) { const m = v.getUint16(o), len = v.getUint16(o + 2); if (m === 0xFFE1 && v.getUint32(o + 4) === 0x45786966) { const t = o + 10, le = v.getUint16(t) === 0x4949, g16 = p => v.getUint16(p, le), g32 = p => v.getUint32(p, le); let ifd = t + g32(t + 4), n = g16(ifd), tags = [], gps = false; for (let i = 0; i < n; i++) { const tag = g16(ifd + 2 + i * 12); if (tag === 0x8825) gps = true; if (tag === 0x010F) tags.push('camera make'); if (tag === 0x0110) tags.push('camera model'); if (tag === 0x0132) tags.push('date'); } return { gps, tags }; } if ((m & 0xFF00) !== 0xFF00) break; o += 2 + len; }
  return null;
}
multiDrop($('drop'), async fs => {
  $('out').innerHTML = ''; let n = 0;
  for (const f of fs) {
    try {
      const info = /jpe?g$/i.test(f.type) ? exifInfo(await f.arrayBuffer()) : null, im = await loadImage(f), c = document.createElement('canvas');
      c.width = im.naturalWidth; c.height = im.naturalHeight; c.getContext('2d').drawImage(im, 0, 0);
      const t = f.type === 'image/png' ? 'image/png' : f.type === 'image/webp' ? 'image/webp' : 'image/jpeg', b = await canvasBlob(c, t, 0.95), name = baseName(f) + '-clean.' + ({ 'image/png': 'png', 'image/webp': 'webp' }[t] || 'jpg'), url = URL.createObjectURL(b);
      const found = info ? (info.gps ? '<b style="color:#e5484d">GPS location found</b>' : 'no GPS') + (info.tags.length ? ', ' + info.tags.join(', ') : '') : 'no EXIF data seen';
      $('out').insertAdjacentHTML('beforeend', '<li><span>' + esc(f.name) + ' <small>' + found + ' → removed</small></span><a href="' + url + '" download="' + esc(name) + '">Download clean copy</a></li>'); n++;
    } catch (e) { $('out').insertAdjacentHTML('beforeend', '<li><span>' + esc(f.name) + '</span><small>' + esc(e.message) + '</small></li>'); }
  }
  showMsg('msg', n + ' clean photo' + (n === 1 ? ' is' : 's are') + ' ready. Click each link to download.');
});
}

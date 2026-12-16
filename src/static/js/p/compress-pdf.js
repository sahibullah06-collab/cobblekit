{

let doc = null, file = null;
dropZone($('drop'), 'pdf', async f => {
  showMsg('msg', 'Opening ' + f.name + '…'); $('res').innerHTML = '';
  try { doc = await openPdf(f); file = f; $('info').textContent = f.name + ' · ' + doc.numPages + ' page' + (doc.numPages > 1 ? 's' : '') + ' · ' + sizeText(f.size); $('go').disabled = false; showMsg('msg', ''); }
  catch (e) { doc = null; $('go').disabled = true; $('info').textContent = ''; showMsg('msg', e.ck ? e.message : 'This file could not be opened. Is it a valid PDF?', true); }
});
$('lv').addEventListener('change', () => { const sc = $('lv').value.startsWith('scan'); $('scan-note').hidden = !sc; $('keep-note').hidden = sc; });

/* ---------- Keep-text mode: recompress only the photos inside the PDF ---------- */
const N = s => PDFLib.PDFName.of(s);
function nameOf(v) { return v instanceof PDFLib.PDFName ? v.asString().slice(1) : null; }
async function inflate(bytes) {
  const s = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate'));
  return new Uint8Array(await new Response(s).arrayBuffer());
}
// Number of colour channels for colour spaces we can safely rebuild; null = leave image alone
function channels(cs, ctx) {
  if (cs instanceof PDFLib.PDFRef) cs = ctx.lookup(cs);
  const n = nameOf(cs);
  if (n === 'DeviceRGB') return 3; if (n === 'DeviceGray') return 1;
  if (cs instanceof PDFLib.PDFArray && nameOf(cs.get(0)) === 'ICCBased') {
    const icc = ctx.lookup(cs.get(1)); const k = icc && icc.dict && icc.dict.get(N('N'));
    const v = k && k.asNumber ? k.asNumber() : 0; return v === 3 || v === 1 ? v : null;
  }
  return null;
}
async function toBitmap(stream, ctx) {
  const d = stream.dict, f = d.get(N('Filter')), filt = f instanceof PDFLib.PDFArray ? (f.size() === 1 ? nameOf(f.get(0)) : null) : nameOf(f);
  if (d.get(N('Decode')) || d.get(N('ImageMask'))) return null;
  const nc = channels(d.get(N('ColorSpace')), ctx); if (!nc) return null;
  if (filt === 'DCTDecode') return createImageBitmap(new Blob([stream.contents], { type: 'image/jpeg' }));
  if (filt === 'FlateDecode' && !d.get(N('DecodeParms'))) {
    const w = d.get(N('Width')).asNumber(), h = d.get(N('Height')).asNumber(), bpc = d.get(N('BitsPerComponent'));
    if (!bpc || bpc.asNumber() !== 8 || w * h > 40e6) return null;
    const raw = await inflate(stream.contents); if (raw.length < w * h * nc) return null;
    const img = new ImageData(w, h), a = img.data;
    for (let i = 0, j = 0; i < w * h; i++, j += nc) { const o = i * 4; a[o] = raw[j]; a[o + 1] = raw[j + (nc > 1 ? 1 : 0)]; a[o + 2] = raw[j + (nc > 1 ? 2 : 0)]; a[o + 3] = 255; }
    return createImageBitmap(img);
  }
  return null;
}
async function keepText(maxSide, q) {
  const pdf = await PDFLib.PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false });
  const ctx = pdf.context, masks = new Set(), imgs = [];
  for (const [ref, obj] of ctx.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFLib.PDFRawStream) || nameOf(obj.dict.get(N('Subtype'))) !== 'Image') continue;
    const sm = obj.dict.get(N('SMask')); if (sm instanceof PDFLib.PDFRef) masks.add(sm.toString());
    imgs.push([ref, obj]);
  }
  let done = 0, changed = 0;
  for (const [ref, obj] of imgs) {
    jobCheck(); done++;
    if (masks.has(ref.toString()) || obj.contents.length < 20000) continue;
    showMsg('msg', 'Shrinking image ' + done + ' of ' + imgs.length + '…');
    let bmp; try { bmp = await toBitmap(obj, ctx); } catch (e) { bmp = null; }
    if (!bmp) continue;
    const s = Math.min(1, maxSide / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * s)), h = Math.max(1, Math.round(bmp.height * s));
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(bmp, 0, 0, w, h); bmp.close && bmp.close();
    const jpg = new Uint8Array(await (await canvasBlob(c, 'image/jpeg', q)).arrayBuffer());
    if (jpg.length > obj.contents.length * 0.9) continue;
    const nd = ctx.obj({ Type: 'XObject', Subtype: 'Image', Width: w, Height: h, ColorSpace: 'DeviceRGB', BitsPerComponent: 8, Filter: 'DCTDecode' });
    for (const k of ['SMask', 'Interpolate', 'Intent', 'Name']) { const v = obj.dict.get(N(k)); if (v) nd.set(N(k), v); }
    ctx.assign(ref, PDFLib.PDFRawStream.of(nd, jpg)); changed++;
  }
  showMsg('msg', 'Saving…');
  return { blob: new Blob([await pdf.save({ useObjectStreams: true, updateFieldAppearances: false })], { type: 'application/pdf' }), images: imgs.length, changed };
}

/* ---------- Scan mode: redraw every page as a JPEG ---------- */
async function renderPage(i, scale) {
  const p = await doc.getPage(i), vp = p.getViewport({ scale }), c = document.createElement('canvas');
  c.width = Math.round(vp.width); c.height = Math.round(vp.height);
  const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  await p.render({ canvasContext: x, viewport: vp }).promise;
  return { c, w: p.getViewport({ scale: 1 }).width, h: p.getViewport({ scale: 1 }).height };
}
async function imagesToPdf(scale, q) {
  const out = await PDFLib.PDFDocument.create();
  for (let i = 1; i <= doc.numPages; i++) { jobCheck();
    showMsg('msg', 'Working on page ' + i + ' of ' + doc.numPages + '…');
    const r = await renderPage(i, scale), jpg = await out.embedJpg(await (await canvasBlob(r.c, 'image/jpeg', q)).arrayBuffer());
    out.addPage([r.w, r.h]).drawImage(jpg, { x: 0, y: 0, width: r.w, height: r.h });
  }
  return new Blob([await out.save()], { type: 'application/pdf' });
}

$('go').onclick = async () => {
  jobStart('go');
  $('go').disabled = true; $('res').innerHTML = '';
  try {
    const [mode, a, b] = $('lv').value.split('|'); let blob, info = null;
    if (mode === 'keep') { const r = await keepText(Number(a), Number(b)); blob = r.blob; info = r; }
    else blob = await imagesToPdf(Number(a), Number(b));
    const saved = Math.max(0, Math.round((1 - blob.size / file.size) * 100));
    $('res').innerHTML = '<div><span>Original</span><b>' + sizeText(file.size) + '</b></div><div><span>New size</span><b>' + sizeText(blob.size) + '</b></div><div><span>Saved</span><b>' + saved + '%</b></div>';
    if (blob.size >= file.size * 0.97) {
      showMsg('msg', mode === 'keep'
        ? 'This PDF has no large photos we can shrink, so the size barely changed and nothing was downloaded. If it is a scan, choose a Scan mode level and try again.'
        : 'This PDF is already well compressed. The new file would not be smaller, so it was not saved. Keep your original.', true);
    } else {
      saveBlob(blob, baseName(file) + '-compressed.pdf');
      showMsg('msg', 'Done. Your smaller PDF has been downloaded.' + (info ? ' ' + info.changed + ' of ' + info.images + ' images were made smaller; text is unchanged.' : ''));
    }
  } catch (e) { showMsg('msg', failText(e), true); }
  jobEnd();
  $('go').disabled = false;
};
}

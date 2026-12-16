// Shared OCR helper (Tesseract.js 7, self-hosted). Text recognition runs in a web worker on this device.
let _ocrWorker = null, _ocrLog = null;
function _loadScript(src) {
  return new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error('The text reader could not be loaded. Check your connection and try again.')); document.head.appendChild(s); });
}
async function ocrWorker(onProgress) {
  _ocrLog = onProgress || null;
  if (!window.Tesseract) await _loadScript('/vendor/tesseract/tesseract.min.js?v=7.0.0');
  if (!_ocrWorker) {
    _ocrWorker = await Tesseract.createWorker('eng', 1, {
      workerPath: '/vendor/tesseract/worker.min.js?v=7.0.0', corePath: '/vendor/tesseract/', langPath: '/vendor/tesseract/lang',
      gzip: false, workerBlobURL: false, logger: m => _ocrLog && _ocrLog(m)
    });
  }
  return _ocrWorker;
}
// Recognise one image source (canvas, image or blob). Returns { text, confidence }.
async function ocrImage(src, onProgress) {
  const w = await ocrWorker(onProgress);
  const r = await w.recognize(src);
  return { text: (r.data.text || '').replace(/\n{3,}/g, '\n\n').trim(), confidence: Math.round(r.data.confidence || 0) };
}
function ocrStatus(m) {
  const pct = m.progress ? ' ' + Math.round(m.progress * 100) + '%' : '';
  if (/loading|initializ/.test(m.status)) return 'Loading the text reader (about 9 MB, only the first time)…' + pct;
  if (m.status === 'recognizing text') return 'Reading text…' + pct;
  return '';
}

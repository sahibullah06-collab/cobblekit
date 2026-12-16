{
function run() {
  const h = marked.parse($('t').value, { gfm: true, breaks: false, async: false }); $('o').value = h;
  $('pv').srcdoc = '<!doctype html><meta charset="utf-8"><style>body{font:16px/1.6 system-ui,sans-serif;margin:14px;color:#151833}pre,code{background:#f2f2f7;border-radius:4px}pre{padding:10px;overflow:auto}img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}</style>' + h;
}
let tm; $('t').addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(run, 150); });
copyBtn('copy', 'o');
$('dl').onclick = () => saveBlob(new Blob(['<!DOCTYPE html>\n<html><head><meta charset="utf-8"><title>Document</title></head><body>\n' + $('o').value + '</body></html>\n'], { type: 'text/html' }), 'document.html');
run();
}

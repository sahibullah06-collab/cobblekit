{
setInterval(() => $('now').textContent = Math.floor(Date.now() / 1000), 1000); $('now').textContent = Math.floor(Date.now() / 1000);
const pad = n => String(n).padStart(2, '0'), loc = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
function show(d) {
  const ago = (Date.now() - d) / 1000, a = Math.abs(ago), rel = a < 60 ? Math.round(a) + ' seconds' : a < 3600 ? Math.round(a / 60) + ' minutes' : a < 86400 ? Math.round(a / 3600) + ' hours' : Math.round(a / 86400) + ' days';
  $('kv').innerHTML = [['Seconds', Math.floor(d / 1000)], ['Milliseconds', d.getTime()], ['Your local time', d.toLocaleString()], ['UTC', d.toUTCString()], ['ISO 8601', d.toISOString()], ['Relative', rel + (ago >= 0 ? ' ago' : ' from now')]].map(r => '<div><span>' + r[0] + '</span><b class="mono" style="font-size:15px">' + esc(r[1]) + '</b></div>').join('');
}
$('ts').addEventListener('input', () => { const v = $('ts').value.trim(); if (!/^-?\d+(\.\d+)?$/.test(v)) return showMsg('msg', 'Type a number such as 1767225600.', true); const n = +v, d = new Date(Math.abs(n) > 1e11 ? n : n * 1000); if (isNaN(d)) return showMsg('msg', 'That number is out of range.', true); showMsg('msg', Math.abs(n) > 1e11 ? 'Read as milliseconds.' : 'Read as seconds.'); $('dt').value = loc(d); show(d); });
$('dt').addEventListener('input', () => { const d = new Date($('dt').value); if (isNaN(d)) return; $('ts').value = Math.floor(d / 1000); showMsg('msg', ''); show(d); });
$('nw').onclick = () => { const d = new Date(); $('ts').value = Math.floor(d / 1000); $('dt').value = loc(d); show(d); };
$('nw').click();
}

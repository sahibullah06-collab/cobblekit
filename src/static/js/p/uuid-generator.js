{
function uuid() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16)); b[6] = b[6] & 15 | 64; b[8] = b[8] & 63 | 128;
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
}
function gen() {
  const n = Math.min(500, Math.max(1, Math.round(num('n'))));
  $('o').value = Array.from({ length: n }, () => { let u = uuid(); if ($('nh').checked) u = u.replace(/-/g, ''); if ($('up').checked) u = u.toUpperCase(); return $('br').checked ? '{' + u + '}' : u; }).join('\n');
}
$('go').onclick = gen; ['n', 'up', 'nh', 'br'].forEach(id => $(id).addEventListener('change', gen));
copyBtn('copy', 'o'); gen();
}

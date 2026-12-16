{
const SW = new Set('a an the and or of in on at to for with by is are'.split(' '));
function run() {
  const sep = $('sep').value; let w = $('t').value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, ' and ').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().split(' ').filter(Boolean);
  if ($('stop').checked) w = w.filter((x, i) => i === 0 || !SW.has(x));
  let s = w.join(sep); const mx = Math.max(10, num('max')); if (s.length > mx) { s = s.slice(0, mx); const k = s.lastIndexOf(sep); if (k > 10) s = s.slice(0, k); }
  $('o').value = s;
}
['t', 'sep', 'max', 'stop'].forEach(id => $(id).addEventListener('input', run));
copyBtn('copy', 'o'); run();
}

{
const B = { b2: 2, b8: 8, b10: 10, b16: 16 }, DG = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^\d+$/, 16: /^[0-9a-f]+$/i };
function from(id) {
  let v = $(id).value.trim().replace(/[\s_]/g, '').replace(/^0[xbo]/i, ''); const base = B[id], neg = v.startsWith('-'); if (neg) v = v.slice(1);
  if (!v) return; if (!DG[base].test(v)) return showMsg('msg', 'That is not a valid base ' + base + ' number.', true);
  let n = 0n; for (const c of v.toLowerCase()) n = n * BigInt(base) + BigInt(parseInt(c, 16));
  if (neg) n = -n; showMsg('msg', '');
  for (const k in B) if (k !== id) $(k).value = (B[k] === 16 ? n.toString(16).toUpperCase() : n.toString(B[k]));
}
for (const k in B) $(k).addEventListener('input', () => from(k));
$('tx').addEventListener('input', () => { $('bin').value = [...new TextEncoder().encode($('tx').value)].map(b => b.toString(2).padStart(8, '0')).join(' '); });
$('bin').addEventListener('input', () => { const p = $('bin').value.trim().split(/\s+/).filter(Boolean); if (p.every(x => /^[01]{1,8}$/.test(x))) $('tx').value = new TextDecoder().decode(Uint8Array.from(p.map(x => parseInt(x, 2)))); });
from('b10'); $('tx').dispatchEvent(new Event('input'));
}

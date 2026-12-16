{
const b64 = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))); };
const when = v => { const d = new Date(v * 1000); return isNaN(d) ? v : d.toLocaleString() + ' (' + (d < new Date() ? 'past' : 'future') + ')'; };
function run() {
  const t = $('t').value.trim().replace(/^Bearer\s+/i, ''); $('kv').innerHTML = ''; $('h').value = $('p').value = '';
  if (!t) return showMsg('msg', '');
  const parts = t.split('.'); if (parts.length < 2) return showMsg('msg', 'A JWT has three parts separated by dots.', true);
  try {
    const h = JSON.parse(b64(parts[0])), p = JSON.parse(b64(parts[1])); $('h').value = JSON.stringify(h, null, 2); $('p').value = JSON.stringify(p, null, 2);
    const rows = [['Algorithm', h.alg || '–']]; if (p.iat) rows.push(['Issued', when(p.iat)]); if (p.exp) rows.push(['Expires', when(p.exp)]); if (p.sub) rows.push(['Subject', String(p.sub)]); if (p.iss) rows.push(['Issuer', String(p.iss)]);
    $('kv').innerHTML = rows.map(r => '<div><span>' + r[0] + '</span><b style="font-size:15px">' + esc(r[1]) + '</b></div>').join('');
    showMsg('msg', p.exp && p.exp * 1000 < Date.now() ? 'This token has expired.' : 'Decoded.', p.exp && p.exp * 1000 < Date.now());
  } catch (e) { showMsg('msg', 'This does not look like a valid JWT.', true); }
}
$('t').addEventListener('input', run);
if (!$('t').value) $('t').value = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkNvYmJsZUtpdCIsImlhdCI6MTc2NzIyNTYwMCwiZXhwIjoxODk4NzYxNjAwfQ.sample';
run();
}

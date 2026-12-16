{
const SETS = { u: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', l: 'abcdefghijklmnopqrstuvwxyz', d: '0123456789', s: '!@#$%^&*()-_=+[]{};:,.?/' };
function rnd(n) { const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; }
const shown = () => $('show').checked;
function gen() {
  const len = Math.round(num('len')); $('lenv').textContent = len;
  let sets = Object.keys(SETS).filter(k => $(k).checked).map(k => SETS[k]);
  if ($('sim').checked) sets = sets.map(s => s.replace(/[Il1Oo0]/g, ''));
  if (!sets.length) { $('list').innerHTML = ''; return showMsg('msg', 'Tick at least one type of character.', true); }
  showMsg('msg', '');
  const pool = sets.join(''), out = [], cnt = Math.min(20, Math.max(1, Math.round(num('cnt'))));
  for (let n = 0; n < cnt; n++) {
    const ch = sets.map(s => s[rnd(s.length)]);
    while (ch.length < len) ch.push(pool[rnd(pool.length)]);
    for (let i = ch.length - 1; i > 0; i--) { const j = rnd(i + 1); [ch[i], ch[j]] = [ch[j], ch[i]]; }
    out.push(ch.slice(0, len).join(''));
  }
  $('list').innerHTML = out.map((p, i) => '<div class="pw"><input type="' + (shown() ? 'text' : 'password') + '" class="mono" readonly autocomplete="off" spellcheck="false" value="' + esc(p) + '" id="p' + i + '" aria-label="Password ' + (i + 1) + '"><button type="button" class="alt sm" data-cp="p' + i + '" aria-label="Copy password ' + (i + 1) + '">Copy</button></div>').join('');
  const bits = Math.round(len * Math.log2(pool.length));
  $('str').textContent = 'Strength: ' + (bits < 40 ? 'weak' : bits < 60 ? 'fair' : bits < 80 ? 'strong' : 'very strong') + ' (about ' + bits + ' bits)';
}
async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch (x) {}
  const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.append(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} ta.remove(); return ok;
}
$('list').addEventListener('click', async e => {
  const b = e.target.closest('[data-cp]'); if (!b) return;
  if (await copyText($(b.dataset.cp).value)) { showMsg('msg', ''); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); }
  else { $(b.dataset.cp).type = 'text'; $(b.dataset.cp).select(); showMsg('msg', 'Your browser blocked copying. The password is now shown and selected: press Ctrl+C (or long-press and Copy on a phone).', true); }
});
$('show').addEventListener('change', () => $('list').querySelectorAll('input').forEach(i => { i.type = shown() ? 'text' : 'password'; }));
['len', 'u', 'l', 'd', 's', 'sim', 'cnt'].forEach(id => $(id).addEventListener('input', gen));
$('go').onclick = gen; gen();
}

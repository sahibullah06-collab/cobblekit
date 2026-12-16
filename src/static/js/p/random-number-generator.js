{
const rnd = n => { const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; };
$('go').onclick = () => {
  let lo = Math.round(num('lo')), hi = Math.round(num('hi')); if (lo > hi) [lo, hi] = [hi, lo]; const span = hi - lo + 1, n = Math.min(1000, Math.max(1, Math.round(num('n'))));
  $('msg').textContent = ''; if (span > 4294967295) { $('msg').textContent = 'The range is too large.'; return; }
  if ($('uq').checked && n > span) { $('msg').textContent = 'There are only ' + span + ' different numbers in this range.'; return; }
  let out = []; if ($('uq').checked) { const s = new Set(); while (s.size < n) s.add(lo + rnd(span)); out = [...s]; } else out = Array.from({ length: n }, () => lo + rnd(span));
  if ($('so').checked) out.sort((a, b) => a - b);
  $('out').textContent = n === 1 ? out[0] : out.slice(0, 6).join(', ') + (n > 6 ? ' …' : ''); $('all').value = out.join(', '); $('cnt').textContent = n; $('sum').textContent = fmt(out.reduce((a, b) => a + b, 0));
};
$('go').click();
}

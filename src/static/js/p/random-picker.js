{
const rnd = n => { const a = new Uint32Array(1), lim = Math.floor(0x100000000 / n) * n; do crypto.getRandomValues(a); while (a[0] >= lim); return a[0] % n; };
$('go').onclick = () => {
  let L = $('t').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean); const k = Math.max(1, Math.round(num('n')));
  if (!L.length) return showMsg('msg', 'Add at least one name.', true);
  if (k > L.length) return showMsg('msg', 'You asked for ' + k + ' but the list has only ' + L.length + '.', true);
  const won = []; for (let i = 0; i < k; i++) won.push(L.splice(rnd(L.length), 1)[0]);
  $('out').textContent = won.join(', '); $('hist').insertAdjacentHTML('afterbegin', '<li>' + esc(won.join(', ')) + '</li>');
  if ($('dup').checked) $('t').value = L.join('\n'); showMsg('msg', '');
};
}

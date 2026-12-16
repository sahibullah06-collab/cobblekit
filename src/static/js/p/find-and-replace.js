{
function rx() {
  let f = $('f').value; if (!f) return null;
  if (!$('re').checked) f = f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if ($('ww').checked) f = '(?<![\\p{L}\\p{N}_])(?:' + f + ')(?![\\p{L}\\p{N}_])';
  return new RegExp(f, 'gu' + ($('cs').checked ? '' : 'i'));
}
$('go').onclick = () => {
  try {
    const r = rx(); if (!r) return showMsg('msg', 'Type the text you want to find.', true);
    const s = $('t').value, n = (s.match(r) || []).length, rep = $('r').value;
    $('o').value = $('re').checked ? s.replace(r, rep) : s.replace(r, () => rep);
    showMsg('msg', n ? 'Replaced ' + n + ' match' + (n > 1 ? 'es' : '') + '.' : 'No matches found.');
  } catch (e) { showMsg('msg', 'That pattern is not valid: ' + e.message, true); }
};
copyBtn('copy', 'o');
$('use').onclick = () => { $('t').value = $('o').value; };
}

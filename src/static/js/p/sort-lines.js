{
function lines() { let a = $('t').value.split(/\r?\n/); if ($('trim').checked) a = a.map(l => l.trim()); if ($('empty').checked) a = a.filter(l => l.trim()); return a; }
const coll = () => new Intl.Collator(undefined, { sensitivity: $('ic').checked ? 'base' : 'variant', numeric: true }).compare;
const S = {
  az: a => a.sort(coll()), za: a => a.sort(coll()).reverse(),
  num: a => a.sort((x, y) => (parseFloat(x.replace(/,/g, '')) || 0) - (parseFloat(y.replace(/,/g, '')) || 0)),
  len: a => a.sort((x, y) => x.length - y.length), rev: a => a.reverse(),
  shuf: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
};
document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { $('o').value = S[b.dataset.s](lines()).join('\n'); });
copyBtn('copy', 'o');
}

{
function run() {
  const n = Math.min(10000, Math.max(1, Math.round(num('n')))), t = $('t').value, nb = $('num').checked;
  $('o').value = Array.from({ length: n }, (_, i) => (nb ? (i + 1) + '. ' : '') + t).join($('sep').value);
  $('stat').textContent = fmt($('o').value.length) + ' characters';
}
['t', 'n', 'sep', 'num'].forEach(id => $(id).addEventListener('input', run));
copyBtn('copy', 'o'); run();
}

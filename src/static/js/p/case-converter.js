{
const words = s => s.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, '$1 $2').split(/[^\p{L}\p{N}]+/u).filter(Boolean);
const C = {
  upper: s => s.toUpperCase(), lower: s => s.toLowerCase(),
  title: s => s.toLowerCase().replace(/(^|[\s\-("'])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()),
  sentence: s => s.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu, (m, a, b) => a + b.toUpperCase()),
  camel: s => words(s).map((w, i) => i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase()).join(''),
  snake: s => words(s).map(w => w.toLowerCase()).join('_'),
  kebab: s => words(s).map(w => w.toLowerCase()).join('-'),
  alt: s => [...s].map((ch, i) => i % 2 ? ch.toUpperCase() : ch.toLowerCase()).join('')
};
document.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { $('t').value = C[b.dataset.c]($('t').value); });
copyBtn('copy', 't');
$('clear').onclick = () => { $('t').value = ''; $('t').focus(); };
}

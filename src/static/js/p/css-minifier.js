{
function guard(s, f) { const keep = []; s = s.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, m => '\u0000' + (keep.push(m) - 1) + '\u0000'); s = f(s); return s.replace(/\u0000(\d+)\u0000/g, (m, i) => keep[i]); }
$('go').onclick = () => {
  const a = $('t').value;
  const o = guard(a, s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>+~])\s*/g, '$1').replace(/;}/g, '}').replace(/#([0-9a-f])\1([0-9a-f])\2([0-9a-f])\3\b/gi, '#$1$2$3').trim());
  $('o').value = o; const sb = new Blob([a]).size, sa = new Blob([o]).size; showMsg('msg', sizeText(sb) + ' → ' + sizeText(sa) + ' (' + (sb ? Math.round((1 - sa / sb) * 100) : 0) + '% smaller)');
};
$('beau').onclick = () => { $('o').value = guard($('t').value, s => s.replace(/\s+/g, ' ').replace(/\s*{\s*/g, ' {\n  ').replace(/;\s*/g, ';\n  ').replace(/\s*}\s*/g, '\n}\n').replace(/\n  \n}/g, '\n}').trim()); showMsg('msg', ''); };
copyBtn('copy', 'o'); $('go').click();
}

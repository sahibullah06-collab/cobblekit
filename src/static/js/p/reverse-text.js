{
const FL = { a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z', '.': '˙', ',': "'", '?': '¿', '!': '¡', "'": ',', '(': ')', ')': '(', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '6': '9', '9': '6', '7': 'ㄥ' };
const M = { chars: s => [...s].reverse().join(''), words: s => s.split('\n').map(l => l.split(/(\s+)/).reverse().join('')).join('\n'), lines: s => s.split('\n').reverse().join('\n'), flip: s => [...s.toLowerCase()].map(c => FL[c] || c).reverse().join('') };
document.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { $('o').value = M[b.dataset.m]($('t').value); });
copyBtn('copy', 'o');
}

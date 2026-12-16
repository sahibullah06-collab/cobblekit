{
$('enc').onclick = () => { let s = esc($('t').value); if ($('all').checked) s = [...s].map(c => c.codePointAt(0) > 126 ? '&#' + c.codePointAt(0) + ';' : c).join(''); $('o').value = s; };
$('dec').onclick = () => { const d = new DOMParser().parseFromString('<!doctype html><textarea aria-label="Text">' + $('t').value.replace(/<\/textarea/gi, '&lt;/textarea') + '</textarea>', 'text/html'); $('o').value = d.querySelector('textarea').value; };
copyBtn('copy', 'o');
}

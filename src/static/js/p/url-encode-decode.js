{
$('enc').onclick = () => { $('o').value = $('full').checked ? encodeURI($('t').value) : encodeURIComponent($('t').value); showMsg('msg', ''); };
$('dec').onclick = () => { try { let s = $('t').value; if ($('plus').checked) s = s.replace(/\+/g, ' '); $('o').value = decodeURIComponent(s); showMsg('msg', ''); } catch (e) { showMsg('msg', 'This text has a broken % code and cannot be decoded.', true); } };
copyBtn('copy', 'o');
}

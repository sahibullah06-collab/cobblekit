{
function enc(s) { const b = new TextEncoder().encode(s); let bin = ''; for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode.apply(null, b.subarray(i, i + 0x8000)); let r = btoa(bin); if ($('url').checked) r = r.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); return r; }
function dec(s) { s = s.replace(/\s/g, '').replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))); }
$('enc').onclick = () => { $('o').value = enc($('t').value); showMsg('msg', ''); };
$('dec').onclick = () => { try { $('o').value = dec($('t').value); showMsg('msg', ''); } catch (e) { showMsg('msg', 'This is not valid Base64.', true); } };
copyBtn('copy', 'o');
$('swap').onclick = () => { $('t').value = $('o').value; $('o').value = ''; };
}

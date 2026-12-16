{
const ALG = ['SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'];
let last = null;
async function show(data, label) {
  if (!crypto.subtle) return showMsg('msg', 'Your browser cannot make hashes on this page.', true);
  last = [data, label]; $('src').textContent = label;
  const rows = await Promise.all(ALG.map(async a => {
    let x = [...new Uint8Array(await crypto.subtle.digest(a, data))].map(b => b.toString(16).padStart(2, '0')).join('');
    if ($('up').checked) x = x.toUpperCase();
    return '<div class="pw"><span class="hl">' + a + '</span><input type="text" class="mono" readonly value="' + x + '" aria-label="' + a + '"><button type="button" class="alt sm">Copy</button></div>';
  }));
  $('out').innerHTML = rows.join('');
}
let timer;
$('t').addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(() => show(new TextEncoder().encode($('t').value), 'Hashes of the text above'), 150); });
dropZone($('drop'), '', async f => show(await f.arrayBuffer(), 'Hashes of ' + f.name + ' (' + sizeText(f.size) + ')'));
$('up').onchange = () => last && show(...last);
$('out').addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return; try { await navigator.clipboard.writeText(b.parentElement.querySelector('input').value); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); } catch (x) {} });
show(new TextEncoder().encode(''), 'Hashes of empty text');
}

{
attachSearch(document.getElementById('hs'), document.getElementById('hsr'));
document.getElementById('hsb').addEventListener('click', () => { const a = document.querySelector('#hsr a'); if (a) location.href = a.getAttribute('href'); });
if (location.hash === '#search') document.getElementById('hs').focus({ preventScroll: true });
const tile = t => `<a class="tl" href="${t[1]}"><i style="background:${t[4]}">${toolIcon(t[5])}</i><div><b>${esc(t[2])}</b><span>${esc(t[3])}</span></div></a>`;
let recent = []; try { recent = JSON.parse(localStorage.getItem('ck:recent') || '[]'); } catch (e) {}
const rt = recent.map(p => TOOLS.find(t => t[1] === p)).filter(Boolean).slice(0, 4);
if (rt.length) { document.getElementById('t-recent').innerHTML = rt.map(tile).join(''); document.getElementById('recent').hidden = false; }
document.getElementById('clear-recent').addEventListener('click', () => { try { localStorage.removeItem('ck:recent'); } catch (e) {} document.getElementById('recent').hidden = true; });
}

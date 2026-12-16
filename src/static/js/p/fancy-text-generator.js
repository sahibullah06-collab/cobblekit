{
const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', D = '0123456789';
const map = (up, low, dig) => ch => { const i = A.indexOf(ch); if (i >= 0) return String.fromCodePoint((i < 26 ? up : low) + (i % 26)); const d = D.indexOf(ch); return d >= 0 && dig ? String.fromCodePoint(dig + d) : ch; };
const FIX = { 'Script': { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' }, 'Italic': { h: 'ℎ' }, 'Double-struck': { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' }, 'Gothic': { C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ' } };
const S = [['Bold', 0x1D400, 0x1D41A, 0x1D7CE], ['Italic', 0x1D434, 0x1D44E], ['Bold italic', 0x1D468, 0x1D482], ['Script', 0x1D49C, 0x1D4B6], ['Bold script', 0x1D4D0, 0x1D4EA], ['Gothic', 0x1D504, 0x1D51E], ['Double-struck', 0x1D538, 0x1D552, 0x1D7D8], ['Sans bold', 0x1D5D4, 0x1D5EE, 0x1D7EC], ['Monospace', 0x1D670, 0x1D68A, 0x1D7F6]];
const extra = [['Circled', s => [...s].map(c => { const i = A.indexOf(c); return i >= 0 ? String.fromCodePoint((i < 26 ? 0x24B6 : 0x24D0) + i % 26) : c; }).join('')], ['Small caps', s => [...s.toLowerCase()].map(c => ('ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ')['abcdefghijklmnopqrstuvwxyz'.indexOf(c)] || c).join('')], ['Strikethrough', s => [...s].map(c => c + '\u0336').join('')], ['Underline', s => [...s].map(c => c + '\u0332').join('')], ['Wide', s => [...s].map(c => c >= '!' && c <= '~' ? String.fromCharCode(c.charCodeAt(0) + 0xFEE0) : c === ' ' ? '\u3000' : c).join('')]];
function run() {
  const t = $('t').value || 'Type something';
  const rows = S.map(([n, u, l, d]) => [n, [...t].map(c => (FIX[n] && FIX[n][c]) || map(u, l, d)(c)).join('')]).concat(extra.map(([n, f]) => [n, f(t)]));
  $('out').innerHTML = rows.map(([n, v], i) => '<div class="pw"><span class="hl">' + n + '</span><input type="text" readonly value="' + esc(v) + '" id="f' + i + '" aria-label="' + n + '"><button type="button" class="alt sm" data-cp="f' + i + '">Copy</button></div>').join('');
}
$('t').addEventListener('input', run);
$('out').addEventListener('click', async e => { const b = e.target.closest('[data-cp]'); if (!b) return; try { await navigator.clipboard.writeText($(b.dataset.cp).value); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); } catch (x) {} });
run();
}

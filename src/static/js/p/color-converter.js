{
const hexToRgb = h => { h = h.replace('#', '').trim(); if (h.length === 3) h = [...h].map(c => c + c).join(''); return /^[0-9a-f]{6}$/i.test(h) ? [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)) : null; };
const rgbToHex = (r, g, b) => '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
function rgbToHsl(r, g, b) { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; } return [Math.round(h), Math.round(s * 100), Math.round(l * 100)]; }
function hslToRgb(h, s, l) { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return [f(0), f(8), f(4)].map(v => v * 255); }
const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
function set(rgb, src) {
  const [r, g, b] = rgb.map(v => Math.max(0, Math.min(255, Math.round(v)))), hex = rgbToHex(r, g, b);
  if (src !== 'pick') $('pick').value = hex;
  if (src !== 'hex') $('hex').value = hex.toUpperCase();
  if (src !== 'rgb') $('rgb').value = 'rgb(' + r + ', ' + g + ', ' + b + ')';
  const [h, s, l] = rgbToHsl(r, g, b); if (src !== 'hsl') $('hsl').value = 'hsl(' + h + ', ' + s + '%, ' + l + '%)';
  const k = 1 - Math.max(r, g, b) / 255, cm = k === 1 ? [0, 0, 0] : [r, g, b].map(v => Math.round((1 - v / 255 - k) / (1 - k) * 100));
  $('cmyk').textContent = 'cmyk(' + cm.join('%, ') + '%, ' + Math.round(k * 100) + '%)';
  $('sw').style.background = hex;
  const L = lum([r, g, b]), cw = (1.05) / (L + .05), cb = (L + .05) / .05;
  $('contrast').textContent = 'Contrast with white text: ' + cw.toFixed(2) + ':1 · with black text: ' + cb.toFixed(2) + ':1 (4.5:1 or more is easy to read)';
  showMsg('msg', '');
}
const nums = s => (s.match(/-?\d+(\.\d+)?/g) || []).map(Number);
$('pick').oninput = () => set(hexToRgb($('pick').value), 'pick');
$('hex').oninput = () => { const c = hexToRgb($('hex').value); c ? set(c, 'hex') : showMsg('msg', 'Type a HEX color like #6D3DF5.', true); };
$('rgb').oninput = () => { const n = nums($('rgb').value); n.length >= 3 ? set(n.slice(0, 3), 'rgb') : showMsg('msg', 'Type RGB like rgb(109, 61, 245).', true); };
$('hsl').oninput = () => { const n = nums($('hsl').value); n.length >= 3 ? set(hslToRgb(n[0], n[1], n[2]), 'hsl') : showMsg('msg', 'Type HSL like hsl(255, 90%, 60%).', true); };
document.querySelectorAll('[data-cp]').forEach(b => b.onclick = async () => { try { await navigator.clipboard.writeText($(b.dataset.cp).value); b.textContent = 'Copied'; setTimeout(() => b.textContent = 'Copy', 1200); } catch (x) {} });
set(hexToRgb($('pick').value), '');
}

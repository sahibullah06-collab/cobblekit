{
const R = { email: /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, url: /\b(?:https?:\/\/|www\.)[^\s<>"')\]]+/gi, phone: /\+?\d[\d\s().-]{7,}\d/g, num: /-?\d+(?:[.,]\d+)*/g, tag: /#[\p{L}\p{N}_]+/gu };
document.querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
  let f = ($('t').value.match(R[b.dataset.k]) || []).map(s => s.replace(/[.,;:]+$/, '')); if (b.dataset.k === 'email') f = f.map(s => s.toLowerCase());
  if ($('uniq').checked) f = [...new Set(f)];
  $('o').value = f.join('\n'); showMsg('msg', f.length + ' found.');
});
copyBtn('copy', 'o');
}

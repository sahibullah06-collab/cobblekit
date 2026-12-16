{
const mins = s => { const [h, m] = (s || '0:0').split(':').map(Number); return h * 60 + m; };
const hm = m => Math.floor(m / 60) + 'h ' + String(Math.round(m % 60)).padStart(2, '0') + 'm';
function calc() {
  let d = mins($('b').value) - mins($('a').value); if (d < 0) d += 1440; d = Math.max(0, d - num('brk'));
  $('out').textContent = hm(d); $('dh').textContent = (d / 60).toFixed(2); $('pay').textContent = num('rate') ? rs2(d / 60 * num('rate')) : '–';
  let t = mins($('t0').value) + +$('sg').value * (num('ah') * 60 + num('am')), day = Math.floor(t / 1440); t = ((t % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60), m = t % 60; $('ad').textContent = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ' (' + ((h % 12) || 12) + ':' + String(m).padStart(2, '0') + (h < 12 ? ' AM' : ' PM') + ')' + (day ? (day > 0 ? ' +' : ' ') + day + ' day' + (Math.abs(day) > 1 ? 's' : '') : '');
}
remember(['a', 'b', 'brk', 'rate', 't0', 'sg', 'ah', 'am'], calc);
}

{
const STOP = new Set('the a an and or but of to in on at for with is are was were be been it this that as by from your you our we they he she his her its not have has had do does did will would can could should there their them then than so if into about'.split(' '));
function calc() {
  const t = $('t').value, words = t.match(/\S+/g) || [], w = words.length;
  const sent = (t.match(/[^.!?\n]+[.!?]+/g) || []).length || (t.trim() ? 1 : 0);
  const para = t.split(/\n\s*\n/).filter(s => s.trim()).length;
  const mins = m => !w ? '0 min' : m < 1 ? 'under 1 min' : Math.round(m) + ' min';
  $('res').innerHTML = [['Words', fmt(w)], ['Characters', fmt([...t].length)], ['Characters without spaces', fmt([...t.replace(/\s/g, '')].length)], ['Sentences', fmt(sent)], ['Paragraphs', fmt(para)], ['Reading time', mins(w / 200)], ['Speaking time', mins(w / 130)]].map(r => '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>').join('');
  const cnt = {};
  for (const x of t.toLowerCase().match(/[\p{L}\p{N}']+/gu) || []) if (x.length > 2 && !STOP.has(x)) cnt[x] = (cnt[x] || 0) + 1;
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 8);
  $('top').textContent = top.length ? top.map(([k, v]) => k + ' (' + v + ')').join(', ') : '–';
}
remember(['t'], calc);
}

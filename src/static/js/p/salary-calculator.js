{
function calc() {
  const a = num('a'), h = Math.max(1, num('h')), dpw = Math.max(1, num('d')), per = $('per').value;
  const yr = { year: a, month: a * 12, week: a * 52, day: a * dpw * 52, hour: a * h * 52 }[per];
  $('out').textContent = rs(yr); $('mo').textContent = rs(yr / 12); $('wk').textContent = rs(yr / 52);
  const workDays = Math.max(1, dpw * 52 - num('hol'));
  $('dy').textContent = rs(yr / workDays);
  const hr = yr / (workDays * h / dpw);
  $('hr').textContent = hr < 100 ? rs2(hr) : rs(hr);
}
remember(['a', 'per', 'h', 'd', 'hol'], calc);
$('per').addEventListener('change', calc);
}

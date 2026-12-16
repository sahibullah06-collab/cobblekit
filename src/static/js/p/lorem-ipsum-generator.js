{
const W = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nulla gravida orci a odio nullam varius turpis et commodo pharetra'.split(' ');
const pick = () => W[Math.floor(Math.random() * W.length)];
function sentence() { const n = 6 + Math.floor(Math.random() * 9), w = Array.from({ length: n }, pick); if (n > 9) w[Math.floor(n / 2)] += ','; const s = w.join(' '); return s[0].toUpperCase() + s.slice(1) + '.'; }
function gen() {
  const P = Math.min(50, Math.max(1, Math.round(num('p')))), S = Math.min(20, Math.max(1, Math.round(num('s'))));
  const ps = Array.from({ length: P }, () => Array.from({ length: S }, sentence));
  if ($('start').checked) ps[0][0] = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.';
  const t = ps.map(p => p.join(' '));
  $('o').value = $('fmt').value === 'html' ? t.map(p => '<p>' + p + '</p>').join('\n') : t.join('\n\n');
}
$('go').onclick = gen; ['p', 's', 'fmt', 'start'].forEach(id => $(id).addEventListener('change', gen));
copyBtn('copy', 'o'); gen();
}

{
const view = document.getElementById('view'), msg = document.getElementById('msg');
let doc = null, scale = 1, token = 0;
const io = new IntersectionObserver(ents => { for (const e of ents) if (e.isIntersecting) draw(e.target); }, { root: view, rootMargin: '600px' });
async function draw(c) {
  if (c.dataset.s == scale) return;
  c.dataset.s = scale;
  const page = await doc.getPage(+c.dataset.p);
  const vp = page.getViewport({ scale: scale * (window.devicePixelRatio || 1) });
  c.width = vp.width; c.height = vp.height;
  c.style.width = vp.width / (window.devicePixelRatio || 1) + 'px';
  await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
}
async function layout() {
  const t = ++token;
  document.getElementById('zoom').textContent = Math.round(scale * 100) + '%';
  io.disconnect();
  view.innerHTML = '';
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    if (t !== token) return;
    const vp = page.getViewport({ scale });
    const c = document.createElement('canvas');
    c.dataset.p = i; c.style.width = vp.width + 'px'; c.style.height = vp.height + 'px';
    view.append(c); io.observe(c);
  }
}
async function open(file) {
  msg.innerHTML = '<p class="msg">Opening file…</p>';
  try {
    doc = await openPdf(file, 5000);
    document.getElementById('total').textContent = doc.numPages;
    document.getElementById('go').max = doc.numPages;
    document.getElementById('name').textContent = file.name;
    document.getElementById('ui').hidden = false;
    msg.innerHTML = '';
    await fit();
  } catch (e) { msg.innerHTML = '<p class="msg err">This file could not be opened. Is it a valid PDF? ' + esc(e.message) + '</p>'; }
}
async function fit() { const p = await doc.getPage(1); scale = Math.max(0.3, (view.clientWidth - 30) / p.getViewport({ scale: 1 }).width); layout(); }
dropZone(document.getElementById('drop'), 'pdf', open);
document.getElementById('in').onclick = () => { scale = Math.min(5, scale * 1.2); layout(); };
document.getElementById('out').onclick = () => { scale = Math.max(0.25, scale / 1.2); layout(); };
document.getElementById('fit').onclick = fit;
document.getElementById('go').addEventListener('change', e => { const c = view.querySelector('canvas[data-p="' + e.target.value + '"]'); if (c) view.scrollTo({ top: c.offsetTop - view.offsetTop - 10 }); });
view.addEventListener('scroll', () => { for (const c of view.children) if (c.offsetTop - view.offsetTop + c.offsetHeight > view.scrollTop + 40) { document.getElementById('go').value = c.dataset.p; break; } });
}

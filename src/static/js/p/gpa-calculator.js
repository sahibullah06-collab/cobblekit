{
const G = [['A+', 4], ['A', 4], ['A-', 3.7], ['B+', 3.3], ['B', 3], ['B-', 2.7], ['C+', 2.3], ['C', 2], ['C-', 1.7], ['D+', 1.3], ['D', 1], ['F', 0]];
let n = 0;
function addRow(name = '', g = 'A', c = 3) {
  const i = n++; $('rows').insertAdjacentHTML('beforeend', '<div class="grow" id="row' + i + '"><input type="text" placeholder="Course ' + (i + 1) + '" value="' + esc(name) + '" aria-label="Course name"><select aria-label="Grade">' + G.map(x => '<option' + (x[0] === g ? ' selected' : '') + '>' + x[0] + '</option>').join('') + '</select><input type="number" min="0" max="100" step="0.5" value="' + c + '" aria-label="Credit hours"><button type="button" class="alt sm" aria-label="Remove course">✕</button></div>');
  calc();
}
function calc() {
  let pts = 0, cr = 0;
  $('rows').querySelectorAll('.grow').forEach(r => { const g = G.find(x => x[0] === r.querySelector('select').value)[1], c = Math.min(100, Math.max(0, parseFloat(r.querySelector('input[type=number]').value) || 0)); pts += g * c; cr += c; });
  $('out').textContent = cr ? (pts / cr).toFixed(2) : '–'; $('cr').textContent = fmt(cr, 1).replace(/\.0$/, '');
  const pc = num('pc'), all = cr + pc; $('cg').textContent = all ? ((pts + num('pg') * pc) / all).toFixed(2) : '–';
}
$('rows').addEventListener('input', calc); $('rows').addEventListener('change', calc);
$('rows').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { b.parentElement.remove(); calc(); } });
$('add').onclick = () => addRow(); ['pg', 'pc'].forEach(id => $(id).addEventListener('input', calc));
addRow('Mathematics', 'A', 3); addRow('English', 'B+', 3); addRow('Physics', 'A-', 4); addRow('Computer', 'B', 3);
}

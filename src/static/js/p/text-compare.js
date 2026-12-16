{
$('go').onclick = () => {
  const A = $('a').value.split(/\r?\n/), B = $('b').value.split(/\r?\n/);
  if (A.length * B.length > 4e6) return showMsg('msg', 'These texts are too long to compare here. Try up to about 2,000 lines each.', true);
  const k = s => { if ($('iw').checked) s = s.replace(/\s+$/, ''); return $('ic').checked ? s.toLowerCase() : s; };
  const a = A.map(k), b = B.map(k), n = a.length, m = b.length, L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, out = [], add = 0, del = 0;
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { out.push('<div class="same"><i>' + (j + 1) + '</i>' + esc(B[j]) + '</div>'); i++; j++; }
    else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out.push('<div class="add"><i>+' + (j + 1) + '</i>' + esc(B[j]) + '</div>'); j++; add++; }
    else { out.push('<div class="del"><i>−' + (i + 1) + '</i>' + esc(A[i]) + '</div>'); i++; del++; }
  }
  $('out').innerHTML = out.join('');
  showMsg('msg', add || del ? add + ' line' + (add === 1 ? '' : 's') + ' added, ' + del + ' removed.' : 'The two texts are the same.');
};
}

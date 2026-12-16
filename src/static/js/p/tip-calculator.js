{
function calc() {
  const b = num('b'), tip = b * num('t') / 100, n = Math.max(1, Math.round(num('n')));
  $('out').textContent = rs((b + tip) / n); $('tip').textContent = rs(tip); $('tot').textContent = rs(b + tip); $('tpp').textContent = rs(tip / n);
}
remember(['b', 't', 'n'], calc);
}

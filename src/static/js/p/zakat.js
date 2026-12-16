{
document.getElementById('f').addEventListener('submit', e => e.preventDefault());
function calc() {
  const net = num('cash') + num('gold') + num('silver') + num('inv') + num('owed') - num('debt');
  const nisab = num('nisab');
  const due = net > 0 && net >= nisab && nisab > 0 ? net * 0.025 : 0;
  document.getElementById('out').textContent = rs(due);
  document.getElementById('net').textContent = rs(net);
  document.getElementById('nb').textContent = nisab ? rs(nisab) : 'Enter nisab';
  document.getElementById('st').textContent = !nisab ? '–' : net >= nisab ? 'Above nisab' : 'Below nisab';
  document.getElementById('msg').textContent = !nisab ? 'Enter the nisab value to see the result.' : net >= nisab ? 'Your wealth is above the nisab, so zakat is due.' : 'Your wealth is below the nisab, so zakat is not due.';
}
remember(['cash', 'gold', 'silver', 'inv', 'owed', 'debt', 'nisab'], calc);
}

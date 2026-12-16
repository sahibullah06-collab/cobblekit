{
function calc() {
  const a = num('a'), r = num('r') / 100, add = $('m').value === 'add', net = add ? a : a / (1 + r), tax = net * r;
  $('out').parentElement.firstChild.textContent = add ? 'Price with tax' : 'Price with tax (as entered)';
  $('out').textContent = rs(net + tax); $('net').textContent = rs(net); $('tax').textContent = rs(tax);
}
remember(['a', 'r', 'm'], calc);
$('m').addEventListener('change', calc);
}

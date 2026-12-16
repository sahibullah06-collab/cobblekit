{
let data = '', file = null;
function show() {
  const m = $('mode').value, raw = data.slice(data.indexOf(',') + 1);
  $('o').value = m === 'raw' ? raw : m === 'img' ? '<img src="' + data + '" alt="">' : m === 'css' ? 'background-image: url("' + data + '");' : data;
}
dropZone($('drop'), 'img', f => {
  if (!/^image\//.test(f.type)) return showMsg('msg', 'Please choose an image file.', true);
  const r = new FileReader();
  r.onload = () => { data = r.result; file = f; $('opts').hidden = false; $('orig').textContent = f.name + ' · ' + sizeText(f.size) + ' → ' + sizeText(data.length) + ' of text'; showMsg('msg', f.size > 200000 ? 'Tip: Base64 makes files about one third larger. It is best for small images and icons.' : ''); show(); };
  r.readAsDataURL(f);
});
$('mode').onchange = show;
copyBtn('copy', 'o');
}

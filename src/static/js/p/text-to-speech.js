{
const synth = window.speechSynthesis;
if (!synth) { showMsg('msg', 'Your browser does not support text to speech. Try Chrome, Edge or Safari.', true); }
else {
  let list = [];
  const note = $('vnote');
  const warn = () => {
    const v = list[+$('v').value];
    const online = v && v.localService === false;
    note.hidden = !online;
    note.textContent = online ? 'This is an online voice. Your browser sends the text to its maker (for example Google or Microsoft) to make the audio. CobbleKit does not receive it. Choose a voice marked "on this device" to keep your text on your device.' : '';
  };
  const voices = () => {
    list = synth.getVoices();
    if (!list.length) { $('v').innerHTML = '<option value="-1">Default voice (loading voices…)</option>'; note.hidden = true; return; }
    const prev = $('v').value;
    let pick = list.findIndex(x => x.default && x.localService); if (pick < 0) pick = list.findIndex(x => x.localService); if (pick < 0) pick = 0;
    $('v').innerHTML = list.map((x, i) => '<option value="' + i + '"' + (i === pick ? ' selected' : '') + '>' + esc(x.name + ' (' + x.lang + ') · ' + (x.localService ? 'on this device' : 'online')) + '</option>').join('');
    if (prev !== null && +prev >= 0 && list[+prev]) $('v').value = prev;
    warn();
  };
  voices(); synth.addEventListener ? synth.addEventListener('voiceschanged', voices) : (synth.onvoiceschanged = voices);
  setTimeout(() => { if (!synth.getVoices().length) $('v').innerHTML = '<option value="-1">Default voice of your device</option>'; }, 2500);
  $('v').addEventListener('change', warn);
  $('rate').oninput = () => { $('rv').textContent = $('rate').value; };
  $('pitch').oninput = () => { $('pv').textContent = $('pitch').value; };
  $('speak').onclick = () => {
    synth.cancel(); const t = $('t').value.trim(); if (!t) return showMsg('msg', 'Type some text first.', true);
    const u = new SpeechSynthesisUtterance(t), v = list[+$('v').value];
    if (v) { u.voice = v; u.lang = v.lang; } u.rate = num('rate'); u.pitch = num('pitch');
    u.onend = () => showMsg('msg', ''); synth.speak(u); showMsg('msg', 'Reading…');
  };
  $('pause').onclick = () => synth.paused ? synth.resume() : synth.pause();
  $('stop').onclick = () => { synth.cancel(); showMsg('msg', ''); };
}
}

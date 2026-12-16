{
$('cf').addEventListener('submit', e => {
  e.preventDefault();
  const m = $('cmsg').value.trim();
  if (!m) return showMsg('msg', 'Please write your message first.', true);
  const ref = 'CK-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
  const subject = $('ctopic').value + ' [' + ref + ']';
  const body = m + '\n\nTool or page: ' + ($('ctool').value.trim() || '-') + '\nBrowser: ' + navigator.userAgent + '\nReference: ' + ref;
  location.href = 'mailto:contact@cobblekit.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  showMsg('msg', 'Your email app should open now. Your reference number is ' + ref + '. If nothing opened, write to contact@cobblekit.com and quote this number.');
});
}

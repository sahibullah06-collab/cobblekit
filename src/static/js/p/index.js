{
attachSearch(document.getElementById('hs'), document.getElementById('hsr'));
document.getElementById('hsb').addEventListener('click', () => { const a = document.querySelector('#hsr a'); if (a) location.href = a.getAttribute('href'); });
if (location.hash === '#search') document.getElementById('hs').focus({ preventScroll: true });
}

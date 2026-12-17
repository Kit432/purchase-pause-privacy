const invite = document.getElementById('invite');
const address = document.getElementById('address');
const copy = document.getElementById('copy');
const note = document.getElementById('notice');
const routes = new Map([['ig','Instagram'],['tt','TikTok'],['yt','YouTube'],['reddit','Reddit'],['quiz','Quiz'],['creator','Creator']]);
const src = routes.get(new URLSearchParams(location.search).get('from'));
if (src) {
  const link = new URL(invite.href);
  link.searchParams.set('subject', 'PAUSE — Android test (' + src + ')');
  invite.href = link.href.replaceAll('+','%20');
}
copy.hidden = false;
copy.addEventListener('click',async () => {
  try {
    await navigator.clipboard.writeText(address.textContent);
    note.textContent='Address copied. Use PAUSE as the subject.';
  } catch {
    const range=document.createRange();
    range.selectNodeContents(address);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    note.textContent='Address selected. Use Copy, then open your email app.';
  }
});

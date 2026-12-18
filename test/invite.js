const address = document.getElementById('address');
const copy = document.getElementById('copy');
const note = document.getElementById('notice');
const routes = new Map([['ig','Instagram'],['tt','TikTok'],['yt','YouTube'],['reddit','Reddit'],['quiz','Quiz'],['creator','Creator']]);
const src = routes.get(new URLSearchParams(location.search).get('from'));
if (src) address.href += '%20(' + encodeURIComponent(src) + ')';
copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address.textContent);
    note.textContent = 'Email address copied.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    note.textContent = 'Address selected. Use Copy, then open your email app.';
  }
});

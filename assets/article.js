const copyButton = document.querySelector('#copy-article-link');
copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  const status = document.querySelector('#copy-link-status');
  try {
    await navigator.clipboard.writeText(document.querySelector('link[rel="canonical"]').href);
    status.textContent = 'Article link copied.';
  } catch {
    status.textContent = 'Could not copy the link. You can copy the address from your browser.';
  }
});

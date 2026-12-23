const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());

const copyButton = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
if (copyButton && copyStatus) {
  copyButton.addEventListener('click', async () => {
    const email = copyButton.dataset.email;
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      copyStatus.textContent = 'Email copied.';
    } catch {
      copyStatus.textContent = email;
    }
  });
}

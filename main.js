(() => {
  const raw = typeof window.NECKMATE_FORM_URL === 'string' ? window.NECKMATE_FORM_URL.trim() : '';
  if (!raw) return;
  try {
    const url = new URL(raw);
    const isGoogleForm = url.protocol === 'https:' && (url.hostname === 'forms.gle' || (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')));
    if (!isGoogleForm) return;
    const link = document.querySelector('#form-link');
    link.href = url.href;
    link.hidden = false;
    document.querySelector('#form-unavailable').hidden = true;
    document.querySelector('#form-status').textContent = 'Googleフォーム（別タブ）を開きます。';
  } catch (_) { /* Keep application disabled while no valid form URL is configured. */ }
})();

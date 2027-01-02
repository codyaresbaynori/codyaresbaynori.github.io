// This form collects explicit opt-in requests for manual processing.
// An accepted request does not mean an address is already enrolled.
(() => {
  const form = document.getElementById('signup-form');
  if (!form || !window.fetch || !window.AbortController) return;
  const status = form.querySelector('.signup-status');
  const button = form.querySelector('button');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (button.disabled || !form.reportValidity()) return;
    const body = new FormData(form);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    button.disabled = true;
    form.elements.email.readOnly = true;
    status.textContent = 'Submitting your request…';
    try {
      const response = await fetch(form.action, {
        method: 'POST', body, headers: {Accept: 'application/json'}, signal: controller.signal
      });
      const data = await response.json();
      if (!response.ok || !data || data.ok === false || data.success === false || data.error || data.errors?.length) {
        throw new Error('Request not confirmed');
      }
      form.reset();
      status.textContent = 'Thanks. Your request to join the email list has been received.';
    } catch {
      status.textContent = 'Your signup couldn’t be confirmed. Please try again or email contact@codyaresbaynori.com.';
    } finally {
      clearTimeout(timeout);
      form.elements.email.readOnly = false;
      button.disabled = false;
    }
  });
})();

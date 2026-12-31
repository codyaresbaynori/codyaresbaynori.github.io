(() => {
  const grid = document.querySelector('.issues');
  const panel = document.getElementById('issue-panel');
  const hint = panel.querySelector('.panel-hint');
  const items = [...grid.querySelectorAll('.issue')].map(card => ({
    card, button: card.querySelector('button'), detail: card.querySelector('.issue-detail')
  }));
  let pinned = null;
  let preview = null;

  // A preview changes the visible article only. A press is the user's persistent choice.
  function show(item) {
    preview = item;
    const shown = preview || pinned;
    hint.hidden = !!shown;
    for (const entry of items) {
      entry.card.classList.toggle('is-open', entry === shown);
      entry.button.setAttribute('aria-pressed', String(entry === pinned));
      entry.detail.hidden = entry !== shown;
    }
  }
  for (const item of items) {
    const {button, detail} = item;
    detail.hidden = true;
    panel.append(detail);
    button.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') show(item);
    });
    button.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && preview === item) show(null);
    });
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) show(item);
    });
    button.addEventListener('blur', () => {
      if (preview === item) show(null);
    });
    button.addEventListener('click', () => {
      pinned = pinned === item ? null : item;
      show(null);
      if (!pinned) return;
      const rect = panel.getBoundingClientRect();
      // When the detail is offscreen, bring it into view without moving focus.
      if (rect.bottom > window.innerHeight || rect.top < 0) {
        panel.scrollIntoView({block: rect.height + 32 > window.innerHeight ? 'start' : 'nearest'});
      }
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && (pinned || preview)) {
      pinned = null;
      show(null);
    }
  });
  grid.classList.add('interactive');
})();

(() => {
  const mast = document.querySelector('.masthead');
  const toggle = mast.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  const mobile = window.matchMedia('(max-width: 620px)');
  function setOpen(open) {
    mast.classList.toggle('open', open);
    toggle.textContent = open ? 'Close menu' : 'Open menu';
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', () => setOpen(!mast.classList.contains('open')));
  nav.addEventListener('click', () => setOpen(false));
  document.addEventListener('click', e => {
    if (!mast.contains(e.target)) setOpen(false);
  });
  mast.addEventListener('focusout', e => {
    if (e.relatedTarget && !mast.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && mast.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener?.('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
  mast.classList.add('collapsible');
})();

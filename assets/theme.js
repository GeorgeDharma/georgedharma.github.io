(() => {
  const key = 'george-dharma-portfolio-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const stylesheet = document.getElementById('dark-theme-styles');
  const systemMedia = stylesheet.media;
  const browserColor = document.querySelector('meta[name="theme-color"]');
  let choice = null;
  let control;

  function readChoice() {
    try {
      const saved = window.localStorage.getItem(key);
      choice = saved === 'light' || saved === 'dark' ? saved : null;
    } catch {
      // The switch still works on this page when browser storage is unavailable.
    }
  }

  function render() {
    const dark = choice ? choice === 'dark' : system.matches;
    const media = choice === null ? systemMedia : dark ? 'screen' : 'not all';
    if (stylesheet.media !== media) stylesheet.media = media;
    browserColor.content = dark ? '#191e22' : '#f6f2eb';
    if (control) {
      control.setAttribute('aria-checked', String(dark));
      control.title = dark ? 'Switch to light theme' : 'Switch to dark theme';
    }
  }

  readChoice();
  render();
  document.addEventListener('DOMContentLoaded', () => {
    control = document.querySelector('.theme-switch');
    render();
    control.hidden = false;
    control.addEventListener('click', () => {
      choice = control.getAttribute('aria-checked') === 'true' ? 'light' : 'dark';
      render();
      try {
        window.localStorage.setItem(key, choice);
      } catch {
        // Keep the new setting for the current page.
      }
    });
  });
  system.addEventListener('change', render);
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) {
      readChoice();
      render();
    }
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      readChoice();
      render();
    }
  });
})();

(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    btn.textContent = theme === 'dark' ? '[ THEME: LIGHT ]' : '[ THEME: DARK ]';
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    try {
      localStorage.setItem('nb-theme', theme);
    } catch (e) {
      /* ignore storage restrictions */
    }
  }

  applyTheme(getTheme());

  btn.addEventListener('click', function () {
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 't' || e.key === 'T') {
      applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
    }
  });
})();

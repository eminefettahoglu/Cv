(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');

  if (!toggleBtn || !label) return;

  function syncThemeUI(isDark) {
    toggleBtn.setAttribute('aria-pressed', String(isDark));
    toggleBtn.setAttribute('aria-label', isDark ? 'Açık moda geç' : 'Koyu moda geç');
    label.textContent = isDark ? 'Açık Mod' : 'Koyu Mod';
  }

  syncThemeUI(root.getAttribute('data-theme') === 'dark');

  toggleBtn.addEventListener('click', function () {
    const nextIsDark = root.getAttribute('data-theme') !== 'dark';

    if (nextIsDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    try {
      localStorage.setItem('cv-theme', nextIsDark ? 'dark' : 'light');
    } catch (e) {}

    syncThemeUI(nextIsDark);
  });
})();

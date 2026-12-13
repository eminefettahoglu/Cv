(function () {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const label = document.getElementById('theme-label');

  if (toggleBtn && label) {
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
  }

  // Sertifika ve belge önizleme penceresi
  const modal = document.getElementById('cert-modal');
  const modalImg = document.getElementById('cert-modal-img');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalMeta = document.getElementById('cert-modal-meta');
  const modalOpenLink = document.getElementById('cert-modal-open');
  const modalCloseBtn = document.getElementById('cert-modal-close');

  if (!modal || !modalImg || !modalTitle || !modalMeta || !modalOpenLink || !modalCloseBtn) {
    return;
  }

  let lastTrigger = null;

  function openModal(trigger) {
    const src = trigger.getAttribute('data-cert-src');
    const title = trigger.getAttribute('data-cert-title') || '';
    const meta = trigger.getAttribute('data-cert-meta') || '';
    if (!src) return;

    lastTrigger = trigger;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalMeta.textContent = meta;
    modalOpenLink.href = src;

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    modalImg.src = '';
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-cert-src]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn);
    });
  });

  modalCloseBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', function (event) {
    if (event.target && event.target.getAttribute('data-close-modal') === 'true') {
      closeModal();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
})();

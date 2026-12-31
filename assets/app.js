(() => {
  'use strict';

  const WA_NUMBER = '593999772205';

  // 1. Mobile Navigation Drawer
  const toggleBtn = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');

  if (toggleBtn && drawer) {
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
        toggleBtn.focus();
      }
    });
  }

  // 2. Hero Interactive Preview Tabs (Accessible + Keyboard Arrows)
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"][data-preview-target]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"][data-preview-panel]'));

  function activateTab(tab) {
    const target = tab.getAttribute('data-preview-target');
    tabButtons.forEach((btn) => {
      const selected = btn === tab;
      btn.setAttribute('aria-selected', String(selected));
      btn.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const matches = panel.getAttribute('data-preview-panel') === target;
      panel.hidden = !matches;
    });
  }

  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateTab(btn));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight'
          ? (idx + 1) % tabButtons.length
          : (idx - 1 + tabButtons.length) % tabButtons.length;
        activateTab(tabButtons[nextIdx]);
        tabButtons[nextIdx].focus();
      }
    });
  });

  // 3. Interactive WhatsApp Quote Configurator
  const serviceEl = document.getElementById('q-service');
  const bizTypeEl = document.getElementById('q-biztype');
  const bizNameEl = document.getElementById('q-bizname');
  const cityEl = document.getElementById('q-city');
  const previewTextEl = document.getElementById('q-preview-text');
  const waCtaEl = document.getElementById('q-wa-cta');

  function updateQuoteLink() {
    if (!serviceEl || !bizTypeEl || !waCtaEl) return;
    const service = serviceEl.value;
    const bizType = bizTypeEl.value;
    const bizName = (bizNameEl && bizNameEl.value.trim()) || '';
    const city = (cityEl && cityEl.value.trim()) || '';

    const parts = [
      'Hola EcuadorDigital Express, quiero solicitar información para mi negocio.',
      `Servicio de interés: ${service} ($50 USD).`,
      `Tipo de negocio: ${bizType}.`,
    ];
    if (bizName) parts.push(`Nombre del negocio: ${bizName}.`);
    if (city) parts.push(`Ciudad: ${city}.`);
    parts.push('Sección: Configurador de cotización.');

    const msg = parts.join(' ');
    if (previewTextEl) previewTextEl.textContent = msg;
    waCtaEl.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  }

  [serviceEl, bizTypeEl, bizNameEl, cityEl].forEach((el) => {
    if (!el) return;
    el.addEventListener('input', updateQuoteLink);
    el.addEventListener('change', updateQuoteLink);
  });
  updateQuoteLink();

  // 4. Lightweight Scroll Reveal (Respects reduced motion)
  const revealEls = document.querySelectorAll('[data-reveal]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reducedMotion && 'IntersectionObserver' in window && revealEls.length > 0) {
    document.documentElement.classList.add('js-ready');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }
})();

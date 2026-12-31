(() => {
  'use strict';

  const BUSINESS_WA = '593999772205';
  const PUBLIC_URL = 'https://gameluxd22.github.io/ecuador-digital-express/demo-clinica-citas.html';

  const SERVICES = [
    {
      id: 1,
      cat: 'preventiva',
      catLabel: 'Preventiva',
      name: 'Profilaxis Ultrasónica + Valoración Inicial',
      desc: 'Limpieza dental profesional, pulido y evaluación general del estado bucal.',
      dur: '40 min',
      price: '$25',
      icon: '<path d="M12 3c-2.5 0-4 1.5-5 1.5S4.5 3 3.5 5c-1.5 3 0 8 1.5 11.5 1 2.2 2 4.5 3 4.5s1.5-2.5 2-4c.4-1.2 1.2-2 2-2s1.6.8 2 2c.5 1.5 1 4 2 4s2-2.3 3-4.5C20.5 13 22 8 20.5 5c-1-2-2.5-.5-3.5-.5S14.5 3 12 3Z"/>'
    },
    {
      id: 2,
      cat: 'estetica',
      catLabel: 'Estética Dental',
      name: 'Blanqueamiento LED en Consultorio',
      desc: 'Sesión estética en consultorio enfocada en aclarar el tono dental previa evaluación.',
      dur: '50 min',
      price: '$65',
      icon: '<path d="M12 2l2.2 6.2L20.5 10l-6.3 1.8L12 18l-2.2-6.2L3.5 10l6.3-1.8L12 2Z"/>'
    },
    {
      id: 3,
      cat: 'estetica',
      catLabel: 'Estética Dental',
      name: 'Evaluación para Diseño de Sonrisa',
      desc: 'Consulta diagnóstica para planificar opciones estéticas y presupuesto detallado.',
      dur: '45 min',
      price: '$20',
      icon: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>'
    },
    {
      id: 4,
      cat: 'ortodoncia',
      catLabel: 'Ortodoncia',
      name: 'Valoración de Ortodoncia y Alineadores',
      desc: 'Revisión de mordida y explicación de alternativas de tratamiento disponibles.',
      dur: '35 min',
      price: '$15',
      icon: '<rect x="3" y="8" width="18" height="8" rx="3"/><path d="M8 8v8M12 8v8M16 8v8"/>'
    },
    {
      id: 5,
      cat: 'restauracion',
      catLabel: 'Restauración',
      name: 'Restauración Estética con Resina',
      desc: 'Reparación conservadora igualada al tono natural del diente afectado.',
      dur: '30 min',
      price: '$30',
      icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>'
    },
    {
      id: 6,
      cat: 'preventiva',
      catLabel: 'Preventiva',
      name: 'Control Infantil / Odontopediatría',
      desc: 'Revisión preventiva amigable para niños y orientación de higiene bucal.',
      dur: '30 min',
      price: '$20',
      icon: '<path d="M12 21c4.5-3.2 8-6.4 8-10.5A4.5 4.5 0 0 0 12 7a4.5 4.5 0 0 0-8 3.5C4 14.6 7.5 17.8 12 21Z"/>'
    }
  ];

  const SAMPLE_SLOTS = ['09:30', '10:30', '11:30', '15:00', '16:30', '18:00'];
  const MONTHS_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DAYS_FULL = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  // Local date helpers (zero timezone drift)
  function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function toIso(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseIso(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function formatDateEs(iso) {
    const d = parseIso(iso);
    return `${DAYS_FULL[d.getDay()]} ${d.getDate()} de ${MONTHS_ES[d.getMonth()]} de ${d.getFullYear()}`;
  }

  const today = startOfDay(new Date());
  const maxMonthDate = new Date(today.getFullYear(), today.getMonth() + 3, 1);

  function isSlotPastForDate(iso, slotStr) {
    if (iso !== toIso(today)) return false;
    const now = new Date();
    const [hh, mm] = slotStr.split(':').map(Number);
    const slotTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm);
    return slotTime.getTime() <= now.getTime() + 15 * 60 * 1000;
  }

  function getValidSlotsForDate(iso) {
    return SAMPLE_SLOTS.filter((s) => !isSlotPastForDate(iso, s));
  }

  // Pick first selectable business day that has at least 1 valid sample slot
  function findInitialDate() {
    const d = new Date(today.getTime());
    for (let i = 0; i < 14; i++) {
      const iso = toIso(d);
      if (d.getDay() !== 0 && getValidSlotsForDate(iso).length > 0) {
        return d;
      }
      d.setDate(d.getDate() + 1);
    }
    return d;
  }

  const initialDate = findInitialDate();

  // State
  let currentCat = 'todos';
  let selectedService = SERVICES[0];
  let viewYear = initialDate.getFullYear();
  let viewMonth = initialDate.getMonth();
  let selectedDateIso = toIso(initialDate);
  let selectedSlot = getValidSlotsForDate(selectedDateIso)[0] || SAMPLE_SLOTS[0];
  let pendingWaUrl = '';
  let lastOpenedWaUrl = '';

  // DOM refs
  const servicesListEl = document.getElementById('services-list');
  const selNameEl = document.getElementById('sel-name');
  const selPriceEl = document.getElementById('sel-price');
  const calMonthEl = document.getElementById('cal-month');
  const calDaysEl = document.getElementById('cal-days');
  const calPrevBtn = document.getElementById('cal-prev');
  const calNextBtn = document.getElementById('cal-next');
  const slotsGridEl = document.getElementById('slots-grid');
  const pNameEl = document.getElementById('p-name');
  const pNoteEl = document.getElementById('p-note');
  const formErrorEl = document.getElementById('booking-error');
  const summaryEl = document.getElementById('booking-summary');

  const confirmModal = document.getElementById('confirm-modal');
  const confirmListEl = document.getElementById('confirm-list');
  const btnConfirmSend = document.getElementById('btn-confirm-send');
  const qrModal = document.getElementById('qr-modal');
  const toastEl = document.getElementById('toast');

  const esc = (s) =>
    String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // =========================================================================
  // 1. Mobile Navigation Drawer
  // =========================================================================
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    const closeNav = () => {
      mobileDrawer.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };
    menuToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', closeNav));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  // =========================================================================
  // 2. Render Services Catalog & Category Filter
  // =========================================================================
  function renderServices() {
    const filtered = currentCat === 'todos' ? SERVICES : SERVICES.filter((s) => s.cat === currentCat);
    servicesListEl.innerHTML = filtered
      .map((s) => {
        const isSel = selectedService.id === s.id;
        return `
          <article class="service-card ${isSel ? 'is-selected' : ''}" data-service-id="${s.id}">
            <div class="service-top">
              <div>
                <div class="service-cat-row">
                  <span class="service-icon" aria-hidden="true">
                    <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg>
                  </span>
                  <span class="service-cat">${esc(s.catLabel)}</span>
                </div>
                <h3>${esc(s.name)}</h3>
                <p class="service-desc">${esc(s.desc)}</p>
              </div>
              <div class="service-price-box">
                <span class="service-price">${esc(s.price)}</span>
                <span class="service-price-note">Tarifa de muestra</span>
              </div>
            </div>
            <div class="service-foot">
              <span class="dur-badge">
                <svg class="icon icon--sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                Duración aprox.: ${esc(s.dur)}
              </span>
              <button type="button" class="btn ${isSel ? 'btn--primary' : 'btn--secondary'} btn--sm" data-pick-service="${s.id}" aria-pressed="${isSel}">
                ${isSel ? 'Seleccionado' : 'Seleccionar'}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    selNameEl.textContent = selectedService.name;
    selPriceEl.textContent = `${selectedService.price} (muestra)`;
    updateSummary();
  }

  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCat = btn.getAttribute('data-cat');
      document.querySelectorAll('.filter-tab').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderServices();
    });
  });

  servicesListEl.addEventListener('click', (e) => {
    const pickBtn = e.target.closest('[data-pick-service]');
    const card = e.target.closest('.service-card');
    const idAttr = pickBtn ? pickBtn.getAttribute('data-pick-service') : card ? card.getAttribute('data-service-id') : null;
    if (!idAttr) return;
    const found = SERVICES.find((s) => s.id === parseInt(idAttr, 10));
    if (!found) return;
    selectedService = found;
    renderServices();
    showToast(`Servicio seleccionado: ${found.name}`);
    if (pickBtn && window.innerWidth <= 960) {
      document.getElementById('agenda-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  // =========================================================================
  // 3. Interactive Month Calendar (Disables Past Dates & Sundays)
  // =========================================================================
  function renderCalendar() {
    calMonthEl.textContent = `${MONTHS_ES[viewMonth]} ${viewYear}`;

    const isMinMonth = viewYear === today.getFullYear() && viewMonth === today.getMonth();
    const isMaxMonth = viewYear === maxMonthDate.getFullYear() && viewMonth === maxMonthDate.getMonth();
    calPrevBtn.disabled = isMinMonth;
    calNextBtn.disabled = isMaxMonth;

    const firstDay = new Date(viewYear, viewMonth, 1);
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    // Monday-first grid offset (Mon=0 ... Sun=6)
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells = [];
    for (let i = 0; i < startOffset; i++) {
      cells.push('<span class="cal-spacer" aria-hidden="true"></span>');
    }

    const todayIso = toIso(today);
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(viewYear, viewMonth, day);
      const iso = toIso(dateObj);
      const isPast = dateObj.getTime() < today.getTime();
      const isSunday = dateObj.getDay() === 0;
      const noSlotsToday = iso === todayIso && getValidSlotsForDate(iso).length === 0;
      const disabled = isPast || isSunday || noSlotsToday;
      const isSelected = iso === selectedDateIso;
      const isToday = iso === todayIso;

      const label = `${formatDateEs(iso)}${isSunday ? ' (cerrado)' : isPast ? ' (fecha pasada)' : ''}`;
      cells.push(
        `<button type="button" class="cal-day ${isSelected ? 'is-selected' : ''} ${isToday ? 'is-today' : ''}" data-date="${iso}" aria-label="${esc(label)}" aria-pressed="${isSelected}" ${disabled ? 'disabled' : ''}>${day}</button>`
      );
    }

    calDaysEl.innerHTML = cells.join('');
  }

  calPrevBtn.addEventListener('click', () => {
    const prev = new Date(viewYear, viewMonth - 1, 1);
    const min = new Date(today.getFullYear(), today.getMonth(), 1);
    if (prev.getTime() < min.getTime()) return;
    viewYear = prev.getFullYear();
    viewMonth = prev.getMonth();
    renderCalendar();
  });

  calNextBtn.addEventListener('click', () => {
    const next = new Date(viewYear, viewMonth + 1, 1);
    if (next.getTime() > maxMonthDate.getTime()) return;
    viewYear = next.getFullYear();
    viewMonth = next.getMonth();
    renderCalendar();
  });

  calDaysEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.cal-day[data-date]');
    if (!btn || btn.disabled) return;
    selectedDateIso = btn.getAttribute('data-date');
    const validSlots = getValidSlotsForDate(selectedDateIso);
    if (!validSlots.includes(selectedSlot)) {
      selectedSlot = validSlots[0] || '';
    }
    renderCalendar();
    renderSlots();
    updateSummary();
  });

  // =========================================================================
  // 4. Time Slots & Live Summary
  // =========================================================================
  function renderSlots() {
    slotsGridEl.innerHTML = SAMPLE_SLOTS.map((slot) => {
      const disabled = isSlotPastForDate(selectedDateIso, slot);
      const isSelected = !disabled && selectedSlot === slot;
      return `<button type="button" class="slot-btn ${isSelected ? 'is-selected' : ''}" data-slot="${slot}" aria-pressed="${isSelected}" ${disabled ? 'disabled' : ''}>${slot}</button>`;
    }).join('');
  }

  slotsGridEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.slot-btn[data-slot]');
    if (!btn || btn.disabled) return;
    selectedSlot = btn.getAttribute('data-slot');
    renderSlots();
    updateSummary();
  });

  function updateSummary() {
    summaryEl.innerHTML = `
      <div><strong>Resumen de solicitud:</strong></div>
      <div>Servicio: <strong>${esc(selectedService.name)}</strong> (${esc(selectedService.price)} muestra · ${esc(selectedService.dur)})</div>
      <div>Fecha y hora solicitada: <strong>${esc(formatDateEs(selectedDateIso))} · ${esc(selectedSlot || 'Por elegir')}</strong></div>
    `;
  }

  // =========================================================================
  // 5. Validation, Confirmation Review Modal & WhatsApp Handoff
  // =========================================================================
  document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = pNameEl.value.trim();
    const note = pNoteEl.value.trim();

    if (!name || name.length < 2) {
      formErrorEl.textContent = 'Por favor ingresa tu nombre para preparar la solicitud de cita.';
      formErrorEl.classList.add('is-visible');
      pNameEl.focus();
      return;
    }
    if (!selectedDateIso || !selectedSlot || isSlotPastForDate(selectedDateIso, selectedSlot)) {
      formErrorEl.textContent = 'Por favor selecciona una fecha y horario válidos.';
      formErrorEl.classList.add('is-visible');
      return;
    }

    formErrorEl.classList.remove('is-visible');

    const msgLines = [
      'Hola Aurelia Dental Studio (Demo), deseo solicitar una cita:',
      '',
      `Nombre: ${name}`,
      `Servicio de interés: ${selectedService.name} (${selectedService.price} tarifa de muestra)`,
      `Fecha solicitada: ${formatDateEs(selectedDateIso)}`,
      `Hora solicitada: ${selectedSlot}`
    ];
    if (note) {
      msgLines.push(`Observaciones: ${note}`);
    }
    msgLines.push('', 'Entiendo que este horario es referencial y queda pendiente de confirmación por WhatsApp.');

    pendingWaUrl = `https://wa.me/${BUSINESS_WA}?text=${encodeURIComponent(msgLines.join('\n'))}`;

    confirmListEl.innerHTML = `
      <div class="confirm-row"><span>Nombre</span><strong>${esc(name)}</strong></div>
      <div class="confirm-row"><span>Servicio</span><strong>${esc(selectedService.name)}</strong></div>
      <div class="confirm-row"><span>Tarifa de muestra</span><strong>${esc(selectedService.price)} (${esc(selectedService.dur)})</strong></div>
      <div class="confirm-row"><span>Fecha</span><strong>${esc(formatDateEs(selectedDateIso))}</strong></div>
      <div class="confirm-row"><span>Hora solicitada</span><strong>${esc(selectedSlot)}</strong></div>
      ${note ? `<div class="confirm-row"><span>Observaciones</span><strong>${esc(note)}</strong></div>` : ''}
    `;

    btnConfirmSend.href = pendingWaUrl;
    openModal(confirmModal);
  });

  btnConfirmSend.addEventListener('click', () => {
    lastOpenedWaUrl = pendingWaUrl;
    closeModal(confirmModal);
  });

  // =========================================================================
  // 6. Modals, QR Actions & Toast
  // =========================================================================
  let toastTimer = null;
  function showToast(txt) {
    toastEl.textContent = txt;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2200);
  }

  function openModal(el) {
    toastEl.classList.remove('is-show');
    el.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(el) {
    el.classList.remove('is-open');
    if (!document.querySelector('.modal-backdrop.is-open')) {
      document.body.style.overflow = '';
    }
  }

  document.querySelectorAll('.modal-backdrop').forEach((bg) => {
    bg.addEventListener('click', (e) => {
      if (e.target === bg) closeModal(bg);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.getAttribute('data-close-modal'));
      if (target) closeModal(target);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.is-open').forEach(closeModal);
    }
  });

  document.querySelectorAll('[data-open-qr]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(qrModal));
  });

  document.getElementById('btn-print-qr').addEventListener('click', () => window.print());
  document.getElementById('btn-copy-qr').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PUBLIC_URL);
      showToast('Enlace de agenda copiado');
    } catch {
      showToast(PUBLIC_URL);
    }
  });

  window.__AURELIA_DEBUG__ = {
    getState: () => ({
      cat: currentCat,
      service: selectedService,
      dateIso: selectedDateIso,
      slot: selectedSlot,
      pendingWaUrl,
      lastOpenedWaUrl
    })
  };

  // Init
  renderServices();
  renderCalendar();
  renderSlots();
})();

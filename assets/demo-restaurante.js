(() => {
  'use strict';

  const BUSINESS_WA = '593999772205';
  const MENU_PUBLIC_URL = 'https://gameluxd22.github.io/ecuador-digital-express/demo-restaurante-qr.html';

  const ITEMS = [
    {
      id: 1,
      cat: 'entradas',
      tag: 'Entrada de la Casa',
      prep: '10 min',
      status: 'available',
      statusLabel: 'Disponible',
      imgWebp: './img/demo-rest-provoleta.webp',
      imgFallback: './img/demo-rest-provoleta.jpg',
      name: 'Provoleta al Carbón en Sartén',
      desc: 'Queso provolone asado a la brasa con tomates cherry rostizados, orégano fresco, chimichurri y pan de masa madre.',
      priceCents: 750,
      optLabel: 'Toque de preparación',
      opts: [
        'Con chimichurri clásico',
        'Con miel picante y ajonjolí',
        'Sin orégano'
      ],
      extras: [
        { id: 'pan-masa', name: 'Pan de masa madre extra', priceCents: 150 },
        { id: 'chorizo-rod', name: 'Chorizo artesanal en rodajas', priceCents: 250 },
        { id: 'tomate-conf', name: 'Tomates confitados extra', priceCents: 125 }
      ]
    },
    {
      id: 2,
      cat: 'parrilla',
      tag: 'Especialidad del Chef',
      featured: true,
      prep: '18 min',
      status: 'available',
      statusLabel: 'Disponible',
      imgWebp: './img/demo-rest-parrilla.webp',
      imgFallback: './img/demo-rest-parrilla.jpg',
      name: 'Lomo Fino al Carbón 280g',
      desc: 'Corte tierno madurado 21 días, chimichurri fresco de hierbas, maduro caramelizado y vegetales a la brasa.',
      priceCents: 1390,
      optLabel: 'Término de cocción',
      opts: [
        'Término Medio (Recomendado)',
        'Tres Cuartos',
        'Bien Cocido'
      ],
      extras: [
        { id: 'papas-truf', name: 'Papas trufadas con parmesano', priceCents: 200 },
        { id: 'tocino-ah', name: 'Tocino ahumado extra', priceCents: 150 },
        { id: 'chimi-ext', name: 'Chimichurri artesanal extra', priceCents: 75 }
      ]
    },
    {
      id: 3,
      cat: 'parrilla',
      tag: 'Cocción 6 horas',
      prep: '15 min',
      status: 'low',
      statusLabel: 'Últimas porciones',
      imgWebp: './img/demo-rest-costillas.webp',
      imgFallback: './img/demo-rest-costillas.jpg',
      name: 'Costillas BBQ Ahumadas',
      desc: 'Rack de cerdo glaseado en salsa BBQ artesanal con ajonjolí tostado, cebollín fresco y papas crujientes.',
      priceCents: 1190,
      optLabel: 'Estilo de salsa',
      opts: [
        'Salsa BBQ Clásica',
        'BBQ Picante con Miel',
        'Salsa aparte'
      ],
      extras: [
        { id: 'papas-rust', name: 'Papas rústicas extra', priceCents: 200 },
        { id: 'coleslaw', name: 'Ensalada coleslaw de la casa', priceCents: 150 },
        { id: 'bbq-ext', name: 'Salsa BBQ adicional', priceCents: 75 }
      ]
    },
    {
      id: 4,
      cat: 'parrilla',
      tag: 'Para compartir (2 pers.)',
      prep: '20 min',
      status: 'available',
      statusLabel: 'Disponible',
      imgWebp: './img/demo-rest-hero.webp',
      imgFallback: './img/demo-rest-hero.jpg',
      name: 'Tabla Brasa & Burger',
      desc: 'Bife de chorizo en láminas, doble smash burger artesanal, papas rústicas y dúo de salsas de la casa.',
      priceCents: 2150,
      optLabel: 'Término del corte',
      opts: [
        'Término Medio',
        'Tres Cuartos',
        'Bien Cocido'
      ],
      extras: [
        { id: 'papas-truf-2', name: 'Papas trufadas para compartir', priceCents: 250 },
        { id: 'tocino-2', name: 'Tocino ahumado extra', priceCents: 150 },
        { id: 'cheddar-dip', name: 'Dip de queso cheddar tibio', priceCents: 125 }
      ]
    },
    {
      id: 5,
      cat: 'burgers',
      tag: 'Más Pedida',
      prep: '12 min',
      status: 'available',
      statusLabel: 'Disponible',
      imgWebp: './img/demo-rest-burger.webp',
      imgFallback: './img/demo-rest-burger.jpg',
      name: 'Doble Smash Bacon & Cheddar',
      desc: 'Doble carne Angus con costra crocante, cheddar fundido, tocino ahumado, cebolla caramelizada y papas rústicas.',
      priceCents: 850,
      optLabel: 'Presentación',
      opts: [
        'Clásica en pan brioche',
        'Sin cebolla caramelizada',
        'Envuelta en lechuga'
      ],
      extras: [
        { id: 'carne-ext', name: 'Carne smash adicional', priceCents: 250 },
        { id: 'tocino-b', name: 'Tocino ahumado extra', priceCents: 150 },
        { id: 'huevo-camp', name: 'Huevo frito de campo', priceCents: 100 }
      ]
    },
    {
      id: 6,
      cat: 'postres',
      tag: 'Recién Horneado',
      prep: '10 min',
      status: 'available',
      statusLabel: 'Disponible',
      imgWebp: './img/demo-rest-postre.webp',
      imgFallback: './img/demo-rest-postre.jpg',
      name: 'Volcán de Chocolate Ecuatoriano',
      desc: 'Bizcocho tibio de cacao fino de aroma 70% con centro fundido, helado artesanal de vainilla y frambuesas.',
      priceCents: 550,
      optLabel: 'Acompañamiento',
      opts: [
        'Con helado de vainilla y frambuesas',
        'Solo con helado de vainilla',
        'Sin frutos rojos'
      ],
      extras: [
        { id: 'helado-ext', name: 'Bola extra de helado artesanal', priceCents: 150 },
        { id: 'salsa-cacao', name: 'Salsa caliente de cacao 70%', priceCents: 100 },
        { id: 'almendras', name: 'Almendras tostadas', priceCents: 75 }
      ]
    },
    {
      id: 7,
      cat: 'bebidas',
      tag: 'Café de Loja & Cítricos',
      prep: '5 min',
      status: 'available',
      statusLabel: 'Disponible',
      imgWebp: './img/demo-rest-bebida.webp',
      imgFallback: './img/demo-rest-bebida.jpg',
      name: 'Cold Brew Crema o Limonada Menta',
      desc: 'Elige entre nuestro Cold Brew de 18h con crema suave o la Limonada Imperial recién exprimida con hierbabuena.',
      priceCents: 325,
      optLabel: 'Elige tu bebida',
      opts: [
        'Cold Brew Crema de Vainilla',
        'Limonada Imperial de Menta',
        'Cold Brew sin azúcar'
      ],
      extras: [
        { id: 'grande-16', name: 'Tamaño grande 16 oz', priceCents: 100 },
        { id: 'shot-esp', name: 'Shot extra de espresso', priceCents: 100 },
        { id: 'leche-alm', name: 'Leche de almendra', priceCents: 85 }
      ]
    },
    {
      id: 8,
      cat: 'parrilla',
      tag: 'Edición Fin de Semana',
      prep: '22 min',
      status: 'unavailable',
      statusLabel: 'Agotado por hoy',
      imgWebp: '',
      imgFallback: '',
      name: 'Picaña Madurada 30 días (350g)',
      desc: 'Corte seleccionado de producción limitada por fin de semana. Ejemplo visual de plato marcado como agotado.',
      priceCents: 1650,
      optLabel: 'Término de cocción',
      opts: ['Término Medio'],
      extras: []
    }
  ];

  // State
  let cart = [];
  let currentCat = 'todos';
  let activeDish = null;
  let editingUid = null;
  let modalQty = 1;
  let orderMode = 'mesa'; // 'mesa' | 'retiro' | 'delivery'
  let lastWaOrderUrl = '';
  let lastWaReserveUrl = '';

  const fmt = (cents) => `$${(cents / 100).toFixed(2)}`;
  const esc = (str) =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // Elements
  const menuGrid = document.getElementById('menu-grid');
  const itemCounter = document.getElementById('item-counter');
  const searchInput = document.getElementById('search');
  const searchClear = document.getElementById('search-clear');

  const cartCountEl = document.getElementById('cart-count');
  const cartSumEl = document.getElementById('cart-sum');
  const btnCheckout = document.getElementById('btn-checkout');
  const toastEl = document.getElementById('toast');

  // =========================================================================
  // 1. Render Menu Grid
  // =========================================================================
  function renderMenu() {
    const q = (searchInput.value || '').toLowerCase().trim();
    searchClear.classList.toggle('is-visible', q.length > 0);

    const filtered = ITEMS.filter((item) => {
      const catOk = currentCat === 'todos' || item.cat === currentCat;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const availableCount = filtered.filter((i) => i.status !== 'unavailable').length;
    itemCounter.textContent = `${filtered.length} plato${filtered.length === 1 ? '' : 's'} (${availableCount} disponible${availableCount === 1 ? '' : 's'})`;

    if (filtered.length === 0) {
      menuGrid.innerHTML = `
        <div class="empty-state">
          <p>No encontramos platos que coincidan con "<strong>${esc(searchInput.value.trim())}</strong>".</p>
          <button type="button" class="btn btn--ghost btn--sm" id="reset-filters-btn">Ver toda la carta</button>
        </div>
      `;
      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          searchInput.value = '';
          setCategory('todos');
        });
      }
      return;
    }

    menuGrid.innerHTML = filtered
      .map((item) => {
        const isOut = item.status === 'unavailable';
        const statusCls =
          item.status === 'available'
            ? 'dish-status--ok'
            : item.status === 'low'
            ? 'dish-status--low'
            : 'dish-status--out';

        const mediaHtml = isOut
          ? `<div class="dish-soldout-banner">
               <strong>Agotado por hoy</strong>
               <span>Producción limitada de fin de semana</span>
             </div>`
          : `<div class="dish-media dish-media--clickable" data-open-dish="${item.id}" role="button" tabindex="0" aria-label="Personalizar ${esc(item.name)}">
               <picture>
                 <source srcset="${item.imgWebp}" type="image/webp" />
                 <img src="${item.imgFallback}" alt="${esc(item.name)}" width="840" height="630" loading="lazy" decoding="async" />
               </picture>
               <span class="dish-badge">${esc(item.tag)}</span>
               <span class="dish-prep">${esc(item.prep)}</span>
             </div>`;

        return `
          <article class="dish-card ${isOut ? 'is-unavailable' : ''}" data-dish-id="${item.id}">
            ${mediaHtml}
            <div class="dish-body">
              <div>
                <div class="dish-top">
                  <span class="dish-status ${statusCls}">
                    <span class="status-dot" aria-hidden="true"></span>
                    ${esc(item.statusLabel)}
                  </span>
                </div>
                <h3 class="dish-title">${esc(item.name)}</h3>
                <p class="dish-desc">${esc(item.desc)}</p>
              </div>
              <div class="dish-foot">
                <div class="dish-price">${fmt(item.priceCents)}</div>
                ${
                  isOut
                    ? `<button type="button" class="btn btn--ghost btn--sm" disabled>No disponible</button>`
                    : `<button type="button" class="btn btn--gold btn--sm" data-open-dish="${item.id}">Personalizar +</button>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function setCategory(cat) {
    currentCat = cat;
    document.querySelectorAll('.cat-tab').forEach((btn) => {
      const active = btn.getAttribute('data-cat') === cat;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    renderMenu();
  }

  // =========================================================================
  // 2. Dish Detail & Customization Modal (Add & Edit)
  // =========================================================================
  const dishModal = document.getElementById('dish-modal');
  const dmImg = document.getElementById('dm-img');
  const dmTitle = document.getElementById('dm-title');
  const dmDesc = document.getElementById('dm-desc');
  const dmOptLabel = document.getElementById('dm-opt-label');
  const dmOptions = document.getElementById('dm-options');
  const dmExtrasWrap = document.getElementById('dm-extras-wrap');
  const dmExtras = document.getElementById('dm-extras');
  const dmNote = document.getElementById('dm-note');
  const dmQtyVal = document.getElementById('dm-qty-val');
  const dmAddBtn = document.getElementById('dm-add-btn');

  function openDishModal(dishId, existingCartItem = null) {
    const dish = ITEMS.find((i) => i.id === dishId);
    if (!dish || dish.status === 'unavailable') return;

    activeDish = dish;
    editingUid = existingCartItem ? existingCartItem.uid : null;
    modalQty = existingCartItem ? existingCartItem.qty : 1;

    dmImg.src = dish.imgWebp || dish.imgFallback;
    dmImg.alt = dish.name;
    dmTitle.textContent = dish.name;
    dmDesc.textContent = `${dish.desc} (${dish.prep})`;
    dmOptLabel.textContent = dish.optLabel || 'Preparación';

    const selectedOpt = existingCartItem ? existingCartItem.opt : dish.opts[0];
    dmOptions.innerHTML = dish.opts
      .map(
        (opt, idx) => `
      <label class="opt-row">
        <span class="opt-row-left">
          <input type="radio" name="dish-opt" value="${esc(opt)}" ${opt === selectedOpt || (!selectedOpt && idx === 0) ? 'checked' : ''} />
          <span>${esc(opt)}</span>
        </span>
        <span class="opt-price opt-price--muted">Incluido</span>
      </label>
    `
      )
      .join('');

    const chosenExtraIds = new Set(existingCartItem ? existingCartItem.extras.map((e) => e.id) : []);
    if (dish.extras.length > 0) {
      dmExtrasWrap.hidden = false;
      dmExtras.innerHTML = dish.extras
        .map(
          (ex) => `
        <label class="opt-row">
          <span class="opt-row-left">
            <input type="checkbox" class="extra-cb" data-id="${esc(ex.id)}" data-name="${esc(ex.name)}" data-cents="${ex.priceCents}" ${chosenExtraIds.has(ex.id) ? 'checked' : ''} />
            <span>${esc(ex.name)}</span>
          </span>
          <span class="opt-price">+${fmt(ex.priceCents)}</span>
        </label>
      `
        )
        .join('');
    } else {
      dmExtrasWrap.hidden = true;
      dmExtras.innerHTML = '';
    }

    dmNote.value = existingCartItem ? existingCartItem.note : '';
    dmQtyVal.textContent = String(modalQty);
    updateDishModalTotal();
    openModal(dishModal);
  }

  function getSelectedExtras() {
    return Array.from(dmExtras.querySelectorAll('.extra-cb:checked')).map((cb) => ({
      id: cb.dataset.id,
      name: cb.dataset.name,
      priceCents: parseInt(cb.dataset.cents, 10)
    }));
  }

  function updateDishModalTotal() {
    if (!activeDish) return;
    const extrasCents = getSelectedExtras().reduce((sum, e) => sum + e.priceCents, 0);
    const lineCents = (activeDish.priceCents + extrasCents) * modalQty;
    dmQtyVal.textContent = String(modalQty);
    dmAddBtn.textContent = editingUid
      ? `Guardar cambios — ${fmt(lineCents)}`
      : `Agregar al pedido — ${fmt(lineCents)}`;
  }

  function confirmDishModal() {
    if (!activeDish) return;
    const optEl = dmOptions.querySelector('input[name="dish-opt"]:checked');
    const opt = optEl ? optEl.value : activeDish.opts[0] || '';
    const extras = getSelectedExtras();
    const extrasCents = extras.reduce((sum, e) => sum + e.priceCents, 0);
    const note = dmNote.value.trim();

    if (editingUid) {
      const idx = cart.findIndex((c) => c.uid === editingUid);
      if (idx !== -1) {
        cart[idx] = {
          ...cart[idx],
          opt,
          extras,
          extrasCents,
          note,
          qty: modalQty
        };
      }
      closeModal(dishModal);
      updateCartBar();
      renderCartModal();
      openModal(cartModal);
      showToast(`Actualizado: ${activeDish.name}`);
      return;
    }

    // Merge identical item configuration if already in cart
    const sig = JSON.stringify([activeDish.id, opt, extras.map((e) => e.id).sort(), note.toLowerCase()]);
    const existing = cart.find((c) => c.sig === sig);
    if (existing) {
      existing.qty += modalQty;
    } else {
      cart.push({
        uid: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        sig,
        dishId: activeDish.id,
        name: activeDish.name,
        baseCents: activeDish.priceCents,
        extrasCents,
        opt,
        extras,
        note,
        qty: modalQty
      });
    }

    closeModal(dishModal);
    updateCartBar();
    showToast(`${modalQty}x ${activeDish.name} agregado`);
  }

  // =========================================================================
  // 3. Cart Calculations, Editing, Modalities & WhatsApp Order
  // =========================================================================
  const cartModal = document.getElementById('cart-modal');
  const cartItemsList = document.getElementById('cart-items-list');
  const cmSubtotalEl = document.getElementById('cm-subtotal');
  const cmExtrasEl = document.getElementById('cm-extras');
  const cmTotalEl = document.getElementById('cm-total');
  const orderErrorEl = document.getElementById('order-error');

  const custNameEl = document.getElementById('cust-name');
  const custDetailWrap = document.getElementById('cust-detail-wrap');
  const custDetailLabel = document.getElementById('cust-detail-label');
  const custDetailEl = document.getElementById('cust-detail');
  const custObsEl = document.getElementById('cust-obs');

  function getCartBreakdown() {
    let itemsCount = 0;
    let baseSubtotalCents = 0;
    let extrasSubtotalCents = 0;
    cart.forEach((c) => {
      itemsCount += c.qty;
      baseSubtotalCents += c.baseCents * c.qty;
      extrasSubtotalCents += c.extrasCents * c.qty;
    });
    return {
      itemsCount,
      baseSubtotalCents,
      extrasSubtotalCents,
      totalCents: baseSubtotalCents + extrasSubtotalCents
    };
  }

  const cartBarEl = document.querySelector('.cart-bar');

  function updateCartBar() {
    const b = getCartBreakdown();
    cartCountEl.textContent =
      b.itemsCount === 0
        ? 'Selecciona un plato para armar tu pedido'
        : `${b.itemsCount} artículo${b.itemsCount === 1 ? '' : 's'} en tu pedido`;
    cartSumEl.textContent = fmt(b.totalCents);
    btnCheckout.disabled = b.itemsCount === 0;
    if (cartBarEl) {
      cartBarEl.classList.toggle('is-active', b.itemsCount > 0);
    }
  }

  function setOrderMode(mode) {
    orderMode = mode;
    document.querySelectorAll('.mode-btn').forEach((btn) => {
      const active = btn.getAttribute('data-mode') === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    orderErrorEl.classList.remove('is-visible');
    if (mode === 'mesa') {
      custDetailWrap.hidden = false;
      custDetailLabel.textContent = 'Número de mesa *';
      custDetailEl.placeholder = 'Ej. Mesa 4 o Terraza 2';
    } else if (mode === 'retiro') {
      custDetailWrap.hidden = false;
      custDetailLabel.textContent = 'Hora aproximada de retiro (opcional)';
      custDetailEl.placeholder = 'Ej. En 25 minutos o 20:00';
    } else {
      custDetailWrap.hidden = false;
      custDetailLabel.textContent = 'Dirección exacta y referencia *';
      custDetailEl.placeholder = 'Ej. Av. Shyris y Portugal, Edif. Sol, piso 3';
    }
  }

  function renderCartModal() {
    const b = getCartBreakdown();
    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p style="color:var(--sand);font-size:0.9rem;text-align:center;padding:12px 0;">Tu carrito está vacío.</p>';
    } else {
      cartItemsList.innerHTML = cart
        .map((c) => {
          const lineCents = (c.baseCents + c.extrasCents) * c.qty;
          const extrasTxt = c.extras.length
            ? `Extras: ${c.extras.map((e) => `${e.name} (+${fmt(e.priceCents)})`).join(', ')}`
            : '';
          const noteTxt = c.note ? `Nota: ${c.note}` : '';
          return `
            <div class="cart-item" data-uid="${esc(c.uid)}">
              <div class="cart-item-top">
                <div>
                  <div class="cart-item-title">${esc(c.name)}</div>
                  <div class="cart-item-meta">
                    ${esc(c.opt)}
                    ${extrasTxt ? `<br>${esc(extrasTxt)}` : ''}
                    ${noteTxt ? `<br>${esc(noteTxt)}` : ''}
                  </div>
                </div>
                <div class="cart-item-price">${fmt(lineCents)}</div>
              </div>
              <div class="cart-item-actions">
                <div class="stepper" aria-label="Cantidad de ${esc(c.name)}">
                  <button type="button" class="stepper-btn" data-qty-delta="-1" data-uid="${esc(c.uid)}" aria-label="Disminuir cantidad">−</button>
                  <span class="stepper-val">${c.qty}</span>
                  <button type="button" class="stepper-btn" data-qty-delta="1" data-uid="${esc(c.uid)}" aria-label="Aumentar cantidad">+</button>
                </div>
                <div class="cart-item-links">
                  <button type="button" class="link-btn link-btn--edit" data-edit-uid="${esc(c.uid)}">Editar</button>
                  <button type="button" class="link-btn link-btn--remove" data-remove-uid="${esc(c.uid)}">Quitar</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    cmSubtotalEl.textContent = fmt(b.baseSubtotalCents);
    cmExtrasEl.textContent = fmt(b.extrasSubtotalCents);
    cmTotalEl.textContent = fmt(b.totalCents);
  }

  function changeCartQty(uid, delta) {
    const idx = cart.findIndex((c) => c.uid === uid);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) {
      cart.splice(idx, 1);
    }
    updateCartBar();
    renderCartModal();
    if (cart.length === 0) {
      closeModal(cartModal);
      showToast('Carrito vaciado');
    }
  }

  function clearCart() {
    cart = [];
    updateCartBar();
    renderCartModal();
    closeModal(cartModal);
    showToast('Carrito vaciado');
  }

  function buildOrderWhatsAppUrl() {
    const name = custNameEl.value.trim();
    const detail = custDetailEl.value.trim();
    const obs = custObsEl.value.trim();

    if (cart.length === 0) {
      return { error: 'Agrega al menos un plato antes de enviar el pedido.' };
    }
    if (!name) {
      return { error: 'Por favor ingresa tu nombre para identificar el pedido.' };
    }
    if (orderMode === 'mesa' && !detail) {
      return { error: 'Por favor indica tu número de mesa.' };
    }
    if (orderMode === 'delivery' && !detail) {
      return { error: 'Por favor ingresa la dirección y referencia para el delivery.' };
    }

    const modeLabels = {
      mesa: 'Pedido para mesa',
      retiro: 'Retiro en local',
      delivery: 'Delivery'
    };

    const b = getCartBreakdown();
    const productLines = cart
      .map((c) => {
        const unitCents = c.baseCents + c.extrasCents;
        const lineCents = unitCents * c.qty;
        const parts = [`- ${c.qty}x ${c.name} (${fmt(lineCents)})`, `  Opción: ${c.opt}`];
        if (c.extras.length) {
          parts.push(`  Extras: ${c.extras.map((e) => `${e.name} +${fmt(e.priceCents)}`).join(', ')}`);
        }
        if (c.note) {
          parts.push(`  Nota del plato: ${c.note}`);
        }
        return parts.join('\n');
      })
      .join('\n');

    const msgLines = [
      'Hola La Brasa & Café (Demo), deseo realizar el siguiente pedido:',
      '',
      `Cliente: ${name}`,
      `Modalidad: ${modeLabels[orderMode]}`
    ];

    if (orderMode === 'mesa') msgLines.push(`Mesa: ${detail}`);
    if (orderMode === 'delivery') msgLines.push(`Dirección de entrega: ${detail}`);
    if (orderMode === 'retiro' && detail) msgLines.push(`Hora estimada de retiro: ${detail}`);

    msgLines.push(
      '',
      'Detalle del pedido:',
      productLines,
      '',
      `Subtotal platos: ${fmt(b.baseSubtotalCents)}`,
      `Subtotal extras: ${fmt(b.extrasSubtotalCents)}`,
      `Total estimado: ${fmt(b.totalCents)}`
    );

    if (obs) {
      msgLines.push(`Observaciones: ${obs}`);
    }

    msgLines.push('', 'Entiendo que este pedido queda sujeto a confirmación y disponibilidad del restaurante.');

    const msg = msgLines.join('\n');
    return {
      url: `https://wa.me/${BUSINESS_WA}?text=${encodeURIComponent(msg)}`,
      message: msg
    };
  }

  function submitOrder() {
    const res = buildOrderWhatsAppUrl();
    if (res.error) {
      orderErrorEl.textContent = res.error;
      orderErrorEl.classList.add('is-visible');
      return;
    }
    orderErrorEl.classList.remove('is-visible');
    lastWaOrderUrl = res.url;
    document.getElementById('btn-send-order').setAttribute('data-last-wa-url', res.url);
    window.open(res.url, '_blank', 'noopener,noreferrer');
  }

  // =========================================================================
  // 4. Table Reservation Request via WhatsApp
  // =========================================================================
  const resNameEl = document.getElementById('res-name');
  const resDateEl = document.getElementById('res-date');
  const resTimeEl = document.getElementById('res-time');
  const resGuestsEl = document.getElementById('res-guests');
  const resObsEl = document.getElementById('res-obs');
  const resErrorEl = document.getElementById('res-error');

  // Set default date = today (local)
  if (resDateEl) {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const todayStr = `${yyyy}-${mm}-${dd}`;
    resDateEl.min = todayStr;
    resDateEl.value = todayStr;
  }

  function submitReservation(e) {
    e.preventDefault();
    const name = resNameEl.value.trim();
    const date = resDateEl.value;
    const time = resTimeEl.value;
    const guests = resGuestsEl.value;
    const obs = resObsEl.value.trim();

    if (!name) {
      resErrorEl.textContent = 'Por favor ingresa tu nombre para enviar la solicitud de reserva.';
      resErrorEl.classList.add('is-visible');
      return;
    }
    if (!date) {
      resErrorEl.textContent = 'Por favor selecciona una fecha.';
      resErrorEl.classList.add('is-visible');
      return;
    }

    resErrorEl.classList.remove('is-visible');
    const lines = [
      'Hola La Brasa & Café (Demo), deseo solicitar una reserva de mesa:',
      '',
      `Nombre: ${name}`,
      `Fecha: ${date}`,
      `Hora solicitada: ${time}`,
      `Personas: ${guests}`
    ];
    if (obs) lines.push(`Observaciones: ${obs}`);
    lines.push('', 'Quedo atento a su confirmación de disponibilidad.');

    const url = `https://wa.me/${BUSINESS_WA}?text=${encodeURIComponent(lines.join('\n'))}`;
    lastWaReserveUrl = url;
    document.getElementById('reserve-form').setAttribute('data-last-wa-url', url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  // =========================================================================
  // 5. Modals, Toast, QR Actions & Event Wiring
  // =========================================================================
  const qrModal = document.getElementById('qr-modal');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-show'), 2300);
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

  // Backdrop & close buttons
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

  // Category tabs
  document.querySelectorAll('.cat-tab').forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.getAttribute('data-cat')));
  });

  // Search input
  searchInput.addEventListener('input', renderMenu);
  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    renderMenu();
    searchInput.focus();
  });

  // Delegated dish open clicks (menu cards + chef featured button)
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-dish]');
    if (trigger) {
      openDishModal(parseInt(trigger.getAttribute('data-open-dish'), 10));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const trigger = e.target.closest('.dish-media--clickable[data-open-dish]');
      if (trigger) {
        e.preventDefault();
        openDishModal(parseInt(trigger.getAttribute('data-open-dish'), 10));
      }
    }
  });

  // Dish modal controls
  dmExtras.addEventListener('change', updateDishModalTotal);
  document.getElementById('dm-qty-dec').addEventListener('click', () => {
    if (modalQty > 1) {
      modalQty -= 1;
      updateDishModalTotal();
    }
  });
  document.getElementById('dm-qty-inc').addEventListener('click', () => {
    if (modalQty < 20) {
      modalQty += 1;
      updateDishModalTotal();
    }
  });
  dmAddBtn.addEventListener('click', confirmDishModal);

  // Cart bar & modal actions
  btnCheckout.addEventListener('click', () => {
    renderCartModal();
    setOrderMode(orderMode);
    openModal(cartModal);
  });

  cartItemsList.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      changeCartQty(qtyBtn.getAttribute('data-uid'), parseInt(qtyBtn.getAttribute('data-qty-delta'), 10));
      return;
    }
    const rmBtn = e.target.closest('[data-remove-uid]');
    if (rmBtn) {
      const uid = rmBtn.getAttribute('data-remove-uid');
      cart = cart.filter((c) => c.uid !== uid);
      updateCartBar();
      renderCartModal();
      if (cart.length === 0) closeModal(cartModal);
      showToast('Producto eliminado');
      return;
    }
    const editBtn = e.target.closest('[data-edit-uid]');
    if (editBtn) {
      const uid = editBtn.getAttribute('data-edit-uid');
      const item = cart.find((c) => c.uid === uid);
      if (item) {
        closeModal(cartModal);
        openDishModal(item.dishId, item);
      }
    }
  });

  document.getElementById('btn-clear-cart').addEventListener('click', clearCart);
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setOrderMode(btn.getAttribute('data-mode')));
  });
  document.getElementById('btn-send-order').addEventListener('click', submitOrder);

  // Reservation form
  document.getElementById('reserve-form').addEventListener('submit', submitReservation);

  // QR modal buttons
  document.querySelectorAll('[data-open-qr]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(qrModal));
  });
  document.getElementById('btn-print-qr').addEventListener('click', () => window.print());
  document.getElementById('btn-copy-qr-url').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(MENU_PUBLIC_URL);
      showToast('Enlace del menú copiado');
    } catch {
      showToast(MENU_PUBLIC_URL);
    }
  });

  // Expose minimal read-only state hook for automated verification
  window.__LA_BRASA_DEBUG__ = {
    getCart: () => cart,
    getBreakdown: getCartBreakdown,
    getLastOrderUrl: () => lastWaOrderUrl,
    getLastReserveUrl: () => lastWaReserveUrl
  };

  // Init
  setOrderMode('mesa');
  renderMenu();
  updateCartBar();
})();

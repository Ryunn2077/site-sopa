/**
 * SOPA DO ENGENHÃO - APLICATIVO DE DELIVERY DE SOPAS E CALDOS
 * Arquivo: js/app.js
 * Gerenciamento de Estado, Cardápio, Carrinho, Modal, Validações e WhatsApp API
 */

(function () {
  'use strict';

  // =========================================================================
  // ESTADO DA APLICAÇÃO (STATE)
  // =========================================================================
  const state = {
    cart: [], // Lista de itens no carrinho
    activeCategory: 'all', // Categoria ativa no filtro
    searchQuery: '', // Termo de busca
    currentEditingProduct: null, // Produto sendo visualizado no modal
    modalSelection: {
      size: null, // Tamanho escolhido { id, name, price }
      addons: [], // Lista de adicionais { id, name, price }
      notes: '', // Observação do item
      quantity: 1 // Quantidade selecionada
    },
    checkout: {
      deliveryType: 'delivery', // 'delivery' ou 'retirada'
      paymentMethod: 'Pix', // 'Pix', 'Cartão de Crédito', 'Cartão de Débito', 'Dinheiro'
      deliveryFee: 6.00,
      distanceKm: null,
      isDeliverable: true
    }
  };

  const STORAGE_KEY = 'sopa_engenhao_cart_v2';

  // =========================================================================
  // ELEMENTOS DO DOM (CACHE)
  // =========================================================================
  const dom = {
    catalogContainer: document.getElementById('catalogContainer'),
    categoriesTrack: document.getElementById('categoriesTrack'),
    searchInput: document.getElementById('searchInput'),
    searchClearBtn: document.getElementById('searchClearBtn'),
    
    // Barra Flutuante
    floatingCartBar: document.getElementById('floatingCartBar'),
    cartBadgeCount: document.getElementById('cartBadgeCount'),
    cartBarHint: document.getElementById('cartBarHint'),
    cartBarTotal: document.getElementById('cartBarTotal'),
    openCartFromBarBtn: document.getElementById('openCartFromBarBtn'),

    // Modal de Produto
    productModal: document.getElementById('productModal'),
    productModalTitle: document.getElementById('productModalTitle'),
    productModalBody: document.getElementById('productModalBody'),
    closeProductModalBtn: document.getElementById('closeProductModalBtn'),
    modalQtyMinus: document.getElementById('modalQtyMinus'),
    modalQtyPlus: document.getElementById('modalQtyPlus'),
    modalQtyCount: document.getElementById('modalQtyCount'),
    modalCurrentTotalPrice: document.getElementById('modalCurrentTotalPrice'),
    btnConfirmAddToCart: document.getElementById('btnConfirmAddToCart'),

    // Modal do Carrinho
    cartModal: document.getElementById('cartModal'),
    cartModalBody: document.getElementById('cartModalBody'),
    cartModalItemCount: document.getElementById('cartModalItemCount'),
    cartModalFooterTotal: document.getElementById('cartModalFooterTotal'),
    closeCartModalBtn: document.getElementById('closeCartModalBtn'),
    btnProceedToCheckout: document.getElementById('btnProceedToCheckout'),

    // Modal de Checkout
    checkoutModal: document.getElementById('checkoutModal'),
    closeCheckoutModalBtn: document.getElementById('closeCheckoutModalBtn'),
    tabDelivery: document.getElementById('tabDelivery'),
    tabPickup: document.getElementById('tabPickup'),
    deliveryAddressSection: document.getElementById('deliveryAddressSection'),
    pickupInfoBox: document.getElementById('pickupInfoBox'),
    
    // Campos do formulário de checkout
    clientCep: document.getElementById('clientCep'),
    btnSearchCep: document.getElementById('btnSearchCep'),
    clientStreet: document.getElementById('clientStreet'),
    clientNumber: document.getElementById('clientNumber'),
    clientNeighborhood: document.getElementById('clientNeighborhood'),
    clientComplement: document.getElementById('clientComplement'),
    deliveryDistanceNotice: document.getElementById('deliveryDistanceNotice'),
    clientName: document.getElementById('clientName'),
    clientPhone: document.getElementById('clientPhone'),
    clientChange: document.getElementById('clientChange'),
    changeFieldWrap: document.getElementById('changeFieldWrap'),
    clientGeneralNotes: document.getElementById('clientGeneralNotes'),
    
    checkoutSubtotal: document.getElementById('checkoutSubtotal'),
    checkoutDeliveryFeeRow: document.getElementById('checkoutDeliveryFeeRow'),
    checkoutDeliveryFee: document.getElementById('checkoutDeliveryFee'),
    checkoutFinalTotal: document.getElementById('checkoutFinalTotal'),
    btnSubmitWhatsApp: document.getElementById('btnSubmitWhatsApp'),

    headerStatusBadge: document.getElementById('headerStatusBadge'),
    headerStatusPulse: document.getElementById('headerStatusPulse'),
    headerStatusText: document.getElementById('headerStatusText'),

    toastContainer: document.getElementById('toastContainer')
  };

  // =========================================================================
  // REGRAS DE HORÁRIOS & DISPONIBILIDADE (TODOS OS DIAS: 11H ÀS 00H)
  // Quentinhas: 11h às 16h | Sopas & Crepes: 17h às 00h | Bebidas: 11h às 00h
  // Pratos do dia: válidos apenas no dia da semana correspondente
  // =========================================================================
  function getStoreCurrentTime() {
    return new Date();
  }

  function getDayFullName(dayNumber) {
    const days = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
    return days[dayNumber] || '';
  }

  function getStoreStatus(now = getStoreCurrentTime()) {
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    const openMinutes = 11 * 60; // 11:00
    const quentinhasCloseMinutes = 16 * 60; // 16:00
    const sopasCrepesOpenMinutes = 17 * 60; // 17:00
    const closeMinutes = 24 * 60; // 00:00

    if (totalMinutes < openMinutes) {
      return {
        isOpen: false,
        pulseClass: 'pulse-red',
        text: 'Fechado Agora • Abre às 11:00',
        message: 'A loja está fechada agora. Nosso atendimento é todos os dias das 11:00 às 00:00.'
      };
    } else if (totalMinutes >= openMinutes && totalMinutes < quentinhasCloseMinutes) {
      return {
        isOpen: true,
        pulseClass: '', // verde pulsante padrão
        text: 'Aberto Agora • Almoço (11h às 16h)',
        message: 'Estamos abertos servindo Quentinhas e Bebidas! Sopas e Crepes abrem às 17h.'
      };
    } else if (totalMinutes >= quentinhasCloseMinutes && totalMinutes < sopasCrepesOpenMinutes) {
      return {
        isOpen: true,
        pulseClass: 'pulse-yellow',
        text: 'Intervalo • Sopas & Crepes às 17h',
        message: 'Intervalo de transição da cozinha. Sopas, Caldos e Crepes começam às 17:00!'
      };
    } else {
      return {
        isOpen: true,
        pulseClass: '', // verde pulsante padrão
        text: 'Aberto Agora • Sopas & Crepes (17h às 00h)',
        message: 'Estamos abertos servindo Sopas, Caldos e Crepes quentinhos até 00:00!'
      };
    }
  }

  function checkProductAvailability(prod, now = getStoreCurrentTime()) {
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    // 1. Loja fechada em geral (< 11h)
    if (totalMinutes < 11 * 60) {
      return {
        isAvailable: false,
        reason: 'store_closed',
        badgeText: '⏰ Abre às 11:00',
        buttonText: 'Abre às 11h',
        message: 'A loja está fechada no momento. Abrimos às 11:00 para pedidos!'
      };
    }

    // 2. Se for um Prato do Dia das Quentinhas:
    if (prod.isDaySpecial && prod.dayOfWeek !== undefined) {
      const todayDayOfWeek = now.getDay(); // 0 = Domingo, 1 = Segunda, etc.

      // Se NÃO for o dia correspondente:
      if (todayDayOfWeek !== prod.dayOfWeek) {
        return {
          isAvailable: false,
          reason: 'wrong_day',
          badgeText: `📅 Só às ${prod.dayName || 'outro dia'}`,
          buttonText: `Disponível às ${prod.dayName || 'outro dia'}`,
          message: `Este prato só é servido às ${prod.dayName}! Hoje é ${getDayFullName(todayDayOfWeek)}.`
        };
      }

      // Se for o dia certo, verificar o horário de almoço das quentinhas (11h às 16h):
      if (totalMinutes < 11 * 60 || totalMinutes >= 16 * 60) {
        return {
          isAvailable: false,
          reason: 'category_closed',
          badgeText: '⏰ Servido das 11h às 16h',
          buttonText: 'Almoço: 11h às 16h',
          message: `O Prato do Dia (${prod.dayName}) é servido exclusivamente das 11:00 às 16:00.`
        };
      }

      // Dia certo e horário certo!
      return {
        isAvailable: true,
        badgeText: '🔥 Prato de Hoje! (11h às 16h)',
        buttonText: '+ Escolher'
      };
    }

    // 3. Demais opções fixas de quentinhas (11h às 16h)
    if (prod.category === 'quentinhas') {
      if (totalMinutes < 11 * 60 || totalMinutes >= 16 * 60) {
        return {
          isAvailable: false,
          reason: 'category_closed',
          badgeText: '⏰ Servido das 11h às 16h',
          buttonText: 'Almoço: 11h às 16h',
          message: 'As quentinhas de almoço são servidas exclusivamente das 11:00 às 16:00.'
        };
      }
    }

    // 4. Sopas Tradicionais, Sopas Especiais e Crepes (a partir das 17h até as 00h)
    if (prod.category === 'sopas' || prod.category === 'especiais' || prod.category === 'crepes') {
      if (totalMinutes < 17 * 60) {
        return {
          isAvailable: false,
          reason: 'category_closed',
          badgeText: '⏰ A partir das 17h',
          buttonText: 'Disponível às 17h',
          message: 'Sopas, Caldos e Crepes são servidos a partir das 17:00 até as 00:00.'
        };
      }
    }

    // Bebidas e acompanhamentos ou itens no horário correto
    return {
      isAvailable: true,
      badgeText: prod.badge || '',
      buttonText: prod.hasSizes || prod.allowsAddons || prod.hasFlavors ? '+ Escolher' : '+ Adicionar'
    };
  }

  function updateHeaderStatusUI() {
    const status = getStoreStatus();
    if (dom.headerStatusPulse && dom.headerStatusText) {
      dom.headerStatusPulse.className = `pulse-dot ${status.pulseClass}`.trim();
      dom.headerStatusText.textContent = status.text;
    }
  }

  // =========================================================================
  // SONS SINTÉTICOS SUAVES (WEB AUDIO API - ZERO ARQUIVOS EXTERNOS)
  // =========================================================================
  function playSoftBeep(frequency = 520, type = 'sine', duration = 0.1) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Ignora silenciosamente se o navegador bloquear autoplay
    }
  }

  // =========================================================================
  // TOAST NOTIFICATIONS
  // =========================================================================
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    let icon = '🍲';
    if (type === 'success') icon = '✅';
    if (type === 'error') icon = '⚠️';

    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  }

  // =========================================================================
  // FORMATAÇÃO DE MOEDA (BRL)
  // =========================================================================
  function formatCurrency(value) {
    return Number(value || 0).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });
  }

  // =========================================================================
  // PERSISTÊNCIA LOCAL (LOCAL STORAGE)
  // =========================================================================
  function loadCart() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        state.cart = JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Erro ao carregar carrinho local:', e);
      state.cart = [];
    }
    updateCartUI();
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch (e) {
      console.warn('Erro ao salvar carrinho local:', e);
    }
    updateCartUI();
  }

  // =========================================================================
  // RENDERIZAÇÃO DO CARDÁPIO & FILTROS
  // =========================================================================
  const categoryMeta = {
    sopas: { title: 'Sopas Tradicionais', icon: '🍲', desc: 'Sabor caseiro que acolhe!' },
    especiais: { title: 'Sopas Especiais', icon: '🥘', desc: 'Receitas especiais para momentos especiais!' },
    quentinhas: { title: 'Quentinhas & Pratos', icon: '🍱', desc: 'Almoço caseiro completo e pratos especiais do dia' },
    crepes: { title: 'Crepes do Engenhão', icon: '🥞', desc: 'Crepes salgados, especiais e doces preparados na hora' },
    acompanhamentos: { title: 'Acompanhamentos', icon: '🍞', desc: 'Torradas artesanais para sua refeição' },
    bebidas: { title: 'Bebidas Geladas', icon: '🥤', desc: 'Cervejas, refrigerantes, sucos, chás e águas' }
  };

  function renderCatalog() {
    dom.catalogContainer.innerHTML = '';

    // Filtrar produtos de acordo com a categoria e busca
    const query = state.searchQuery.trim().toLowerCase();
    
    // Categorias a exibir
    const categoriesToRender = state.activeCategory === 'all' 
      ? ['sopas', 'especiais', 'quentinhas', 'crepes', 'acompanhamentos', 'bebidas']
      : [state.activeCategory];

    let totalRendered = 0;

    categoriesToRender.forEach(catKey => {
      const meta = categoryMeta[catKey];
      if (!meta) return;

      const productsInCat = PRODUCTS_DATA.filter(p => {
        const matchesCat = p.category === catKey;
        const matchesQuery = !query || 
          p.name.toLowerCase().includes(query) || 
          p.description.toLowerCase().includes(query);
        return matchesCat && matchesQuery;
      });

      if (productsInCat.length === 0) return;

      totalRendered += productsInCat.length;

      // Grupo de categoria
      const groupDiv = document.createElement('section');
      groupDiv.className = 'category-group';
      groupDiv.id = `cat-${catKey}`;

      // Label de horário por categoria
      const scheduleLabels = {
        sopas: '🕐 Disponível das 17h às 00h',
        especiais: '🕐 Disponível das 17h às 00h',
        quentinhas: '🕐 Disponível das 11h às 16h',
        crepes: '🕐 Disponível das 17h às 00h',
        acompanhamentos: '',
        bebidas: '🕐 Disponível das 11h às 00h'
      };
      const scheduleLabel = scheduleLabels[catKey] || '';
      const scheduleLabelHtml = scheduleLabel
        ? `<span style="font-size:0.73rem; font-weight:600; color:var(--color-text-muted); background:#FFF7ED; padding:3px 10px; border-radius:var(--radius-full); border:1px solid #FBD38D; white-space:nowrap;">${scheduleLabel}</span>`
        : '';

      groupDiv.innerHTML = `
        <div class="category-header">
          <h3 class="category-title">
            <span>${meta.icon}</span> ${meta.title}
          </h3>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            ${scheduleLabelHtml}
            <span class="category-count">${productsInCat.length} ${productsInCat.length === 1 ? 'opção' : 'opções'}</span>
          </div>
        </div>
        <div class="products-grid" id="grid-${catKey}"></div>
      `;

      dom.catalogContainer.appendChild(groupDiv);

      const gridDiv = groupDiv.querySelector(`#grid-${catKey}`);

      productsInCat.forEach(prod => {
        const card = createProductCard(prod);
        gridDiv.appendChild(card);
      });
    });

    // Se nenhum item foi encontrado na busca
    if (totalRendered === 0) {
      dom.catalogContainer.innerHTML = `
        <div style="text-align: center; padding: 48px 16px;">
          <div style="font-size: 3.5rem; margin-bottom: 12px;">🔍</div>
          <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--color-text-title); margin-bottom: 6px;">Nenhum produto encontrado</h3>
          <p style="font-size: 0.88rem; color: var(--color-text-muted); margin-bottom: 16px;">
            Não encontramos resultados para "${state.searchQuery}". Tente outro termo!
          </p>
          <button type="button" class="btn-add-product" id="resetSearchBtn" style="padding: 10px 20px;">
            Ver cardápio completo
          </button>
        </div>
      `;

      const resetBtn = document.getElementById('resetSearchBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.searchQuery = '';
          dom.searchInput.value = '';
          dom.searchClearBtn.style.display = 'none';
          renderCatalog();
        });
      }
    }
  }

  // Criação do Elemento Card de Produto
  function createProductCard(prod) {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-id', prod.id);

    // Verificar disponibilidade de horário / dia
    const availability = checkProductAvailability(prod);

    // Se indisponível, adicionar classe visual de card desabilitado
    if (!availability.isAvailable) {
      card.classList.add('is-unavailable');
    }

    // Contagem deste produto no carrinho
    const inCartQty = state.cart
      .filter(item => item.productId === prod.id)
      .reduce((acc, curr) => acc + curr.quantity, 0);

    // Badge dinâmico baseado na disponibilidade
    let badgeHtml = '';
    if (!availability.isAvailable) {
      badgeHtml = `<div class="badge-tag badge-unavailable">${availability.badgeText}</div>`;
    } else if (prod.isDaySpecial && availability.isAvailable) {
      badgeHtml = `<div class="badge-tag badge-today">${availability.badgeText}</div>`;
    } else if (prod.badge) {
      badgeHtml = `<div class="badge-tag ${prod.badge.includes('Campeão') || prod.badge.includes('Favorito') ? 'badge-gold' : ''}">✨ ${prod.badge}</div>`;
    }

    const cartBadgeHtml = inCartQty > 0 
      ? `<div class="card-cart-qty-badge" title="${inCartQty} no carrinho">${inCartQty}</div>`
      : '';

    const startingPriceText = prod.hasSizes ? 'A partir de' : 'Valor';

    // Botão: desabilitado se indisponível
    const btnClass = availability.isAvailable ? 'btn-add-product' : 'btn-add-product btn-disabled';
    const btnText = availability.isAvailable
      ? (prod.hasSizes || prod.allowsAddons || prod.hasFlavors ? 'Escolher' : 'Adicionar')
      : availability.buttonText;

    card.innerHTML = `
      <div class="card-image-wrap">
        <img class="card-img" src="${prod.image}" alt="${prod.name}" loading="lazy" onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80';">
        ${badgeHtml}
        ${cartBadgeHtml}
      </div>
      <div class="card-body">
        <h4 class="product-name">${prod.name}</h4>
        <p class="product-desc">${prod.description}</p>
        <div class="card-footer">
          <div class="price-box">
            <span class="price-prefix">${startingPriceText}</span>
            <span class="price-value">${formatCurrency(prod.price)}</span>
          </div>
          <button type="button" class="${btnClass}" data-action="open-product" data-id="${prod.id}">
            <span>${availability.isAvailable ? '+' : '⏰'}</span> <span>${btnText}</span>
          </button>
        </div>
      </div>
    `;

    // Evento de clique: apenas abrir se disponível, caso contrário exibir toast
    card.addEventListener('click', (e) => {
      if (!availability.isAvailable) {
        showToast(availability.message || 'Este item não está disponível neste horário.', 'error');
        return;
      }
      openProductCustomizationModal(prod);
    });

    return card;
  }

  // =========================================================================
  // MODAL DE PERSONALIZAÇÃO DO PRODUTO (TAMANHOS, ADICIONAIS, NOTAS)
  // =========================================================================
  function openProductCustomizationModal(prod) {
    // Verificar disponibilidade antes de abrir o modal
    const availability = checkProductAvailability(prod);
    if (!availability.isAvailable) {
      showToast(availability.message || 'Este item não está disponível neste horário.', 'error');
      return;
    }

    state.currentEditingProduct = prod;

    // Resetar seleção
    const defaultSize = prod.hasSizes && prod.sizes && prod.sizes.length > 0 ? prod.sizes[0] : null;
    const defaultFlavor = prod.hasFlavors && prod.flavors && prod.flavors.length > 0 ? prod.flavors[0] : null;
    state.modalSelection = {
      size: defaultSize,
      flavor: defaultFlavor,
      addons: [],
      notes: '',
      quantity: 1
    };

    dom.modalQtyCount.textContent = '1';
    dom.productModalTitle.innerHTML = `<span>🍲</span> ${prod.name}`;

    let html = `
      <div class="product-modal-hero">
        <img class="product-modal-img" src="${prod.image}" alt="${prod.name}" onerror="this.src='https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80';">
      </div>
      <p style="font-size: 0.88rem; color: var(--color-text-body); line-height: 1.5; margin-bottom: 16px;">
        ${prod.description}
      </p>
    `;

    // 1. SABORES / MARCAS (se aplicável, ex: refrigerantes, sucos, cerveja)
    if (prod.hasFlavors && prod.flavors && prod.flavors.length > 0) {
      html += `
        <div class="option-group-title">
          <span>${prod.flavorTitle || 'Escolha o Sabor'}</span>
          <span class="option-group-subtitle">Obrigatório • 1 opção</span>
        </div>
        <div class="size-options-grid" id="modalFlavorGrid" style="grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));">
      `;

      prod.flavors.forEach((flv, idx) => {
        const isSelected = idx === 0 ? 'selected' : '';
        html += `
          <div class="size-option-card flavor-option-card ${isSelected}" data-flavor-name="${flv}">
            <div class="size-card-header">
              <span class="size-card-name" style="font-size: 0.85rem;">${flv}</span>
              <div class="size-card-radio"></div>
            </div>
            <span class="size-card-price" style="font-size: 0.78rem; color: var(--color-text-muted); font-weight: normal;">Opção</span>
          </div>
        `;
      });

      html += `</div>`;
    }

    // 2. TAMANHOS (se aplicável)
    if (prod.hasSizes && prod.sizes && prod.sizes.length > 0) {
      html += `
        <div class="option-group-title">
          <span>Escolha o Tamanho</span>
          <span class="option-group-subtitle">Obrigatório • 1 opção</span>
        </div>
        <div class="size-options-grid" id="modalSizeGrid">
      `;

      prod.sizes.forEach((sz, idx) => {
        const isSelected = idx === 0 ? 'selected' : '';
        html += `
          <div class="size-option-card ${isSelected}" data-size-id="${sz.id}" data-size-price="${sz.price}">
            <div class="size-card-header">
              <span class="size-card-name">${sz.name}</span>
              <div class="size-card-radio"></div>
            </div>
            <span class="size-card-price">${formatCurrency(sz.price)}</span>
          </div>
        `;
      });

      html += `</div>`;
    }

    // 2. ADICIONAIS / EXTRAS (se o produto permitir adicionais)
    if (prod.allowsAddons) {
      const addonsToUse = prod.addonsList || AVAILABLE_ADDONS;
      const groupTitle = prod.category === 'crepes' ? 'Deseja Adicional no Crepe?' : 'Deseja Turbinar seu Caldo?';

      html += `
        <div class="option-group-title">
          <span>${groupTitle}</span>
          <span class="option-group-subtitle">Opcional • Selecione quantos quiser</span>
        </div>
        <div class="addons-list" id="modalAddonsList">
      `;

      addonsToUse.forEach(add => {
        const priceLabel = add.price > 0 ? `+ ${formatCurrency(add.price)}` : 'Grátis';
        html += `
          <div class="addon-item" data-addon-id="${add.id}">
            <div class="addon-left">
              <div class="addon-checkbox">✓</div>
              <span class="addon-name">${add.icon} ${add.name}</span>
            </div>
            <span class="addon-price">${priceLabel}</span>
          </div>
        `;
      });

      html += `</div>`;
    }

    dom.productModalBody.innerHTML = html;

    // Conectar eventos dentro do modal de produto
    setupProductModalEvents(prod);

    // Atualizar preço dinâmico no botão
    updateModalPriceCalculation();

    // Abrir Modal
    dom.productModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function setupProductModalEvents(prod) {
    // Seleção de Sabor / Marca
    const flavorCards = dom.productModalBody.querySelectorAll('.flavor-option-card');
    flavorCards.forEach(card => {
      card.addEventListener('click', () => {
        flavorCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const flvName = card.getAttribute('data-flavor-name');
        state.modalSelection.flavor = flvName;
        playSoftBeep(620, 'sine', 0.05);
      });
    });

    // Seleção de Tamanho
    const sizeCards = dom.productModalBody.querySelectorAll('.size-option-card:not(.flavor-option-card)');
    sizeCards.forEach(card => {
      card.addEventListener('click', () => {
        sizeCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        const sizeId = card.getAttribute('data-size-id');
        state.modalSelection.size = prod.sizes.find(s => s.id === sizeId);
        playSoftBeep(600, 'sine', 0.05);
        updateModalPriceCalculation();
      });
    });

    // Seleção de Adicionais
    const addonItems = dom.productModalBody.querySelectorAll('.addon-item');
    const addonsToUse = prod.addonsList || AVAILABLE_ADDONS;
    addonItems.forEach(item => {
      item.addEventListener('click', () => {
        const addonId = item.getAttribute('data-addon-id');
        const addonObj = addonsToUse.find(a => a.id === addonId);
        if (!addonObj) return;

        const isCurrentlySelected = item.classList.contains('selected');
        if (isCurrentlySelected) {
          item.classList.remove('selected');
          state.modalSelection.addons = state.modalSelection.addons.filter(a => a.id !== addonId);
        } else {
          item.classList.add('selected');
          state.modalSelection.addons.push(addonObj);
        }
        playSoftBeep(580, 'sine', 0.05);
        updateModalPriceCalculation();
      });
    });
  }

  function updateModalPriceCalculation() {
    const prod = state.currentEditingProduct;
    if (!prod) return;

    let unitPrice = prod.price;
    if (prod.hasSizes && state.modalSelection.size) {
      unitPrice = state.modalSelection.size.price;
    }

    const addonsTotal = state.modalSelection.addons.reduce((sum, a) => sum + (a.price || 0), 0);
    const singleItemTotal = unitPrice + addonsTotal;
    const finalTotal = singleItemTotal * state.modalSelection.quantity;

    dom.modalCurrentTotalPrice.textContent = formatCurrency(finalTotal);
  }

  function closeProductModal() {
    dom.productModal.classList.remove('open');
    document.body.style.overflow = '';
    state.currentEditingProduct = null;
  }

  // =========================================================================
  // GERENCIAMENTO DO CARRINHO (ADD, REMOVE, UPDATE QTY)
  // =========================================================================
  function handleConfirmAddToCart() {
    const prod = state.currentEditingProduct;
    if (!prod) return;

    // Calcular preço unitário base
    let basePrice = prod.price;
    let sizeName = null;
    let sizeId = null;

    if (prod.hasSizes && state.modalSelection.size) {
      basePrice = state.modalSelection.size.price;
      sizeName = state.modalSelection.size.name;
      sizeId = state.modalSelection.size.id;
    }

    const addons = [...state.modalSelection.addons];
    const notes = state.modalSelection.notes;
    const quantity = state.modalSelection.quantity;
    const flavor = prod.hasFlavors ? state.modalSelection.flavor : null;

    const addonsTotal = addons.reduce((sum, a) => sum + (a.price || 0), 0);
    const unitTotal = basePrice + addonsTotal;

    // Chave única para agrupar itens idênticos (mesmo produto, tamanho, sabor, adicionais e observação)
    const addonsKey = addons.map(a => a.id).sort().join(',');
    const itemUniqueKey = `${prod.id}_${sizeId || 'nosize'}_${flavor || 'noflavor'}_${addonsKey}_${notes}`;

    const existingIndex = state.cart.findIndex(i => i.uniqueKey === itemUniqueKey);

    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += quantity;
    } else {
      state.cart.push({
        uniqueKey: itemUniqueKey,
        productId: prod.id,
        name: prod.name,
        image: prod.image,
        category: prod.category,
        sizeId: sizeId,
        sizeName: sizeName,
        flavor: flavor,
        addons: addons,
        notes: notes,
        unitPrice: unitTotal,
        quantity: quantity
      });
    }

    saveCart();
    playSoftBeep(700, 'sine', 0.15);
    const flavorDisplay = flavor ? ` (${flavor})` : '';
    showToast(`${quantity}x ${prod.name}${flavorDisplay} adicionado à sacola!`, 'success');
    closeProductModal();
    renderCatalog(); // Para atualizar os badges nos cards
  }

  function changeCartItemQty(index, delta) {
    if (!state.cart[index]) return;
    state.cart[index].quantity += delta;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
      showToast('Item removido da sacola', 'info');
    }
    saveCart();
    renderCartModalItems();
    renderCatalog();
  }

  function removeCartItem(index) {
    if (!state.cart[index]) return;
    const itemName = state.cart[index].name;
    state.cart.splice(index, 1);
    saveCart();
    showToast(`${itemName} removido da sacola`, 'info');
    renderCartModalItems();
    renderCatalog();
  }

  function calculateCartTotals() {
    const totalItems = state.cart.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = state.cart.reduce((sum, i) => sum + (i.unitPrice * i.quantity), 0);
    const deliveryFee = state.checkout.deliveryType === 'delivery' ? state.checkout.deliveryFee : 0;
    const grandTotal = subtotal + deliveryFee;

    return { totalItems, subtotal, deliveryFee, grandTotal };
  }

  function updateCartUI() {
    const { totalItems, subtotal } = calculateCartTotals();

    // Atualizar Barra Fixa Inferior
    if (totalItems > 0) {
      dom.floatingCartBar.classList.add('visible');
      dom.cartBadgeCount.textContent = totalItems;
      dom.cartBarHint.textContent = `${totalItems} ${totalItems === 1 ? 'item na sacola' : 'itens na sacola'}`;
      dom.cartBarTotal.textContent = formatCurrency(subtotal);
    } else {
      dom.floatingCartBar.classList.remove('visible');
    }
  }

  // =========================================================================
  // MODAL DA SACOLA / CARRINHO
  // =========================================================================
  function openCartModal() {
    renderCartModalItems();
    dom.cartModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartModal() {
    dom.cartModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCartModalItems() {
    const { totalItems, subtotal, deliveryFee, grandTotal } = calculateCartTotals();

    dom.cartModalItemCount.textContent = `(${totalItems} ${totalItems === 1 ? 'item' : 'itens'})`;
    dom.cartModalFooterTotal.textContent = formatCurrency(grandTotal);

    if (state.cart.length === 0) {
      dom.cartModalBody.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">🍲</div>
          <h4 class="cart-empty-title">Sua sacola está vazia</h4>
          <p class="cart-empty-desc">Adicione caldos, sopas quentinhas ou acompanhamentos para começar seu pedido!</p>
          <button type="button" class="btn-add-product" id="emptyCartBackBtn" style="padding: 10px 24px;">
            Ver Cardápio
          </button>
        </div>
      `;

      const emptyBackBtn = document.getElementById('emptyCartBackBtn');
      if (emptyBackBtn) {
        emptyBackBtn.addEventListener('click', closeCartModal);
      }

      dom.btnProceedToCheckout.style.display = 'none';
      return;
    }

    dom.btnProceedToCheckout.style.display = 'flex';

    let html = `<div class="cart-items-list">`;

    state.cart.forEach((item, index) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      const sizeTag = item.sizeName ? `<div class="cart-item-size-tag">Tamanho: ${item.sizeName}</div>` : '';
      const flavorTag = item.flavor ? `<div class="cart-item-size-tag" style="color: var(--color-accent); font-weight: 700;">Sabor: ${item.flavor}</div>` : '';
      
      let addonsText = '';
      if (item.addons && item.addons.length > 0) {
        addonsText = `<div class="cart-item-addons-text">• Extras: ${item.addons.map(a => a.name).join(', ')}</div>`;
      }

      let obsText = '';
      if (item.notes) {
        obsText = `<div class="cart-item-obs-text">Obs: "${item.notes}"</div>`;
      }

      html += `
        <div class="cart-item-card">
          <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80';">
          <div class="cart-item-details">
            <div class="cart-item-header">
              <span class="cart-item-title">${item.name}</span>
              <button type="button" class="cart-item-del-btn" data-action="delete-item" data-index="${index}" title="Remover item">✕</button>
            </div>
            ${sizeTag}
            ${flavorTag}
            ${addonsText}
            ${obsText}
            <div class="cart-item-footer">
              <span class="cart-item-price">${formatCurrency(itemSubtotal)}</span>
              <div class="cart-item-stepper">
                <button type="button" data-action="minus" data-index="${index}">–</button>
                <span>${item.quantity}</span>
                <button type="button" data-action="plus" data-index="${index}">+</button>
              </div>
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;

    // Resumo de Valores
    html += `
      <div class="cart-summary-box">
        <div class="cart-summary-row">
          <span>Subtotal dos Itens:</span>
          <span style="font-weight: 700;">${formatCurrency(subtotal)}</span>
        </div>
        <div class="cart-summary-row">
          <span>Entrega estimada:</span>
          <span>${state.checkout.deliveryType === 'delivery' ? formatCurrency(deliveryFee) : 'Grátis (Retirada)'}</span>
        </div>
        <div class="cart-summary-row total-row">
          <span>Total Estimado:</span>
          <span class="total-amount">${formatCurrency(grandTotal)}</span>
        </div>
      </div>
    `;

    dom.cartModalBody.innerHTML = html;

    // Delegar eventos dos botões de controle de itens
    dom.cartModalBody.querySelectorAll('[data-action="minus"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        changeCartItemQty(idx, -1);
      });
    });

    dom.cartModalBody.querySelectorAll('[data-action="plus"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        changeCartItemQty(idx, 1);
      });
    });

    dom.cartModalBody.querySelectorAll('[data-action="delete-item"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        removeCartItem(idx);
      });
    });
  }

  // =========================================================================
  // MODAL DE CHECKOUT & DADOS DO CLIENTE
  // =========================================================================
  function openCheckoutModal() {
    if (state.cart.length === 0) {
      showToast('Adicione produtos à sua sacola antes de finalizar!', 'error');
      return;
    }
    closeCartModal();
    updateCheckoutTotals();
    dom.checkoutModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCheckoutModal() {
    dom.checkoutModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function updateCheckoutTotals() {
    const { subtotal, deliveryFee, grandTotal } = calculateCartTotals();
    dom.checkoutSubtotal.textContent = formatCurrency(subtotal);

    if (state.checkout.deliveryType === 'delivery') {
      dom.checkoutDeliveryFeeRow.style.display = 'flex';
      if (state.checkout.isDeliverable) {
        const distTag = state.checkout.distanceKm ? ` (~${state.checkout.distanceKm} km)` : '';
        dom.checkoutDeliveryFee.textContent = `${formatCurrency(deliveryFee)}${distTag}`;
      } else {
        dom.checkoutDeliveryFee.textContent = 'Fora do raio (> 5 km)';
      }
    } else {
      dom.checkoutDeliveryFeeRow.style.display = 'none';
    }

    dom.checkoutFinalTotal.textContent = formatCurrency(grandTotal);
  }

  // =========================================================================
  // MÁSCARA DINÂMICA DE WHATSAPP / TELEFONE
  // =========================================================================
  function maskPhone(value) {
    if (!value) return '';
    // Manter apenas dígitos numéricos
    let numbers = value.replace(/\D/g, '');
    
    // Limitar a 11 dígitos (DDD + 9 dígitos)
    if (numbers.length > 11) {
      numbers = numbers.slice(0, 11);
    }

    // Aplicação progressiva da máscara
    if (numbers.length === 0) {
      return '';
    } else if (numbers.length <= 2) {
      return `(${numbers}`;
    } else if (numbers.length <= 7) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else {
      // Formato (XX) XXXXX-XXXX
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7)}`;
    }
  }

  // Máscara de CEP (XXXXX-XXX)
  function maskCep(value) {
    let numbers = value.replace(/\D/g, '').slice(0, 8);
    if (numbers.length <= 5) return numbers;
    return `${numbers.slice(0, 5)}-${numbers.slice(5)}`;
  }

  // =========================================================================
  // REGRAS DE DISTÂNCIA & TAXA DE ENTREGA (RAIO DE 5 KM)
  // Endereço Base: R. José dos Reis, 183 - Engenho de Dentro, RJ (CEP 20756-115)
  // Coordenadas: lat -22.8908, lng -43.2944
  // Regras da loja:
  // - Até 1.0 km: R$ 6,00
  // - Mais de 1.0 km até 5.0 km: R$ 10,00
  // - Acima de 5.0 km: Entrega não realizada ("Não fazemos entrega nesse endereço")
  // =========================================================================

  function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Raio da Terra em km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c;
    return Math.round(d * 10) / 10; // Retorna com 1 casa decimal
  }

  // Tabela de distâncias aproximadas para bairros do RJ a partir de R. José dos Reis, 183
  const RIO_NEIGHBORHOOD_DISTANCES = {
    // Até 1 km (R$ 6,00)
    'engenho de dentro': 0.4,
    'todos os santos': 1.0,

    // Mais de 1 km até 5 km (R$ 10,00)
    'encantado': 1.3,
    'abolicao': 1.6,
    'abolição': 1.6,
    'meier': 1.8,
    'méier': 1.8,
    'piedade': 2.0,
    'pilares': 2.2,
    'agua santa': 2.3,
    'água santa': 2.3,
    'cachambi': 2.5,
    'lins de vasconcelos': 2.6,
    'engenho novo': 2.8,
    'del castilho': 3.2,
    'inhauma': 3.5,
    'inhaúma': 3.5,
    'sampaio': 3.6,
    'higienopolis': 3.6,
    'higienópolis': 3.6,
    'cascadura': 3.7,
    'maria da graca': 3.8,
    'maria da graça': 3.8,
    'quintino': 4.0,
    'quintino bocaiuva': 4.0,
    'quintino bocaiúva': 4.0,
    'cavalcanti': 4.1,
    'engenheiro leal': 4.1,
    'riachuelo': 4.3,
    'tomas coelho': 4.3,
    'tomás coelho': 4.3,
    'rocha': 4.7,
    'madureira': 4.8,
    'grajau': 4.7,
    'grajaú': 4.7,
    'vila isabel': 4.9,
    'sao francisco xavier': 4.9,
    'são francisco xavier': 4.9,

    // Acima de 5 km (Fora da área de cobertura)
    'maracana': 5.8,
    'maracanã': 5.8,
    'vicente de carvalho': 5.9,
    'tijuca': 6.5,
    'vila da penha': 6.5,
    'bonsucesso': 6.5,
    'praca da bandeira': 6.8,
    'praça da bandeira': 6.8,
    'ramos': 7.2,
    'penha': 7.5,
    'olaria': 7.8,
    'freguesia': 7.8,
    'rio comprido': 8.0,
    'jacarepagua': 8.5,
    'jacarepaguá': 8.5,
    'estacio': 8.2,
    'estácio': 8.2,
    'centro': 12.0,
    'lapa': 12.5,
    'pavuna': 12.5,
    'catete': 14.0,
    'flamengo': 14.5,
    'botafogo': 16.0,
    'copacabana': 17.0,
    'ipanema': 18.0,
    'leblon': 19.0,
    'barra da tijuca': 16.0,
    'recreio': 24.0,
    'bangu': 20.0,
    'campo grande': 30.0,
    'realengo': 18.0,
    'ilha do governador': 14.5,
    'duque de caxias': 16.0,
    'sao joao de meriti': 14.0,
    'são joão de meriti': 14.0,
    'nilopolis': 16.0,
    'nilópolis': 16.0,
    'nova iguacu': 25.0,
    'nova iguaçu': 25.0,
    'niteroi': 22.0,
    'niterói': 22.0
  };

  async function evaluateDeliveryDistance() {
    if (state.checkout.deliveryType !== 'delivery') return;

    const cep = dom.clientCep.value.replace(/\D/g, '');
    const street = dom.clientStreet.value.trim().toLowerCase();
    const neighborhood = dom.clientNeighborhood.value.trim().toLowerCase();

    // Se ainda não preencheu nem bairro nem CEP, não exibir aviso
    if (!cep && !neighborhood && !street) {
      if (dom.deliveryDistanceNotice) dom.deliveryDistanceNotice.style.display = 'none';
      return;
    }

    let calculatedDistance = null;

    // 1. Tentar obter coordenadas exatas pelo CEP via AwesomeAPI
    if (cep.length === 8) {
      try {
        const resp = await fetch(`https://cep.awesomeapi.com.br/json/${cep}`);
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.lat && data.lng) {
            const lat = parseFloat(data.lat);
            const lng = parseFloat(data.lng);
            if (!isNaN(lat) && !isNaN(lng)) {
              calculatedDistance = calculateHaversineDistance(
                STORE_CONFIG.coords.lat,
                STORE_CONFIG.coords.lng,
                lat,
                lng
              );
            }
          }
        }
      } catch (e) {
        // Fallback silencioso
      }
    }

    // 2. Se a rua for José dos Reis (mesma rua da loja)
    if (calculatedDistance === null) {
      if (street.includes('jose dos reis') || street.includes('josé dos reis')) {
        calculatedDistance = 0.3; // Mesma rua da loja
      }
    }

    // 3. Fallback inteligente por Bairro
    if (calculatedDistance === null && neighborhood) {
      const cleanNeighborhood = neighborhood
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

      for (const [key, dist] of Object.entries(RIO_NEIGHBORHOOD_DISTANCES)) {
        const cleanKey = key.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        if (cleanNeighborhood.includes(cleanKey) || cleanKey.includes(cleanNeighborhood)) {
          calculatedDistance = dist;
          break;
        }
      }
    }

    // Se ainda não conseguiu calcular
    if (calculatedDistance === null) {
      if (neighborhood.length > 2) {
        // Bairro desconhecido ou fora do raio da Zona Norte
        calculatedDistance = 6.2;
      } else {
        return;
      }
    }

    state.checkout.distanceKm = calculatedDistance;

    // Aplicar regras da loja solicitadas pelo cliente:
    // 1. Até 1 km: R$ 6,00
    // 2. Mais de 1 km até 5 km: R$ 10,00
    // 3. Acima de 5 km: Não fazemos entrega nesse endereço
    if (calculatedDistance <= 1.0) {
      state.checkout.isDeliverable = true;
      state.checkout.deliveryFee = 6.00;
      updateDeliveryNoticeUI({
        status: 'success',
        title: '🛵 Entrega Disponível!',
        distance: calculatedDistance,
        fee: 6.00,
        message: 'Endereço bem pertinho da loja (até 1 km). ⏱️ Tempo estimado de entrega: aproximadamente 40 minutos.'
      });
    } else if (calculatedDistance > 1.0 && calculatedDistance <= 5.0) {
      state.checkout.isDeliverable = true;
      state.checkout.deliveryFee = 10.00;
      updateDeliveryNoticeUI({
        status: 'success',
        title: '🛵 Entrega Disponível!',
        distance: calculatedDistance,
        fee: 10.00,
        message: 'Endereço no raio de atendimento (de 1 km até 5 km). ⏱️ Tempo estimado de entrega: aproximadamente 40 minutos.'
      });
    } else {
      state.checkout.isDeliverable = false;
      state.checkout.deliveryFee = 0;
      updateDeliveryNoticeUI({
        status: 'error',
        title: '⛔ Não fazemos entrega nesse endereço',
        distance: calculatedDistance,
        fee: null,
        message: `A distância é de aproximadamente ${calculatedDistance} km. Nosso raio máximo de entrega é de 5 km (R. José dos Reis, 183 - Engenho de Dentro). Selecione a opção "Retirada no Local" para retirar seu pedido quentinho no balcão!`
      });
    }

    updateCheckoutTotals();
  }

  function updateDeliveryNoticeUI({ status, title, distance, fee, message }) {
    if (!dom.deliveryDistanceNotice) return;

    dom.deliveryDistanceNotice.style.display = 'block';
    dom.deliveryDistanceNotice.className = `delivery-distance-notice notice-${status}`;

    let feeHtml = '';
    if (fee !== null) {
      feeHtml = `<div class="notice-fee-highlight">Taxa de Frete: ${formatCurrency(fee)} • Distância: ~${distance} km</div>`;
    } else {
      feeHtml = `<div class="notice-fee-highlight" style="color: #991B1B;">Distância estimada: ~${distance} km (Máximo permitido: 5 km)</div>`;
    }

    dom.deliveryDistanceNotice.innerHTML = `
      <div class="notice-header">
        <span>${title}</span>
      </div>
      <div class="notice-details">${message}</div>
      ${feeHtml}
    `;
  }

  // Busca rápida de CEP via APIs públicas (ViaCEP + AwesomeAPI)
  async function lookupCep(cepValue) {
    const cleanCep = cepValue.replace(/\D/g, '');
    if (cleanCep.length !== 8) {
      showToast('Digite um CEP válido com 8 dígitos', 'error');
      return;
    }

    dom.btnSearchCep.textContent = 'Buscando...';
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();
      if (data.erro) {
        showToast('CEP não encontrado. Preencha o endereço manualmente.', 'error');
      } else {
        if (data.logradouro) dom.clientStreet.value = data.logradouro;
        if (data.bairro) dom.clientNeighborhood.value = data.bairro;
        dom.clientNumber.focus();
        showToast('Endereço preenchido automaticamente!', 'success');
        
        // Avaliar imediatamente a distância e valor do frete
        await evaluateDeliveryDistance();
      }
    } catch (e) {
      showToast('Erro ao consultar CEP. Preencha manualmente.', 'error');
      // Tenta avaliar mesmo com erro de busca de logradouro
      evaluateDeliveryDistance();
    } finally {
      dom.btnSearchCep.textContent = 'Buscar';
    }
  }

  // =========================================================================
  // VALIDAÇÕES & ENVIO PARA A API DO WHATSAPP (REGRA PRINCIPAL)
  // =========================================================================
  function validateAndSubmitOrder() {
    // 1. Carrinho não pode estar vazio
    if (state.cart.length === 0) {
      showToast('Sua sacola está vazia!', 'error');
      return;
    }

    // Limpar estados de erro prévios
    const invalidInputs = dom.checkoutModal.querySelectorAll('.is-invalid');
    invalidInputs.forEach(i => i.classList.remove('is-invalid'));

    let hasErrors = false;

    // 2. Validação do Nome
    const name = dom.clientName.value.trim();
    if (!name || name.length < 3) {
      dom.clientName.classList.add('is-invalid');
      hasErrors = true;
    }

    // 3. Validação do Telefone WhatsApp
    const phone = dom.clientPhone.value.trim();
    const phoneDigits = phone.replace(/\D/g, '');
    if (!phone || phoneDigits.length < 10) {
      dom.clientPhone.classList.add('is-invalid');
      hasErrors = true;
    }

    // 4. Se for Delivery, validação do endereço
    let street = '';
    let number = '';
    let neighborhood = '';
    let complement = '';

    if (state.checkout.deliveryType === 'delivery') {
      street = dom.clientStreet.value.trim();
      number = dom.clientNumber.value.trim();
      neighborhood = dom.clientNeighborhood.value.trim();
      complement = dom.clientComplement.value.trim();

      if (!street) {
        dom.clientStreet.classList.add('is-invalid');
        hasErrors = true;
      }
      if (!number) {
        dom.clientNumber.classList.add('is-invalid');
        hasErrors = true;
      }
      if (!neighborhood) {
        dom.clientNeighborhood.classList.add('is-invalid');
        hasErrors = true;
      }
    }

    if (hasErrors) {
      playSoftBeep(300, 'square', 0.2);
      showToast('Por favor, preencha os campos obrigatórios destacados em vermelho.', 'error');
      return;
    }

    // 5. Validação de distância de entrega (raio máximo de 5 km)
    if (state.checkout.deliveryType === 'delivery') {
      if (!state.checkout.isDeliverable) {
        playSoftBeep(300, 'square', 0.2);
        showToast('Desculpe, não fazemos entrega nesse endereço (fora do raio de 5 km). Por favor, selecione "Retirada no Local" ou altere o endereço.', 'error');
        if (dom.deliveryDistanceNotice) {
          dom.deliveryDistanceNotice.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
    }

    // Informações adicionais
    const paymentMethod = state.checkout.paymentMethod;
    const change = dom.clientChange.value.trim();
    const generalNotes = dom.clientGeneralNotes.value.trim();
    const { subtotal, deliveryFee, grandTotal } = calculateCartTotals();

    // =======================================================================
    // FORMATAÇÃO COMPACTA, ORGANIZADA E SEM EMOJIS PARA O WHATSAPP
    // =======================================================================
    let msg = `*PEDIDO - SOPA DO ENGENHÃO*\n`;
    msg += `----------------------------------------\n`;
    msg += `*Cliente:* ${name}\n`;
    msg += `*Telefone:* ${phone}\n`;

    if (state.checkout.deliveryType === 'delivery') {
      const complText = complement ? ` (${complement})` : '';
      msg += `*Recebimento:* Entrega (Delivery)\n`;
      msg += `*Endereço:* ${street}, Nº ${number} - ${neighborhood}${complText}\n`;
      const distInfo = state.checkout.distanceKm ? ` (~${state.checkout.distanceKm} km)` : '';
      msg += `*Frete:* ${formatCurrency(deliveryFee)}${distInfo}\n`;
      msg += `*Previsão:* 40 minutos\n`;
    } else {
      msg += `*Recebimento:* Retirada no Local\n`;
      msg += `*Local:* ${STORE_CONFIG.address}\n`;
      msg += `*Previsão:* 20 a 30 minutos\n`;
    }

    msg += `----------------------------------------\n`;
    msg += `*ITENS DO PEDIDO:*\n`;

    state.cart.forEach((item) => {
      const itemSubtotal = item.unitPrice * item.quantity;
      const sizeStr = item.sizeName ? ` (${item.sizeName})` : '';
      msg += `• ${item.quantity}x ${item.name}${sizeStr} - ${formatCurrency(itemSubtotal)}\n`;

      if (item.flavor) {
        msg += `  Sabor: ${item.flavor}\n`;
      }

      if (item.addons && item.addons.length > 0) {
        const addonsFormatted = item.addons.map(a => a.name).join(', ');
        msg += `  Extras: ${addonsFormatted}\n`;
      }

      if (item.notes) {
        msg += `  Obs: ${item.notes}\n`;
      }
    });

    msg += `----------------------------------------\n`;

    // Forma de Pagamento
    let paymentDetails = paymentMethod;
    if (paymentMethod === 'Dinheiro') {
      paymentDetails += change ? ` (Troco para ${change})` : ' (Sem troco)';
    }
    msg += `*Pagamento:* ${paymentDetails}\n`;

    // Observações Gerais
    if (generalNotes) {
      msg += `*Obs do Pedido:* ${generalNotes}\n`;
    }

    // Valores Finais
    msg += `*Subtotal:* ${formatCurrency(subtotal)}\n`;
    if (state.checkout.deliveryType === 'delivery') {
      msg += `*Taxa de Entrega:* ${formatCurrency(deliveryFee)}\n`;
    }
    msg += `*TOTAL A PAGAR: ${formatCurrency(grandTotal)}*\n`;
    msg += `----------------------------------------\n`;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('pt-BR');
    const formattedTime = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    msg += `Enviado em ${formattedDate} às ${formattedTime}.\n`;
    msg += `Aguardando confirmação do pedido.`;

    // Codificação URI oficial
    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodedMsg}`;

    playSoftBeep(880, 'sine', 0.2);
    showToast('Redirecionando para o WhatsApp da loja...', 'success');

    // Redirecionamento oficial
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
    }, 600);
  }

  // =========================================================================
  // INICIALIZAÇÃO DE EVENTOS GLOBAIS
  // =========================================================================
  function initEvents() {
    // 1. Busca em Tempo Real
    dom.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      dom.searchClearBtn.style.display = state.searchQuery ? 'block' : 'none';
      renderCatalog();
    });

    dom.searchClearBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      state.searchQuery = '';
      dom.searchClearBtn.style.display = 'none';
      renderCatalog();
      dom.searchInput.focus();
    });

    // 2. Abas de Categorias (Filtro Horizontal)
    const catButtons = dom.categoriesTrack.querySelectorAll('.category-tab-btn');
    catButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        catButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeCategory = btn.getAttribute('data-category');
        renderCatalog();

        // Se o usuário selecionou uma categoria específica, rola até ela se aplicável
        if (state.activeCategory !== 'all') {
          const targetSection = document.getElementById(`cat-${state.activeCategory}`);
          if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    });

    // 3. Botão Flutuante da Sacola
    dom.openCartFromBarBtn.addEventListener('click', openCartModal);

    // 4. Modal de Produto (Fechar e Steppers)
    dom.closeProductModalBtn.addEventListener('click', closeProductModal);
    dom.productModal.addEventListener('click', (e) => {
      if (e.target === dom.productModal) closeProductModal();
    });

    dom.modalQtyMinus.addEventListener('click', () => {
      if (state.modalSelection.quantity > 1) {
        state.modalSelection.quantity--;
        dom.modalQtyCount.textContent = state.modalSelection.quantity;
        updateModalPriceCalculation();
      }
    });

    dom.modalQtyPlus.addEventListener('click', () => {
      state.modalSelection.quantity++;
      dom.modalQtyCount.textContent = state.modalSelection.quantity;
      updateModalPriceCalculation();
    });

    dom.btnConfirmAddToCart.addEventListener('click', handleConfirmAddToCart);

    // 5. Modal do Carrinho (Fechar e Checkout)
    dom.closeCartModalBtn.addEventListener('click', closeCartModal);
    dom.cartModal.addEventListener('click', (e) => {
      if (e.target === dom.cartModal) closeCartModal();
    });
    dom.btnProceedToCheckout.addEventListener('click', openCheckoutModal);

    // 6. Modal de Checkout (Fechar e Tabs)
    dom.closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
    dom.checkoutModal.addEventListener('click', (e) => {
      if (e.target === dom.checkoutModal) closeCheckoutModal();
    });

    // Tipo de Entrega (Delivery vs Retirada)
    dom.tabDelivery.addEventListener('click', () => {
      dom.tabDelivery.classList.add('active');
      dom.tabPickup.classList.remove('active');
      state.checkout.deliveryType = 'delivery';
      dom.deliveryAddressSection.style.display = 'block';
      dom.pickupInfoBox.style.display = 'none';
      evaluateDeliveryDistance();
      updateCheckoutTotals();
    });

    dom.tabPickup.addEventListener('click', () => {
      dom.tabPickup.classList.add('active');
      dom.tabDelivery.classList.remove('active');
      state.checkout.deliveryType = 'retirada';
      state.checkout.isDeliverable = true;
      dom.deliveryAddressSection.style.display = 'none';
      dom.pickupInfoBox.style.display = 'block';
      if (dom.deliveryDistanceNotice) {
        dom.deliveryDistanceNotice.style.display = 'none';
      }
      updateCheckoutTotals();
    });

    // Formas de Pagamento
    const paymentCards = dom.checkoutModal.querySelectorAll('.payment-card');
    paymentCards.forEach(card => {
      card.addEventListener('click', () => {
        paymentCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        state.checkout.paymentMethod = card.getAttribute('data-payment');

        // Exibir campo de troco apenas para Dinheiro
        if (state.checkout.paymentMethod === 'Dinheiro') {
          dom.changeFieldWrap.classList.add('visible');
          dom.clientChange.focus();
        } else {
          dom.changeFieldWrap.classList.remove('visible');
        }
      });
    });

    // Máscara no telefone WhatsApp
    dom.clientPhone.addEventListener('input', (e) => {
      e.target.value = maskPhone(e.target.value);
    });

    // Máscara e busca no CEP (com detecção automática ao completar 8 dígitos)
    dom.clientCep.addEventListener('input', (e) => {
      e.target.value = maskCep(e.target.value);
      const clean = e.target.value.replace(/\D/g, '');
      if (clean.length === 8) {
        lookupCep(clean);
      }
    });

    dom.btnSearchCep.addEventListener('click', () => {
      lookupCep(dom.clientCep.value);
    });

    // Tecla Enter no CEP
    dom.clientCep.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        lookupCep(dom.clientCep.value);
      }
    });

    // Reavaliação de distância ao alterar Rua ou Bairro
    dom.clientStreet.addEventListener('change', evaluateDeliveryDistance);
    dom.clientStreet.addEventListener('blur', evaluateDeliveryDistance);
    dom.clientNeighborhood.addEventListener('change', evaluateDeliveryDistance);
    dom.clientNeighborhood.addEventListener('blur', evaluateDeliveryDistance);

    // Disparo oficial do WhatsApp
    dom.btnSubmitWhatsApp.addEventListener('click', validateAndSubmitOrder);

    // Fechar modais ao teclar ESC
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeProductModal();
        closeCartModal();
        closeCheckoutModal();
      }
    });
  }

  // =========================================================================
  // BOOTSTRAP DA APLICAÇÃO
  // =========================================================================
  function init() {
    renderCatalog();
    loadCart();
    initEvents();

    // Atualizar status de aberto/fechado no header
    updateHeaderStatusUI();
    // Auto-refresh do status a cada 60 segundos
    setInterval(() => {
      updateHeaderStatusUI();
      renderCatalog(); // Recarregar cards para refletir mudanças de horário
    }, 60000);

    // Registrar Service Worker para PWA (Instalação no celular)
    if ('serviceWorker' in navigator && (window.location.protocol.startsWith('http') || window.location.protocol === 'https:')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  // Inicializa quando o DOM estiver pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

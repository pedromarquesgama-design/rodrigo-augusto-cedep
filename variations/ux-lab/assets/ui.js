/* CEDEP variations — shared UI engine. */
(() => {
  const D = window.CEDEP_DATA;
  const ICONS = window.CEDEP_ICONS || {};

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const money = null; // no prices in this catalogue: quotations only

  function icon(name, cls = '') {
    const data = ICONS[name];
    if (!data) return '';
    const inner = data.map(([tag, attrs]) => {
      const a = Object.entries(attrs || {}).map(([k, v]) => `${k}="${esc(v)}"`).join(' ');
      return `<${tag} ${a}/>`;
    }).join('');
    return `<span class="ic ${cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</svg></span>`;
  }
  window.icon = icon;

  function hydrateIcons() {
    $$('[data-icon]').forEach((el) => {
      const name = el.getAttribute('data-icon');
      if (ICONS[name]) el.innerHTML = icon(name).replace(/^<span[^>]*>|<\/span>$/g, '');
    });
  }

  const productById = (id) => D.products.find((p) => p.id === id);
  const categoryById = (id) => D.categories.find((c) => c.id === id);

  function productAllText(p) {
    return norm([p.name, p.brand, p.categoryName, p.type, p.description, p.application, p.packaging, (p.specs || []).join(' '), (p.viscosities || []).join(' ')].join(' '));
  }

  /* ---------- state ---------- */
  const state = { q: '', category: null, visc: null, brand: null, vehicle: null, sort: 'relevance' };

  function matches(p) {
    if (state.category && p.categoryId !== state.category) return false;
    if (state.brand && p.brand !== state.brand) return false;
    if (state.visc) {
      const hay = norm([p.name, ...(p.viscosities || []), ...(p.specs || [])].join(' '));
      if (!hay.includes(norm(state.visc))) return false;
    }
    if (state.vehicle) {
      const v = D.vehicles.find((x) => x.id === state.vehicle);
      if (v && !v.categories.includes(p.categoryId)) return false;
    }
    if (state.q.trim()) {
      const tokens = norm(state.q).split(/\s+/).filter(Boolean);
      const hay = productAllText(p);
      if (!tokens.every((t) => hay.includes(t))) return false;
    }
    return true;
  }

  function filtered() {
    let list = D.products.filter(matches);
    if (state.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
    else if (state.sort === 'za') list.sort((a, b) => b.name.localeCompare(a.name, 'pt-BR'));
    else list.sort((a, b) => Number(b.featured) - Number(a.featured) || Number(b.mostSearched) - Number(a.mostSearched));
    return list;
  }

  /* ---------- product markup ---------- */
  function variantPills(p, activeIndex = 0) {
    return p.variations.map((v, i) => `<button type="button" class="pcard-var${i === activeIndex ? ' is-active' : ''}" data-var="${esc(v)}" aria-pressed="${i === activeIndex}">${esc(v)}</button>`).join('');
  }

  function productCard(p, mode = 'grid') {
    const compact = mode === 'compact' ? ' pcard--compact' : '';
    const specs = (p.specs || []).filter((s) => !(p.viscosities || []).includes(s)).slice(0, 3).map((s) => `<span class="tag">${esc(s)}</span>`).join('');
    const visc = (p.viscosities || []).slice(0, 2).map((v) => `<span class="tag tag--mono" style="background:#17191d;color:#fff;border-color:#17191d">${esc(v)}</span>`).join('');
    return `<article class="pcard${compact}" data-product="${esc(p.id)}" data-selected-var="${esc((p.variations || [])[0] || '')}">
      <div class="pcard-media">
        <span class="badge badge-navy pcard-brand">${esc(p.brand)}</span>
        <button type="button" class="pcard-fav" data-fav="${esc(p.id)}" aria-label="Salvar ${esc(p.brand)} ${esc(p.name)} nos favoritos" aria-pressed="false">${icon('heart')}</button>
        <button type="button" class="pcard-photo" data-quickview="${esc(p.id)}" aria-label="Ver detalhes de ${esc(p.brand)} ${esc(p.name)}">
          <img src="${esc(p.image)}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy" width="600" height="600" />
        </button>
        ${visc ? `<div class="pcard-visc">${visc}</div>` : ''}
      </div>
      <div class="pcard-body">
        <p class="pcard-cat"><span>${esc(p.categoryName)}</span><span class="mono">${esc(p.code)}</span></p>
        <h3 class="pcard-name"><button type="button" data-quickview="${esc(p.id)}">${esc(p.brand)} — ${esc(p.name)}</button></h3>
        <p class="pcard-desc">${esc(p.description)}</p>
        <div class="pcard-specs">${specs}</div>
        <div class="pcard-foot">
          ${p.variations && p.variations.length > 1 ? `<div class="pcard-vars" role="group" aria-label="Variações de ${esc(p.name)}">${variantPills(p)}</div>` : `<span class="tag tag--mono">${esc(p.viscosities[0] || p.packaging)}</span>`}
          <div class="pcard-actions">
            <button type="button" class="btn btn-outline btn-sm pcard-details" data-quickview="${esc(p.id)}">Detalhes</button>
            <button type="button" class="btn btn-primary btn-sm" data-add="${esc(p.id)}">Adicionar</button>
          </div>
        </div>
      </div>
    </article>`;
  }

  function productRow(p) {
    const opts = p.variations.map((v, i) => `<option value="${esc(v)}"${i === 0 ? ' selected' : ''}>${esc(v)}</option>`).join('');
    return `<article class="prow" data-product="${esc(p.id)}" data-selected-var="${esc((p.variations || [])[0] || '')}">
      <div class="prow-media"><button type="button" data-quickview="${esc(p.id)}" aria-label="Ver ${esc(p.name)}"><img src="${esc(p.image)}" alt="${esc(p.brand)} ${esc(p.name)}" loading="lazy" /></button></div>
      <div class="prow-main">
        <p class="prow-brand mono">${esc(p.brand)} · ${esc(p.code)}</p>
        <h3><button type="button" data-quickview="${esc(p.id)}">${esc(p.name)}</button></h3>
        <p class="prow-desc">${esc(p.description)}</p>
        <div class="prow-specs">${(p.specs || []).slice(0, 4).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
      </div>
      <div class="prow-col prow-app"><span class="prow-label">Aplicação</span><span>${esc(p.application)}</span><span class="prow-pack">${esc(p.packaging)}</span></div>
      <div class="prow-col prow-var"><label class="prow-label" for="v-${esc(p.id)}">Variação</label>
        ${p.variations.length ? `<select id="v-${esc(p.id)}" class="select" data-row-var>${opts || '<option>Padrão</option>'}</select>` : `<span class="tag">${esc(p.viscosities[0] || 'Padrão')}</span>`}
      </div>
      <div class="prow-actions">
        <div class="qty" aria-label="Quantidade"><button type="button" data-qty step="-1" aria-label="Diminuir">${icon('minus')}</button><input type="number" min="1" max="99" value="1" aria-label="Quantidade de ${esc(p.name)}" /><button type="button" data-qty step="1" aria-label="Aumentar">${icon('plus')}</button></div>
        <button type="button" class="btn btn-primary" data-add="${esc(p.id)}">Adicionar</button>
      </div>
    </article>`;
  }

  /* ---------- product list rendering ---------- */
  function renderProducts() {
    $$('[data-products]').forEach((el) => {
      const src = el.dataset.products;
      const mode = el.dataset.mode || 'grid';
      let list;
      if (src === 'featured') list = D.products.filter((p) => p.featured);
      else if (src === 'searched') list = D.products.filter((p) => p.mostSearched);
      else if (src === 'category') list = D.products.filter((p) => p.categoryId === el.dataset.category);
      else if (src === 'brand') list = D.products.filter((p) => p.brand === el.dataset.brand);
      else list = [...D.products];
      if (el.hasAttribute('data-live')) list = list.filter(matches);
      if (state.sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
      else if (state.sort === 'za') list.sort((a, b) => b.name.localeCompare(a.name, 'pt-BR'));
      const limit = el.dataset.limit ? Number(el.dataset.limit) : list.length;
      const shown = list.slice(0, limit);
      el.innerHTML = shown.map((p) => (mode === 'row' ? productRow(p) : productCard(p, mode))).join('');
      if (!shown.length) {
        el.innerHTML = `<div class="empty" style="grid-column:1/-1">
          ${icon('scan-search', 'ic--xl')}
          <h3>Nenhum produto com esses filtros</h3>
          <p>Tente outra viscosidade, categoria ou termo. Se preferir, fale com a equipe.</p>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:14px">
            <button type="button" class="btn btn-outline btn-sm" data-clear>Limpar filtros</button>
            <a class="btn btn-wa btn-sm" href="${D.generalUrl}" target="_blank" rel="noopener">${icon('message-circle')} Falar no WhatsApp</a>
          </div>
        </div>`;
      }
    });
    updateCounts();
    syncControls();
    syncFavButtons();
    bindVideoPause();
  }

  function updateCounts() {
    const n = D.products.filter(matches).length;
    $$('[data-count]').forEach((el) => { el.textContent = n; });
    $$('[data-count-label]').forEach((el) => { el.textContent = n === 1 ? '1 produto' : n + ' produtos'; });
  }

  function syncControls() {
    $$('[data-filter]').forEach((el) => {
      const key = el.dataset.filter;
      const val = el.dataset.value;
      const active = state[key] === val;
      if (el.getAttribute('role') === 'tab') {
        el.setAttribute('aria-selected', String(active));
        el.classList.toggle('is-active', active);
      } else {
        el.setAttribute('aria-pressed', String(active));
        el.classList.toggle('is-active', active);
      }
    });
    $$('[data-filter-label]').forEach((el) => {
      const key = el.dataset.filterLabel;
      el.textContent = state[key] || el.dataset.empty || 'Todas';
    });
    $$('[data-filter-active]').forEach((el) => {
      el.hidden = !(state.category || state.visc || state.brand || state.vehicle || state.q);
    });
  }

  function setFilter(key, val) {
    state[key] = state[key] === val ? null : val;
    renderProducts();
    document.dispatchEvent(new CustomEvent('cedep:filter', { detail: { ...state } }));
  }

  function clearFilters() {
    state.q = '';
    state.category = null;
    state.visc = null;
    state.brand = null;
    state.vehicle = null;
    $$('[data-search]').forEach((input) => { input.value = ''; input.closest('.searchbox')?.classList.remove('has-value'); });
    renderProducts();
    document.dispatchEvent(new CustomEvent('cedep:filter', { detail: { ...state } }));
  }

  /* ---------- local store ---------- */
  const CART_KEY = 'cedep_variations_cart_v1';
  const FAV_KEY = 'cedep_variations_favs_v1';
  const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
  let cart = read(CART_KEY, []);
  let favs = read(FAV_KEY, []);

  const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));
  const saveFavs = () => localStorage.setItem(FAV_KEY, JSON.stringify(favs));

  function cartUnits() { return cart.reduce((n, it) => n + it.qty, 0); }

  function updateBadges() {
    const units = cartUnits();
    $$('[data-cart-count]').forEach((el) => { el.textContent = units; el.hidden = units === 0; });
    $$('[data-fav-count]').forEach((el) => { el.textContent = favs.length; el.hidden = favs.length === 0; });
    $$('[data-cart-label]').forEach((el) => { el.textContent = units === 0 ? 'Orçamento vazio' : units + (units === 1 ? ' item' : ' itens'); });
    $$('[data-open-cart]').forEach((el) => el.setAttribute('aria-label', units ? `Abrir orçamento com ${units} ${units === 1 ? 'item' : 'itens'}` : 'Abrir orçamento'));
  }

  const cartProduct = (it) => productById(it.productId);
  const cartVariation = (it) => (cartProduct(it)?.variations || []).find((v) => v === it.variation) || it.variation || '';

  function addToCart(id, variation, qty = 1) {
    const p = productById(id);
    if (!p) return;
    const v = variation || (p.variations || [])[0] || '';
    const existing = cart.find((it) => it.productId === id && it.variation === v);
    if (existing) existing.qty = Math.min(99, existing.qty + qty);
    else cart.push({ productId: id, variation: v, qty: Math.min(99, qty) });
    saveCart();
    updateBadges();
    renderCart();
    toast(`<b>${esc(p.brand)} ${esc(p.name)}</b> adicionado ao orçamento.`, '#cart');
    animateCart();
  }

  function animateCart() {
    $$('[data-open-cart]').forEach((el) => {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    });
  }

  function setQty(id, variation, qty) {
    const it = cart.find((x) => x.productId === id && x.variation === variation);
    if (!it) return;
    it.qty = Math.max(1, Math.min(99, qty));
    saveCart(); updateBadges(); renderCart();
  }

  function removeLine(id, variation) {
    cart = cart.filter((x) => !(x.productId === id && x.variation === variation));
    saveCart(); updateBadges(); renderCart();
  }

  /* ---------- cart drawer ---------- */
  function ensureChrome() {
    if (!$('#cart-dialog')) {
      document.body.insertAdjacentHTML('beforeend', `
      <dialog id="cart-dialog" class="sheet drawer-right" aria-labelledby="cart-title">
        <div class="sheet-panel">
          <div class="sheet-head">
            <div><h2 id="cart-title">Seu orçamento</h2><p class="muted" style="font-size:11.5px" data-cart-label>Orçamento vazio</p></div>
            <button type="button" class="close-x" data-close aria-label="Fechar orçamento">${icon('x')}</button>
          </div>
          <div class="sheet-body" data-cart-body></div>
          <div class="sheet-foot" data-cart-foot></div>
        </div>
      </dialog>`);
    }
    if (!$('#fav-dialog')) {
      document.body.insertAdjacentHTML('beforeend', `
      <dialog id="fav-dialog" class="sheet drawer-right" aria-labelledby="fav-title">
        <div class="sheet-panel">
          <div class="sheet-head">
            <div><h2 id="fav-title">Favoritos</h2><p class="muted" style="font-size:11.5px" data-fav-label></p></div>
            <button type="button" class="close-x" data-close aria-label="Fechar favoritos">${icon('x')}</button>
          </div>
          <div class="sheet-body" data-fav-body></div>
        </div>
      </dialog>`);
    }
    if (!$('#quick-dialog')) {
      document.body.insertAdjacentHTML('beforeend', `
      <dialog id="quick-dialog" class="sheet modal-center" aria-labelledby="quick-title">
        <div class="sheet-panel"><div data-quick-body></div></div>
      </dialog>`);
    }
    if (!$('.toasts')) document.body.insertAdjacentHTML('beforeend', '<div class="toasts" role="status" aria-live="polite"></div>');
    if (!$('.mobile-dock') && document.body.hasAttribute('data-dock')) {
      document.body.classList.add('has-dock');
      document.body.insertAdjacentHTML('beforeend', `<nav class="mobile-dock" aria-label="Atalhos">
        <a href="#top" class="is-active">${icon('store')}Início</a>
        <a href="#catalogo">${icon('layout-grid')}Catálogo</a>
        <button type="button" data-open-favorites>${icon('heart')}Favoritos<span class="dock-dot" data-fav-count hidden>0</span></button>
        <button type="button" data-open-cart>${icon('shopping-bag')}Orçamento<span class="dock-dot" data-cart-count hidden>0</span></button>
      </nav>`);
    }
    if (!$('.variation-tab') && !document.body.hasAttribute('data-no-variation-tab')) {
      document.body.insertAdjacentHTML('beforeend', `<a class="variation-tab" href="./index.html" title="Voltar ao índice de variações">${icon('layout-grid')} Variações</a>`);
    }
  }

  function renderCart() {
    const body = $('[data-cart-body]');
    const foot = $('[data-cart-foot]');
    if (!body) return;
    const items = cart.map((it) => ({ ...it, product: cartProduct(it), variationLabel: cartVariation(it) })).filter((it) => it.product);
    if (!items.length) {
      body.innerHTML = `<div class="empty">${icon('shopping-bag', 'ic--xl')}<h3>Seu orçamento está vazio</h3><p>Adicione produtos do catálogo e envie a lista para a equipe.</p><button type="button" class="btn btn-primary btn-sm" style="margin-top:14px" data-close data-goto="[data-catalog]">Explorar catálogo</button></div>`;
      foot.innerHTML = '';
      return;
    }
    body.innerHTML = items.map((it) => `<div class="line">
      <div class="line-media"><img src="${esc(it.product.image)}" alt="" /></div>
      <div>
        <p class="line-name">${esc(it.product.brand)} — ${esc(it.product.name)}</p>
        <p class="line-meta">${esc(it.variationLabel || it.product.packaging)}</p>
        <div class="line-tools">
          <div class="qty"><button type="button" data-cart-step="-1" data-id="${esc(it.productId)}" data-var="${esc(it.variation)}" aria-label="Diminuir">${icon('minus')}</button><input type="number" value="${it.qty}" min="1" max="99" data-cart-qty data-id="${esc(it.productId)}" data-var="${esc(it.variation)}" aria-label="Quantidade" /><button type="button" data-cart-step="1" data-id="${esc(it.productId)}" data-var="${esc(it.variation)}" aria-label="Aumentar">${icon('plus')}</button></div>
          <button type="button" class="line-remove" data-cart-remove data-id="${esc(it.productId)}" data-var="${esc(it.variation)}" aria-label="Remover">${icon('trash-2')}</button>
        </div>
      </div>
      <div class="mono" style="font-size:12px;color:var(--muted)">${it.qty}x</div>
    </div>`).join('');
    const units = cartUnits();
    foot.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px"><span class="muted" style="font-size:12px">Total de itens</span><b class="mono" style="font-size:16px">${units}</b></div>
      <a class="btn btn-wa btn-lg btn-block" href="${D.quoteUrl(cart.map((it) => ({ qty: it.qty, product: cartProduct(it), variation: cartVariation(it) })))}" target="_blank" rel="noopener">${icon('message-circle')} Solicitar orçamento no WhatsApp</a>
      <p class="muted center" style="font-size:11px;margin-top:8px">Valores e disponibilidade confirmados pela equipe no atendimento.</p>
      <button type="button" class="btn btn-ghost btn-sm btn-block" style="margin-top:4px" data-clear-cart>Limpar lista</button>`;
  }

  function renderFavs() {
    const body = $('[data-fav-body]');
    const label = $('[data-fav-label]');
    if (!body) return;
    const items = favs.map(productById).filter(Boolean);
    if (label) label.textContent = items.length ? `${items.length} ${items.length === 1 ? 'produto salvo' : 'produtos salvos'}` : 'Nenhum produto salvo';
    if (!items.length) {
      body.innerHTML = `<div class="empty">${icon('heart', 'ic--xl')}<h3>Nada salvo ainda</h3><p>Toque no coração dos produtos que quer consultar depois.</p></div>`;
      return;
    }
    body.innerHTML = items.map((p) => `<div class="line"><div class="line-media"><img src="${esc(p.image)}" alt="" /></div><div><p class="line-name">${esc(p.brand)} — ${esc(p.name)}</p><p class="line-meta">${esc(p.categoryName)}</p><div class="line-tools"><button type="button" class="btn btn-outline btn-sm" data-quickview="${esc(p.id)}">Ver detalhes</button><button type="button" class="line-remove" data-fav="${esc(p.id)}" aria-label="Remover dos favoritos">${icon('x')}</button></div></div></div>`).join('');
  }

  function syncFavButtons() {
    $$('[data-fav]').forEach((el) => {
      const active = favs.includes(el.dataset.fav);
      el.setAttribute('aria-pressed', String(active));
      if (el.classList.contains('pcard-fav')) {
        el.setAttribute('aria-label', (active ? 'Remover ' : 'Salvar ') + 'nos favoritos');
      }
    });
    const label = $('[data-fav-label]');
    if (label) label.textContent = favs.length ? `${favs.length} ${favs.length === 1 ? 'produto salvo' : 'produtos salvos'}` : 'Nenhum produto salvo';
  }

  function toggleFav(id) {
    const p = productById(id);
    if (!p) return;
    if (favs.includes(id)) { favs = favs.filter((x) => x !== id); toast(`<b>${esc(p.brand)} ${esc(p.name)}</b> removido dos favoritos.`); }
    else { favs.push(id); toast(`<b>${esc(p.brand)} ${esc(p.name)}</b> salvo nos favoritos.`, '#favorites'); }
    saveFavs(); updateBadges(); syncFavButtons(); renderFavs();
  }

  /* ---------- quick view ---------- */
  let quickState = { id: null, variation: '', qty: 1 };

  function openQuick(id) {
    const p = productById(id);
    if (!p) return;
    quickState = { id, variation: (p.variations || [])[0] || '', qty: 1 };
    const body = $('[data-quick-body]');
    body.innerHTML = `<div class="qv">
      <div class="qv-media">${icon('x', 'qv-close-ic')}<button type="button" class="close-x qv-close" data-close aria-label="Fechar detalhes">${icon('x')}</button><img src="${esc(p.image)}" alt="${esc(p.brand)} ${esc(p.name)}" /></div>
      <div class="qv-body">
        <div class="qv-top"><span class="badge badge-navy">${esc(p.brand)}</span><span class="pcard-cat mono">${esc(p.code)}</span></div>
        <h2 id="quick-title">${esc(p.brand)} — ${esc(p.name)}</h2>
        <p class="qv-desc">${esc(p.description)}</p>
        <dl class="qv-facts">
          <div><dt>Categoria</dt><dd>${esc(p.categoryName)}</dd></div>
          <div><dt>Aplicação</dt><dd>${esc(p.application)}</dd></div>
          <div><dt>Embalagem</dt><dd>${esc(p.packaging)}</dd></div>
        </dl>
        <div class="qv-specs">${(p.specs || []).map((s) => `<span class="tag">${esc(s)}</span>`).join('')}</div>
        ${p.variations.length ? `<div class="qv-vars"><span class="prow-label">Escolha a variação</span><div class="pcard-vars" data-quick-vars>${p.variations.map((v, i) => `<button type="button" class="pcard-var${i === 0 ? ' is-active' : ''}" data-quick-var="${esc(v)}" aria-pressed="${i === 0}">${esc(v)}</button>`).join('')}</div></div>` : ''}
        <div class="qv-buy">
          <div class="qty"><button type="button" data-quick-qty="-1" aria-label="Diminuir">${icon('minus')}</button><input type="number" value="1" min="1" max="99" data-quick-qty-input aria-label="Quantidade" /><button type="button" data-quick-qty="1" aria-label="Aumentar">${icon('plus')}</button></div>
          <button type="button" class="btn btn-primary btn-lg" data-quick-add>${icon('shopping-bag')} Adicionar ao orçamento</button>
        </div>
        <a class="btn btn-outline btn-block" href="${D.singleUrl(p, (p.variations || [])[0] || '', 1)}" target="_blank" rel="noopener" data-quick-wa>${icon('message-circle')} Consultar este produto no WhatsApp</a>
        <p class="muted" style="font-size:11px;margin-top:8px">Disponibilidade e valores confirmados pela equipe no atendimento.</p>
      </div>
    </div>`;
    bindQuick();
    $('#quick-dialog').showModal();
  }

  function updateQuickWa() {
    const p = productById(quickState.id);
    if (!p) return;
    const wa = $('[data-quick-wa]');
    if (wa) wa.href = D.singleUrl(p, quickState.variation, quickState.qty);
  }

  function bindQuick() {
    const dlg = $('#quick-dialog');
    $$('[data-quick-var]', dlg).forEach((b) => b.addEventListener('click', () => {
      quickState.variation = b.dataset.quickVar;
      $$('[data-quick-var]', dlg).forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      updateQuickWa();
    }));
    $$('[data-quick-qty]', dlg).forEach((b) => b.addEventListener('click', () => {
      const input = $('[data-quick-qty-input]', dlg);
      quickState.qty = Math.max(1, Math.min(99, Number(input.value || 1) + Number(b.dataset.quickQty)));
      input.value = quickState.qty; updateQuickWa();
    }));
    $('[data-quick-qty-input]', dlg).addEventListener('change', (e) => {
      quickState.qty = Math.max(1, Math.min(99, Number(e.target.value || 1)));
      e.target.value = quickState.qty; updateQuickWa();
    });
    $('[data-quick-add]', dlg).addEventListener('click', () => {
      addToCart(quickState.id, quickState.variation, quickState.qty);
      dlg.close();
      openCart();
    });
  }

  function openCart() { renderCart(); const d = $('#cart-dialog'); if (d && !d.open) d.showModal(); }
  function openFavs() { renderFavs(); const d = $('#fav-dialog'); if (d && !d.open) d.showModal(); }

  /* ---------- toast ---------- */
  function toast(html, action) {
    const host = $('.toasts');
    if (!host) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${icon('badge-check')}<span>${html}</span>${action ? `<a href="#" data-toast-action="${esc(action)}">${action === '#cart' ? 'Ver lista' : 'Ver favoritos'}</a>` : ''}`;
    host.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateY(6px)'; setTimeout(() => el.remove(), 220); }, 3400);
  }

  /* ---------- search ---------- */
  function setupSearch() {
    $$('[data-search]').forEach((input) => {
      const box = input.closest('.searchbox');
      if (!box) return;
      if (!$('.suggest', box)) {
        box.insertAdjacentHTML('beforeend', `<div class="suggest" hidden></div>`);
        box.insertAdjacentHTML('beforeend', `<button type="button" class="search-clear" aria-label="Limpar busca">${icon('x')}</button>`);
      }
      const suggest = $('.suggest', box);
      const clear = $('.search-clear', box);
      const renderSuggest = () => {
        const q = input.value.trim();
        box.classList.toggle('has-value', !!q);
        if (q.length < 2) { suggest.hidden = true; suggest.innerHTML = ''; return; }
        const hits = D.products.filter((p) => productAllText(p).includes(norm(q))).slice(0, 5);
        suggest.innerHTML = hits.length ? hits.map((p) => `<button type="button" data-suggest="${esc(p.id)}">
            <span class="suggest-thumb"><img src="${esc(p.image)}" alt="" /></span>
            <span class="suggest-meta"><b>${esc(p.brand)} — ${esc(p.name)}</b><span>${esc(p.categoryName)} · ${esc(p.specs.slice(0, 2).join(' · '))}</span></span>
          </button>`).join('') + `<div class="suggest-foot">Pressione Enter para ver todos os resultados</div>`
          : `<div class="suggest-empty">Nenhum produto encontrado. Tente marca, viscosidade ou aplicação.</div>`;
        suggest.hidden = false;
      };
      input.addEventListener('input', () => {
        state.q = input.value;
        renderProducts();
        renderSuggest();
      });
      input.addEventListener('focus', renderSuggest);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); suggest.hidden = true; input.blur(); scrollToCatalog(); }
        if (e.key === 'Escape') { suggest.hidden = true; }
      });
      clear.addEventListener('click', () => {
        input.value = ''; state.q = ''; box.classList.remove('has-value'); suggest.hidden = true;
        renderProducts(); input.focus();
      });
      document.addEventListener('click', (e) => { if (!box.contains(e.target)) suggest.hidden = true; });
    });
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-suggest]');
      if (!btn) return;
      const p = productById(btn.dataset.suggest);
      if (!p) return;
      state.q = `${p.brand} ${p.name}`;
      $$('[data-search]').forEach((i) => { i.value = state.q; i.closest('.searchbox')?.classList.add('has-value'); });
      $$('.suggest').forEach((s) => { s.hidden = true; });
      renderProducts(); scrollToCatalog();
    });
  }

  function scrollToCatalog() {
    const target = document.querySelector('[data-catalog]') || document.querySelector('[data-products][data-live]');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- misc bindings ---------- */
  function bindVideoPause() {
    $$('video[autoplay]').forEach((v) => {
      if (v.dataset.bound) return;
      v.dataset.bound = '1';
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.pause();
    });
  }

  function bindGlobal() {
    document.addEventListener('click', (e) => {
      const t = e.target;

      const close = t.closest('[data-close]');
      if (close) {
        const dlg = close.closest('dialog');
        if (dlg) dlg.close();
        const goto = close.dataset.goto;
        if (goto) setTimeout(() => document.querySelector(goto)?.scrollIntoView({ behavior: 'smooth' }), 120);
      }

      if (t.closest('[data-open-cart]')) { e.preventDefault(); openCart(); return; }
      if (t.closest('[data-open-favorites]')) { e.preventDefault(); openFavs(); return; }
      if (t.closest('[data-clear-cart]')) { cart = []; saveCart(); updateBadges(); renderCart(); return; }

      const add = t.closest('[data-add]');
      if (add) {
        const card = add.closest('[data-product]');
        const p = productById(add.dataset.add);
        let variation = card?.dataset.selectedVar || '';
        if (card) {
          const active = card.querySelector('.pcard-var.is-active');
          const sel = card.querySelector('[data-row-var]');
          if (active) variation = active.dataset.var;
          else if (sel) variation = sel.value;
        }
        const input = card?.querySelector('.qty input');
        addToCart(add.dataset.add, variation || (p.variations || [])[0] || '', Number(input?.value || 1));
        return;
      }

      const v = t.closest('[data-var]');
      if (v) {
        const card = v.closest('[data-product]');
        if (card) {
          $$('[data-var]', card).forEach((x) => { x.classList.toggle('is-active', x === v); x.setAttribute('aria-pressed', String(x === v)); });
          card.dataset.selectedVar = v.dataset.var;
        }
        return;
      }

      const fav = t.closest('[data-fav]');
      if (fav) { toggleFav(fav.dataset.fav); return; }

      const qv = t.closest('[data-quickview]');
      if (qv) { openQuick(qv.dataset.quickview); return; }

      const filter = t.closest('[data-filter]');
      if (filter) { setFilter(filter.dataset.filter, filter.dataset.value); return; }

      if (t.closest('[data-clear]')) { clearFilters(); return; }

      const qtyBtn = t.closest('[data-qty]');
      if (qtyBtn) {
        const input = qtyBtn.closest('.qty')?.querySelector('input');
        if (input) input.value = Math.max(1, Math.min(99, Number(input.value || 1) + Number(qtyBtn.dataset.qty)));
        return;
      }

      const step = t.closest('[data-cart-step]');
      if (step) {
        const it = cart.find((x) => x.productId === step.dataset.id && x.variation === step.dataset.var);
        if (it) setQty(step.dataset.id, step.dataset.var, it.qty + Number(step.dataset.cartStep));
        return;
      }
      const rm = t.closest('[data-cart-remove]');
      if (rm) { removeLine(rm.dataset.id, rm.dataset.var); return; }

      const toastAction = t.closest('[data-toast-action]');
      if (toastAction) {
        e.preventDefault();
        if (toastAction.dataset.toastAction === '#cart') openCart(); else openFavs();
        return;
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.matches('[data-sort]')) { state.sort = e.target.value; renderProducts(); }
      if (e.target.matches('[data-cart-qty]')) {
        setQty(e.target.dataset.id, e.target.dataset.var, Number(e.target.value || 1));
      }
      if (e.target.matches('[data-row-var]')) {
        const card = e.target.closest('[data-product]');
        if (card) card.dataset.selectedVar = e.target.value;
      }
    });

    $$('dialog.sheet').forEach((dlg) => {
      if (dlg.dataset.clickBound) return;
      dlg.dataset.clickBound = '1';
      dlg.addEventListener('click', (e) => {
        if (e.target !== dlg) return;
        const rect = dlg.getBoundingClientRect();
        const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
        if (!inside) dlg.close();
      });
    });
  }

  /* ---------- public api ---------- */
  window.CEDEP = {
    state, matches, filtered, renderProducts, setFilter, clearFilters, icon,
    openCart, openFavs, openQuick, toast, addToCart, scrollToCatalog,
    get cartUnits() { return cartUnits(); },
  };

  function boot() {
    hydrateIcons();
    ensureChrome();
    setupSearch();
    bindGlobal();
    renderProducts();
    renderCart();
    renderFavs();
    syncFavButtons();
    updateBadges();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('reduce-motion');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

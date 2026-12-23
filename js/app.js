/* ==========================================================================
   C-PRINT — Shared UI Engine
   Header/Footer interactivity, 3D tilt, scroll reveal, Quote Drawer,
   Quick View Modal, and Toast notifications
   ========================================================================== */

(function () {
  const ICONS = {
    arrowRight: '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>'
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Toast Notification */
  function ensureToastContainer() {
    let el = document.querySelector('.toast-container');
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast-container';
      document.body.appendChild(el);
    }
    return el;
  }

  function showToast(message, type = 'info') {
    const container = ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  /* Scroll Reveal Observer */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });
    items.forEach(el => io.observe(el));
  }

  /* Animated Counters */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.count) || 0;
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target).toLocaleString('en-US') + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(el => io.observe(el));
  }

  /* Subtle 3D Perspective Tilt */
  function initTilt(scope = document) {
    if (window.matchMedia('(hover: none)').matches) return;
    scope.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    const heroFrame = document.querySelector('[data-hero-tilt]');
    if (heroFrame && !heroFrame.dataset.tiltBound) {
      heroFrame.dataset.tiltBound = '1';
      const stage = heroFrame.closest('.hero') || document;
      stage.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        heroFrame.style.animation = 'none';
        heroFrame.style.transform = `rotateY(${x * 6 - 2}deg) rotateX(${-y * 5 + 2}deg)`;
      });
      stage.addEventListener('mouseleave', () => {
        heroFrame.style.animation = '';
        heroFrame.style.transform = '';
      });
    }
  }

  /* Header Scroll + Mobile Nav */
  function initHeader() {
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    const mobileNav = document.querySelector('.mobile-nav');
    const toggle = document.querySelector('.mobile-toggle');
    if (mobileNav && toggle) {
      toggle.addEventListener('click', () => mobileNav.classList.add('open'));
      mobileNav.querySelectorAll('[data-close-mobile]').forEach(el => {
        el.addEventListener('click', () => mobileNav.classList.remove('open'));
      });
    }
  }

  /* FAQ Accordions */
  function initFaq() {
    document.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const wasOpen = item.classList.contains('open');
        item.parentElement.querySelectorAll('.faq-item.open').forEach(o => o.classList.remove('open'));
        if (!wasOpen) item.classList.add('open');
      });
    });
  }

  /* Shared Product Card HTML */
  function renderProductCard(p, options = {}) {
    const meta = window.CPrintStore.CATEGORY_META[p.category] || { short: 'Product', label: 'Product' };
    const statusClass = p.status === 'In Stock' || p.status === 'Available for Rent'
      ? 'badge-success'
      : p.status === 'Low Stock'
        ? 'badge-warning'
        : 'badge-slate';
    const compareHtml = p.comparePrice && p.comparePrice > p.price
      ? `<span class="price-old">${window.CPrintStore.formatPrice(p.comparePrice)}</span>`
      : '';
    const adminControls = options.showAdminActions
      ? `<div class="product-admin-bar">
           <button class="btn btn-outline btn-sm" data-inline-edit="${escapeHtml(p.id)}">Edit Item</button>
           <button class="btn btn-danger btn-sm" data-inline-delete="${escapeHtml(p.id)}">Delete</button>
         </div>`
      : '';
    return `
      <article class="product-card tilt-card" data-product-id="${escapeHtml(p.id)}">
        <div class="product-media" data-quickview="${escapeHtml(p.id)}">
          <div class="product-badges">
            ${p.badge ? `<span class="badge badge-brand">${escapeHtml(p.badge)}</span>` : ''}
            <span class="badge ${statusClass}">${escapeHtml(p.status)}</span>
          </div>
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy">
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span class="brand-tag">${escapeHtml(p.brand)}</span>
            <span>${escapeHtml(meta.short)}</span>
          </div>
          <h3 class="product-title" data-quickview="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.description)}</p>
          <div class="product-price-row">
            <div class="price-block">
              ${compareHtml}
              <span class="price-current">${window.CPrintStore.formatPrice(p.price)}</span>
              ${p.unit ? `<span class="price-unit">${escapeHtml(p.unit)}</span>` : ''}
            </div>
          </div>
          <div class="product-actions">
            <button class="btn btn-primary btn-sm" data-add-quote="${escapeHtml(p.id)}">
              ${ICONS.plus} Add to Quote
            </button>
            <button class="btn btn-outline btn-sm" style="flex:0 0 auto" data-quickview="${escapeHtml(p.id)}" title="Quick View">
              ${ICONS.eye}
            </button>
          </div>
          ${adminControls}
        </div>
      </article>
    `;
  }

  /* Quick View Modal */
  function ensureQuickView() {
    let modal = document.getElementById('quickViewModal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'quickViewModal';
    modal.className = 'modal-overlay';
    modal.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-label="Product details">
        <button class="modal-close" data-close-qv aria-label="Close modal">${ICONS.close}</button>
        <div id="quickViewContent"></div>
      </div>
    `;
    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('[data-close-qv]')) modal.classList.remove('open');
    });
    return modal;
  }

  function openQuickView(id) {
    const product = window.CPrintStore.loadProducts().find(p => p.id === id);
    if (!product) return;
    const modal = ensureQuickView();
    const meta = window.CPrintStore.CATEGORY_META[product.category] || { label: 'Item' };
    const specsHtml = (product.specs && product.specs.length)
      ? `<ul class="spec-list">${product.specs.map(s => `<li><span class="text-brand">${ICONS.check}</span><span>${escapeHtml(s)}</span></li>`).join('')}</ul>`
      : '';
    modal.querySelector('#quickViewContent').innerHTML = `
      <div class="quickview-grid">
        <div class="quickview-media">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
        </div>
        <div class="quickview-body">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="badge badge-soft">${escapeHtml(meta.label)}</span>
            ${product.badge ? `<span class="badge badge-brand">${escapeHtml(product.badge)}</span>` : ''}
            <span class="badge badge-slate">${escapeHtml(product.status)}</span>
          </div>
          <div class="font-mono" style="font-size:0.78rem;color:var(--slate);text-transform:uppercase">${escapeHtml(product.brand)} • ID: ${escapeHtml(product.id)}</div>
          <h2 class="h3">${escapeHtml(product.name)}</h2>
          <p style="color:var(--ink-soft);font-size:0.94rem">${escapeHtml(product.description)}</p>
          ${specsHtml}
          <div style="margin-top:auto;padding-top:14px;border-top:1px solid var(--slate-border)">
            ${product.comparePrice && product.comparePrice > product.price ? `<div class="price-old" style="text-decoration:line-through;color:var(--slate);font-family:var(--font-mono);font-size:0.84rem">${window.CPrintStore.formatPrice(product.comparePrice)}</div>` : ''}
            <div style="font-family:var(--font-display);font-size:1.75rem;font-weight:700;color:var(--navy-900)">
              ${window.CPrintStore.formatPrice(product.price)}
              ${product.unit ? `<span style="font-size:0.9rem;color:var(--ink-soft);font-weight:500">${escapeHtml(product.unit)}</span>` : ''}
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button class="btn btn-primary" style="flex:1" data-add-quote="${escapeHtml(product.id)}">Add to Quote Cart</button>
            <a href="contact.html?subject=${encodeURIComponent('Inquiry: ' + product.name)}" class="btn btn-outline">Ask Expert</a>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('open');
  }

  /* Quote / Order Cart Drawer */
  function ensureDrawer() {
    let drawer = document.getElementById('quoteDrawer');
    if (drawer) return drawer;
    drawer = document.createElement('div');
    drawer.id = 'quoteDrawer';
    drawer.className = 'drawer';
    drawer.innerHTML = `
      <div class="drawer-backdrop" data-close-drawer></div>
      <aside class="drawer-panel" aria-label="Quote Cart">
        <div class="drawer-header">
          <div>
            <h3 class="h3" style="font-size:1.2rem">Quote Cart</h3>
            <small class="text-muted">Request pricing &amp; availability</small>
          </div>
          <button class="btn-icon" data-close-drawer aria-label="Close Quote Cart">${ICONS.close}</button>
        </div>
        <div class="drawer-body" id="drawerItems"></div>
        <div class="drawer-footer" id="drawerFooter"></div>
      </aside>
    `;
    document.body.appendChild(drawer);
    drawer.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-drawer]')) drawer.classList.remove('open');
      const inc = e.target.closest('[data-qty-inc]');
      const dec = e.target.closest('[data-qty-dec]');
      const rem = e.target.closest('[data-qty-rem]');
      if (inc) window.CPrintStore.updateCartQty(inc.dataset.qtyInc, 1);
      if (dec) window.CPrintStore.updateCartQty(dec.dataset.qtyDec, -1);
      if (rem) window.CPrintStore.removeFromCart(rem.dataset.qtyRem);
      if (e.target.closest('[data-clear-cart]')) {
        window.CPrintStore.clearCart();
        showToast('Quote cart cleared');
      }
      if (e.target.closest('[data-submit-quote]')) {
        const items = buildCartSummaryText();
        drawer.classList.remove('open');
        window.location.href = 'contact.html?quote=' + encodeURIComponent(items);
      }
    });
    return drawer;
  }

  function buildCartSummaryText() {
    const products = window.CPrintStore.loadProducts();
    const cart = window.CPrintStore.loadCart();
    return cart.map((c) => {
      const p = products.find(x => x.id === c.id);
      if (!p) return null;
      return `${c.qty}x ${p.name} (${window.CPrintStore.formatPrice(p.price)}${p.unit || ''})`;
    }).filter(Boolean).join('; ');
  }

  function renderCart() {
    const cart = window.CPrintStore.loadCart();
    const products = window.CPrintStore.loadProducts();
    const totalCount = cart.reduce((sum, c) => sum + c.qty, 0);
    document.querySelectorAll('.cart-count').forEach((el) => {
      el.textContent = totalCount;
      el.style.display = totalCount > 0 ? 'grid' : 'none';
    });

    const drawer = document.getElementById('quoteDrawer');
    if (!drawer) return;
    const body = drawer.querySelector('#drawerItems');
    const footer = drawer.querySelector('#drawerFooter');

    if (!cart.length) {
      body.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--ink-soft)">
          <div style="margin:0 auto 14px;width:54px;height:54px;border-radius:50%;background:var(--surface);display:grid;place-items:center;color:var(--brand)">${ICONS.cart}</div>
          <strong style="display:block;color:var(--ink);margin-bottom:6px">Your quote cart is empty</strong>
          <p style="font-size:0.88rem;margin-bottom:18px">Add printers, parts, rentals, or accessories to request a custom quote.</p>
          <a href="products.html" class="btn btn-primary btn-sm">Browse Products</a>
        </div>
      `;
      footer.innerHTML = '';
      return;
    }

    let subtotal = 0;
    body.innerHTML = cart.map((entry) => {
      const p = products.find(x => x.id === entry.id);
      if (!p) return '';
      subtotal += p.price * entry.qty;
      return `
        <div class="drawer-item">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}">
          <div class="drawer-item-info">
            <strong>${escapeHtml(p.name)}</strong>
            <span>${window.CPrintStore.formatPrice(p.price)}${escapeHtml(p.unit || '')}</span>
            <div class="qty-control">
              <button class="qty-btn" data-qty-dec="${escapeHtml(p.id)}" aria-label="Decrease">−</button>
              <span class="font-mono" style="font-size:0.82rem;min-width:18px;text-align:center">${entry.qty}</span>
              <button class="qty-btn" data-qty-inc="${escapeHtml(p.id)}" aria-label="Increase">+</button>
            </div>
          </div>
          <button class="btn-icon" style="width:34px;height:34px;color:var(--danger)" data-qty-rem="${escapeHtml(p.id)}" aria-label="Remove">${ICONS.trash}</button>
        </div>
      `;
    }).join('');

    footer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:baseline">
        <span style="font-size:0.9rem;color:var(--ink-soft)">Estimated Total</span>
        <strong style="font-family:var(--font-display);font-size:1.35rem;color:var(--navy-900)">${window.CPrintStore.formatPrice(subtotal)}</strong>
      </div>
      <small class="text-muted">Monthly rental lines are calculated per billing cycle. Final quote confirmed via Contact team.</small>
      <button class="btn btn-primary" data-submit-quote>Proceed to Quote Request ${ICONS.arrowRight}</button>
      <button class="btn btn-outline btn-sm" data-clear-cart>Clear Cart</button>
    `;
  }

  /* Global Click Delegation */
  function initDelegation() {
    document.addEventListener('click', (e) => {
      const openDrawerBtn = e.target.closest('[data-open-drawer]');
      if (openDrawerBtn) {
        const d = ensureDrawer();
        renderCart();
        d.classList.add('open');
        return;
      }

      const qv = e.target.closest('[data-quickview]');
      if (qv && !e.target.closest('[data-add-quote]')) {
        openQuickView(qv.dataset.quickview);
        return;
      }

      const add = e.target.closest('[data-add-quote]');
      if (add) {
        const product = window.CPrintStore.addToCart(add.dataset.addQuote, 1);
        if (product) {
          showToast(`Added "${product.name}" to Quote Cart`, 'success');
          renderCart();
        }
      }
    });

    window.addEventListener('cprint:cart-updated', renderCart);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.open, .drawer.open, .mobile-nav.open').forEach(el => el.classList.remove('open'));
      }
    });
  }

  function injectWhatsAppFab() {
    if (document.body.dataset.noFab === '1' || document.querySelector('.whatsapp-fab')) return;
    const fab = document.createElement('a');
    fab.className = 'whatsapp-fab no-print';
    fab.href = window.CPrintStore.COMPANY_INFO.whatsappUrl;
    fab.target = '_blank';
    fab.rel = 'noopener';
    fab.setAttribute('aria-label', 'Chat on WhatsApp 076 083 9977');
    fab.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span>WhatsApp: 076 083 9977</span>`;
    document.body.appendChild(fab);
  }

  function init() {
    ensureDrawer();
    initHeader();
    initReveal();
    initCounters();
    initTilt();
    initFaq();
    initDelegation();
    renderCart();
    injectWhatsAppFab();
    const yr = document.getElementById('currentYear');
    if (yr) yr.textContent = new Date().getFullYear();
  }

  window.CPrintUI = {
    ICONS,
    escapeHtml,
    showToast,
    renderProductCard,
    openQuickView,
    initTilt,
    initReveal,
    renderCart
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

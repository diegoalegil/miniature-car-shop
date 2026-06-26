(function () {
  function buildShell() {
    if (document.getElementById('cart-drawer')) return;

    var overlay = document.createElement('div');
    overlay.id  = 'cart-drawer-overlay';

    var drawer = document.createElement('aside');
    drawer.id  = 'cart-drawer';
    drawer.setAttribute('aria-label', 'Carrito de compra');
    drawer.innerHTML =
      '<div class="cd-header">' +
        '<div class="cd-title">Tu Garaje <span class="cd-count">0</span></div>' +
        '<button class="cd-close" aria-label="Cerrar">×</button>' +
      '</div>' +
      '<div class="cd-body">' +
        '<div class="cd-empty"><strong>Tu garaje está vacío</strong>Pero eso tiene solución.</div>' +
      '</div>' +
      '<div class="cd-loading"><div class="cd-spinner"></div></div>';

    document.body.appendChild(overlay);
    document.body.appendChild(drawer);

    overlay.addEventListener('click', close);
    drawer.querySelector('.cd-close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  function open() {
    document.getElementById('cart-drawer-overlay').classList.add('is-open');
    document.getElementById('cart-drawer').classList.add('is-open');
    document.body.style.overflow = 'hidden';
    refresh();
  }

  function close() {
    document.getElementById('cart-drawer-overlay').classList.remove('is-open');
    document.getElementById('cart-drawer').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c];
    });
  }

  var _cartUrl     = (typeof edCartData !== 'undefined') ? edCartData.cartUrl     : '/cart/';
  var _checkoutUrl = (typeof edCartData !== 'undefined') ? edCartData.checkoutUrl : '/checkout/';

  function refresh() {
    var drawer = document.getElementById('cart-drawer');
    drawer.classList.add('is-loading');

    fetch('/?wc-ajax=get_refreshed_fragments', { credentials: 'same-origin' })
      .then(function (r) { return r.json(); })
      .then(function () {
        return fetch(_cartUrl, { credentials: 'same-origin' }).then(function (r) { return r.text(); });
      })
      .then(function (html) {
        var doc     = new DOMParser().parseFromString(html, 'text/html');
        var rows    = doc.querySelectorAll('table.shop_table tr.cart_item');
        var totalEl = doc.querySelector('.order-total .woocommerce-Price-amount, .cart-subtotal .woocommerce-Price-amount');
        renderItems(rows, totalEl);
      })
      .catch(function () { renderItems([], null); })
      .finally(function () { drawer.classList.remove('is-loading'); });
  }

  function renderItems(rows, totalEl) {
    var body          = document.querySelector('#cart-drawer .cd-body');
    var countEl       = document.querySelector('#cart-drawer .cd-count');
    var existingFooter = document.querySelector('#cart-drawer .cd-footer');
    if (existingFooter) existingFooter.remove();

    if (!rows || !rows.length) {
      body.innerHTML = '<div class="cd-empty"><strong>Tu garaje está vacío</strong>Pero eso tiene solución.<br><br>Encuentra tu próxima joya.</div>';
      countEl.textContent = '0';
      return;
    }

    var html  = '';
    var total = 0;

    rows.forEach(function (row) {
      var img        = row.querySelector('.product-thumbnail img');
      var nameLink   = row.querySelector('.product-name a');
      var qty        = row.querySelector('.product-quantity input.qty') ? row.querySelector('.product-quantity input.qty').value : '1';
      var subtotalEl = row.querySelector('.product-subtotal .woocommerce-Price-amount');
      var removeLink = row.querySelector('.product-remove a');
      var src        = img ? (img.getAttribute('src') || img.getAttribute('data-src')) : '';
      var name       = nameLink ? nameLink.textContent.trim() : '';
      var subtotal   = subtotalEl ? subtotalEl.textContent.trim() : '';
      var removeUrl  = removeLink ? removeLink.getAttribute('href') : '';

      total += parseInt(qty, 10) || 1;
      html  +=
        '<div class="cd-item">' +
          '<div class="cd-thumb"><img src="' + escapeHtml(src) + '" alt=""></div>' +
          '<div class="cd-info">' +
            '<p class="cd-name">' + escapeHtml(name) + '</p>' +
            '<div class="cd-meta">Cantidad: ' + escapeHtml(qty) + ' · <span class="cd-price">' + escapeHtml(subtotal) + '</span></div>' +
          '</div>' +
          '<a class="cd-remove" href="' + escapeHtml(removeUrl) + '" aria-label="Quitar">×</a>' +
        '</div>';
    });

    body.innerHTML      = html;
    countEl.textContent = total;

    var footer        = document.createElement('div');
    footer.className  = 'cd-footer';
    var totalAmount   = totalEl ? totalEl.textContent.trim() : '';
    footer.innerHTML  =
      '<div class="cd-totals">' +
        '<span class="cd-totals-label">Total</span>' +
        '<span class="cd-totals-amount">' + escapeHtml(totalAmount) + '</span>' +
      '</div>' +
      '<div class="cd-actions">' +
        '<a href="' + _cartUrl + '" class="cd-btn cd-btn--secondary">Ver carrito</a>' +
        '<a href="' + _checkoutUrl + '" class="cd-btn cd-btn--primary">Pagar →</a>' +
      '</div>';
    document.querySelector('#cart-drawer').appendChild(footer);
  }

  function init() {
    buildShell();

    document.addEventListener('click', function (e) {
      var t   = e.target;
      if (!t || !t.closest) return;
      var btn = t.closest('.ajax_add_to_cart, a.add_to_cart_button');
      if (btn) setTimeout(open, 500);
    });

    if (window.jQuery) {
      jQuery(document.body).on('added_to_cart', open);
    }

    document.querySelectorAll('.ast-header-cart, .ast-header-cart a').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        open();
      });
    });

    document.addEventListener('click', function (e) {
      var rm = e.target.closest && e.target.closest('#cart-drawer .cd-remove');
      if (!rm) return;
      e.preventDefault();
      var url = rm.getAttribute('href');
      if (!url) return;
      document.getElementById('cart-drawer').classList.add('is-loading');
      fetch(url, { credentials: 'same-origin' }).finally(function () {
        if (window.jQuery) jQuery(document.body).trigger('wc_fragment_refresh');
        refresh();
      });
    });

    window.cartDrawer = { open: open, close: close, refresh: refresh };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

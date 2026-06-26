(function () {
  function buildEye() {
    var btn = document.createElement('button');
    btn.type      = 'button';
    btn.className = 'qv-eye';
    btn.setAttribute('aria-label', 'Vista rápida');
    btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
    return btn;
  }

  function injectEyes() {
    document.querySelectorAll('.woocommerce ul.products li.product').forEach(function (li) {
      if (li.querySelector('.qv-eye')) return;
      var link = li.querySelector('a.woocommerce-loop-product__link, a[href*="/product/"]');
      if (!link) return;
      var btn = buildEye();
      btn.dataset.url = link.href;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openQv(link.href);
      });
      li.appendChild(btn);
    });
  }

  function buildModal() {
    if (document.getElementById('qv-modal')) return;
    var ov = document.createElement('div');
    ov.id  = 'qv-overlay';
    var m  = document.createElement('div');
    m.id   = 'qv-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML =
      '<button class="qv-close" aria-label="Cerrar">×</button>' +
      '<div class="qv-loading"><div class="qv-spinner"></div></div>' +
      '<div class="qv-body">' +
        '<div class="qv-image"><img alt=""></div>' +
        '<div class="qv-info">' +
          '<div class="qv-cat"></div>' +
          '<h2 class="qv-title"></h2>' +
          '<div class="qv-price"></div>' +
          '<div class="qv-desc"></div>' +
          '<div class="qv-actions">' +
            '<a class="qv-add" href="#">Añadir al carrito</a>' +
            '<a class="qv-link">Ver detalles →</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(ov);
    document.body.appendChild(m);
    ov.addEventListener('click', closeQv);
    m.querySelector('.qv-close').addEventListener('click', closeQv);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeQv(); });
  }

  function openQv(url) {
    buildModal();
    var ov = document.getElementById('qv-overlay');
    var m  = document.getElementById('qv-modal');
    ov.classList.add('is-open');
    m.classList.add('is-open', 'is-loading');
    document.body.style.overflow = 'hidden';

    fetch(url, { credentials: 'same-origin' })
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var doc      = new DOMParser().parseFromString(html, 'text/html');
        var titleEl  = doc.querySelector('.product_title, h1.entry-title');
        var priceEl  = doc.querySelector('.product .summary .price, p.price');
        var descEl   = doc.querySelector('.woocommerce-product-details__short-description');
        var imgEl    = doc.querySelector('.woocommerce-product-gallery img, .wp-post-image');
        var catLinks = doc.querySelectorAll('.posted_in a, .single-product-category a');
        var idMatch  = html.match(/post-(\d+)/);
        var productId = idMatch ? idMatch[1] : '';

        m.querySelector('.qv-title').textContent = titleEl ? titleEl.textContent.trim() : 'Producto';
        // El precio conserva innerHTML por el formato (símbolo de moneda, decimales) que genera WooCommerce
        m.querySelector('.qv-price').innerHTML   = priceEl ? priceEl.innerHTML : '';
        m.querySelector('.qv-desc').textContent  = descEl  ? descEl.textContent.trim() : '';
        var cats = Array.from(catLinks).map(function (a) { return a.textContent.trim(); }).slice(0, 3).join(' · ');
        m.querySelector('.qv-cat').textContent   = cats;
        var imgSrc = imgEl ? (imgEl.getAttribute('src') || imgEl.getAttribute('data-large_image') || '') : '';
        m.querySelector('.qv-image img').src     = imgSrc;
        var addLink = m.querySelector('.qv-add');
        if (productId) { addLink.href = '?add-to-cart=' + productId; }
        m.querySelector('.qv-link').href = url;
      })
      .catch(function () {})
      .finally(function () { m.classList.remove('is-loading'); });
  }

  function closeQv() {
    var ov = document.getElementById('qv-overlay');
    var m  = document.getElementById('qv-modal');
    if (ov) ov.classList.remove('is-open');
    if (m)  m.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function init() {
    injectEyes();
    new MutationObserver(function (muts) {
      if (muts.some(function (mu) { return mu.addedNodes.length > 0; })) injectEyes();
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

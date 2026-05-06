(function () {
  if (!('IntersectionObserver' in window)) return;

  var SELECTORS = [
    '.elementor-widget-heading',
    '.elementor-widget-text-editor',
    '.elementor-widget-button',
    '.elementor-widget-image',
    '.elementor-widget-icon-box',
    '.elementor-widget-icon',
    '.e-con-inner > .e-con',
    '#sec1 > .e-con-inner, #sec2 > .e-con-inner, #sec3 > .e-con-inner',
    '#features-ofertas .e-con',
    '#coleccion-features .e-con',
    '.cta-joya__title',
    '.cta-joya__subtitle',
    '.cta-joya__btn',
    '.cta-joya__feature',
    '.woocommerce-Reviews #comments li',
    '.woocommerce-tabs'
  ].join(',');

  var EXCLUDE = [
    '.main-header-bar', '.ast-mobile-header-wrap', '.site-header', '.site-footer',
    '.marquee-brands', '.marquee-brands *', '.ast-header-cart',
    '.ast-mobile-menu-buttons', '.menu-toggle',
    '#hero', '#hero *', '#shop-hero-tienda', '#shop-hero-tienda *',
    '.yith-wcan-filters', '.yith-wcan-filters *'
  ].join(',');

  function init() {
    var nodes = document.querySelectorAll(SELECTORS);

    Array.prototype.forEach.call(nodes, function (el) {
      if (el.closest(EXCLUDE)) return;
      if (el.hasAttribute('data-reveal')) return;
      el.setAttribute('data-reveal', '');
    });

    // Stagger siblings
    var groups = {};
    document.querySelectorAll('[data-reveal]').forEach(function (el) {
      var p   = el.parentElement;
      if (!p) return;
      var key = p.dataset._revealGroup;
      if (!key) {
        key = 'g_' + Math.random().toString(36).slice(2, 9);
        p.dataset._revealGroup = key;
        groups[key] = [];
      }
      groups[key].push(el);
    });

    Object.keys(groups).forEach(function (k) {
      var arr = groups[k];
      if (arr.length < 2) return;
      arr.forEach(function (el, i) { el.style.transitionDelay = (i * 90) + 'ms'; });
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

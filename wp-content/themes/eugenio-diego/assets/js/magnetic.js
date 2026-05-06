(function () {
  if (window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SELECTORS = [
    '.elementor-button',
    '.woocommerce a.button',
    '.woocommerce button.button',
    '.cta-joya .cta-joya__btn',
    '#btn-hero',
    '#review_form #submit',
    '.wc-proceed-to-checkout .checkout-button'
  ].join(',');

  var STRENGTH = 0.30;
  var SCALE    = 1.05;
  var LERP     = 0.18;

  function ensureContent(btn) {
    var elemWrap = btn.querySelector(':scope > .elementor-button-content-wrapper');
    if (elemWrap) { elemWrap.classList.add('is-magnetic-content'); return elemWrap; }
    var existing = btn.querySelector(':scope > .is-magnetic-content');
    if (existing) return existing;
    var span = document.createElement('span');
    span.className = 'is-magnetic-content';
    while (btn.firstChild) span.appendChild(btn.firstChild);
    btn.appendChild(span);
    return span;
  }

  function attach(btn) {
    if (btn.dataset.magnetic === '1') return;
    btn.dataset.magnetic = '1';

    var content = ensureContent(btn);
    var rect = null, tx = 0, ty = 0, cx = 0, cy = 0, raf = null, hovering = false;

    function loop() {
      cx += (tx - cx) * LERP;
      cy += (ty - cy) * LERP;
      var s = (hovering && (Math.abs(cx) + Math.abs(cy) > 0.4)) ? SCALE : 1;
      content.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0) scale(' + s + ')';
      if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
        raf = requestAnimationFrame(loop);
      } else {
        cx = tx; cy = ty; raf = null;
      }
    }

    btn.addEventListener('mouseenter', function () {
      rect = btn.getBoundingClientRect();
      hovering = true;
      btn.classList.add('is-magnetic-active');
    });

    btn.addEventListener('mousemove', function (e) {
      if (!rect) rect = btn.getBoundingClientRect();
      tx = (e.clientX - rect.left - rect.width  / 2) * STRENGTH;
      ty = (e.clientY - rect.top  - rect.height / 2) * STRENGTH;
      if (!raf) raf = requestAnimationFrame(loop);
    });

    btn.addEventListener('mouseleave', function () {
      hovering = false;
      tx = 0; ty = 0;
      rect = null;
      btn.classList.remove('is-magnetic-active');
      if (!raf) raf = requestAnimationFrame(loop);
    });
  }

  function scan() {
    document.querySelectorAll(SELECTORS).forEach(attach);
  }

  function init() {
    scan();
    var deb;
    new MutationObserver(function (muts) {
      var hasNew = muts.some(function (m) { return m.addedNodes.length > 0; });
      if (!hasNew) return;
      clearTimeout(deb);
      deb = setTimeout(scan, 250);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

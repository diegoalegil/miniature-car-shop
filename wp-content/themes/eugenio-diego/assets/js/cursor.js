(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var arrow = document.querySelector('.cursor-arrow');
  var ibeam = document.querySelector('.cursor-ibeam');
  if (!arrow || !ibeam) return;

  var mx = -200, my = -200;
  var raf = null;

  function tick() {
    arrow.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
    ibeam.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
    raf = null;
  }

  document.addEventListener('mousemove', function (e) {
    mx = e.clientX;
    my = e.clientY;
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });

  document.addEventListener('mouseleave',  function () { document.body.classList.add('cursor-hidden'); });
  document.addEventListener('mouseenter',  function () { document.body.classList.remove('cursor-hidden'); });
  document.addEventListener('mousedown',   function () { document.body.classList.add('cursor-clicking'); });
  document.addEventListener('mouseup',     function () { document.body.classList.remove('cursor-clicking'); });

  var LINK_SEL = [
    'a', 'button', '.elementor-button',
    'input[type="submit"]', 'input[type="button"]',
    '[role="button"]', 'li.product',
    '.add_to_cart_button', '.ast-on-card-button',
    'label[for]', 'select'
  ].join(',');

  var TEXT_SEL = [
    'input[type="text"]', 'input[type="email"]',
    'input[type="password"]', 'input[type="search"]',
    'input[type="tel"]', 'input[type="number"]',
    'input[type="url"]', 'textarea', '[contenteditable="true"]'
  ].join(',');

  document.addEventListener('mouseover', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(LINK_SEL)) document.body.classList.add('cursor-on-link');
    if (t.closest(TEXT_SEL)) document.body.classList.add('cursor-on-text');
  });

  document.addEventListener('mouseout', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest(LINK_SEL)) document.body.classList.remove('cursor-on-link');
    if (t.closest(TEXT_SEL)) document.body.classList.remove('cursor-on-text');
  });

  raf = requestAnimationFrame(tick);
})();

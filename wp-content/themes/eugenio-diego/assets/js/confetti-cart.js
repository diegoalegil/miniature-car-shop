(function () {
  function fireConfetti() {
    if (typeof confetti !== 'function') return;
    var defaults = {
      particleCount: 80,
      spread:        70,
      ticks:         200,
      gravity:       1,
      decay:         0.94,
      startVelocity: 30,
      colors:        ['#b30000', '#ff1a1a', '#ffffff', '#ff6666', '#cc0000']
    };
    confetti(Object.assign({}, defaults, { origin: { x: 0.2, y: 0.8 } }));
    confetti(Object.assign({}, defaults, { origin: { x: 0.8, y: 0.8 } }));
    confetti(Object.assign({}, defaults, { particleCount: 50, origin: { x: 0.5, y: 0.7 }, spread: 100 }));
  }

  function init() {
    document.addEventListener('click', function (e) {
      var t   = e.target;
      if (!t || !t.closest) return;
      var btn = t.closest('.ajax_add_to_cart, .single_add_to_cart_button, a.add_to_cart_button, .product a.button');
      if (btn) setTimeout(fireConfetti, 50);
    });

    document.body.addEventListener('added_to_cart', fireConfetti);
    if (window.jQuery) {
      jQuery(document.body).on('added_to_cart', fireConfetti);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

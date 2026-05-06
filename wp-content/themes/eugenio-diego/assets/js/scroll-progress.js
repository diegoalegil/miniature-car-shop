(function () {
  var wrap = document.getElementById('scroll-progress');
  var bar  = document.getElementById('scroll-progress__bar');
  var head = document.getElementById('scroll-progress__head');

  var max = 0;
  var ticking = false;

  function recalcMax() {
    var doc = document.documentElement;
    max = doc.scrollHeight - doc.clientHeight;
  }

  function update() {
    var st = window.pageYOffset;
    var p  = max > 0 ? Math.min(1, Math.max(0, st / max)) : 0;

    bar.style.transform = 'scaleX(' + p + ')';
    head.style.left     = (p * 100) + '%';

    if (p < 0.005 || max < 80) {
      wrap.classList.remove('is-visible');
    } else {
      wrap.classList.add('is-visible');
    }

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { recalcMax(); onScroll(); }, { passive: true });
  window.addEventListener('load', function () { recalcMax(); onScroll(); });

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () { recalcMax(); onScroll(); }).observe(document.body);
  }

  recalcMax();
  update();
})();

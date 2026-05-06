// MODE options: 'always' | 'once-session' | 'cooldown:10' | 'fresh-only'
(function () {
  var MODE   = 'always';
  var loader = document.getElementById('page-loader');
  if (!loader) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    loader.style.display = 'none';
    return;
  }

  function shouldShow() {
    try {
      if (MODE === 'always') return true;
      if (MODE === 'once-session') {
        if (sessionStorage.getItem('pl_seen') === '1') return false;
        sessionStorage.setItem('pl_seen', '1');
        return true;
      }
      if (MODE.indexOf('cooldown:') === 0) {
        var minutes = parseInt(MODE.split(':')[1], 10) || 10;
        var last    = parseInt(localStorage.getItem('pl_last') || '0', 10);
        var now     = Date.now();
        if (now - last < minutes * 60 * 1000) return false;
        localStorage.setItem('pl_last', String(now));
        return true;
      }
      if (MODE === 'fresh-only') {
        var nav      = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
        var isReload = nav.type === 'reload';
        var external = !document.referrer || new URL(document.referrer).hostname !== location.hostname;
        return isReload || external;
      }
    } catch (e) {}
    return true;
  }

  if (!shouldShow()) { loader.style.display = 'none'; return; }

  var num       = document.getElementById('pl-num');
  var current   = 0, target = 0, loaded = false;
  var startedAt = Date.now();
  var MIN_TIME  = 2200;
  var raf;

  function lerp() {
    current += (target - current) * 0.08;
    if (Math.abs(target - current) < 0.5) current = target;
    if (num) num.textContent = String(Math.floor(current)).padStart(2, '0');
    if (current < target || (loaded && current < 100)) {
      raf = requestAnimationFrame(lerp);
    }
  }

  var fakeProgress = setInterval(function () {
    if (target < 90) {
      target += Math.max(0.5, (90 - target) * 0.025);
      if (!raf) raf = requestAnimationFrame(lerp);
    }
  }, 80);

  function finish() {
    clearInterval(fakeProgress);
    target = 100;
    if (!raf) raf = requestAnimationFrame(lerp);
    var wait = Math.max(0, MIN_TIME - (Date.now() - startedAt));
    setTimeout(function () {
      loader.classList.add('hide');
      setTimeout(function () { loader.classList.add('gone'); }, 1200);
    }, wait + 350);
  }

  if (document.readyState === 'complete') {
    loaded = true; finish();
  } else {
    window.addEventListener('load', function () { loaded = true; finish(); });
  }

  setTimeout(function () { if (!loaded) { loaded = true; finish(); } }, 5500);
})();

(function () {
  var SECRET    = 'ferrari';
  var buffer    = '';
  var triggered = false;

  function buildModal() {
    if (document.getElementById('ee-modal')) return;
    var m = document.createElement('div');
    m.id  = 'ee-modal';
    m.setAttribute('role', 'dialog');
    m.setAttribute('aria-modal', 'true');
    m.innerHTML =
      '<button class="ee-close" aria-label="Cerrar">×</button>' +
      '<div class="ee-prancing">🐎</div>' +
      '<div class="ee-tag">Has descubierto el modo</div>' +
      '<h2 class="ee-title">TURBO ACTIVADO</h2>' +
      '<p class="ee-desc">Solo los verdaderos coleccionistas conocen este secreto. Aquí tienes tu recompensa.</p>' +
      '<div class="ee-coupon">' +
        '<div class="ee-coupon-label">Cupón secreto</div>' +
        '<div class="ee-coupon-code">FERRARI20</div>' +
      '</div>' +
      '<a class="ee-cta" href="/?s=ferrari&post_type=product">Ver Ferraris →</a>';
    document.body.appendChild(m);
    m.querySelector('.ee-close').addEventListener('click', close);
  }

  function trigger() {
    if (triggered) return;
    triggered = true;

    var flash = document.createElement('div');
    flash.id  = 'ee-flash';
    document.body.appendChild(flash);
    setTimeout(function () { flash.remove(); }, 800);

    document.body.classList.add('turbo-mode');
    buildModal();
    setTimeout(function () {
      document.getElementById('ee-modal').classList.add('is-open');
    }, 350);

    setTimeout(function () {
      if (typeof confetti === 'function') {
        confetti({ particleCount: 120, spread: 90, origin: { x: 0.5, y: 0.6 }, colors: ['#b30000', '#ff1a1a', '#ffffff', '#cc0000'] });
      }
    }, 400);
  }

  function close() {
    var m = document.getElementById('ee-modal');
    if (m) m.classList.remove('is-open');
  }

  function onKey(e) {
    if (triggered) return;
    if (e.target && /input|textarea/i.test(e.target.tagName)) return;
    if (e.key && e.key.length === 1) {
      buffer += e.key.toLowerCase();
      if (buffer.length > SECRET.length) buffer = buffer.slice(-SECRET.length);
      if (buffer === SECRET) trigger();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      document.addEventListener('keydown', onKey);
    });
  } else {
    document.addEventListener('keydown', onKey);
  }
})();

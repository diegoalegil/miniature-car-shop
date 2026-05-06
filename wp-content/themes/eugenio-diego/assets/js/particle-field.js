(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function init() {
    var hero = document.getElementById('hero');
    if (!hero || hero.querySelector('.particle-field')) return;

    var canvas    = document.createElement('canvas');
    canvas.className = 'particle-field';
    canvas.setAttribute('aria-hidden', 'true');
    hero.appendChild(canvas);

    var ctx       = canvas.getContext('2d');
    var W = 0, H = 0;
    var dpr       = Math.min(window.devicePixelRatio || 1, 2);
    var particles = [];
    var COUNT     = 110;

    function resize() {
      var r = hero.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.min(window.innerHeight, 900);
      canvas.width  = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width  = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn() {
      particles = [];
      for (var i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: Math.random() * 2.2 + 0.6,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -(Math.random() * 0.6 + 0.15),
          life: Math.random(),
          maxLife: Math.random() * 0.8 + 0.6,
          light: 50 + Math.random() * 30
        });
      }
    }

    var raf;

    function tick() {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x   += p.vx;
        p.y   += p.vy;
        p.life += 0.004;

        if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > W + 10) {
          p.x       = Math.random() * W;
          p.y       = H + 10;
          p.life    = 0;
          p.maxLife = Math.random() * 0.8 + 0.6;
          p.r       = Math.random() * 1.6 + 0.3;
          p.vx      = (Math.random() - 0.5) * 0.18;
          p.vy      = -(Math.random() * 0.35 + 0.06);
        }

        var alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.95;
        var grad  = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        grad.addColorStop(0, 'hsla(0, 100%, ' + p.light + '%, ' + alpha + ')');
        grad.addColorStop(1, 'hsla(0, 100%, 50%, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'hsla(0, 100%, ' + p.light + '%, ' + (alpha * 0.9) + ')';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }

    var ro = new ResizeObserver(function () { resize(); spawn(); });
    ro.observe(hero);
    resize();
    spawn();
    raf = requestAnimationFrame(tick);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { cancelAnimationFrame(raf); } else { raf = requestAnimationFrame(tick); }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SECTIONS = [
    { sel: '#hero', rgb: '255,40,40',  count: 70, glow: 'rgba(255,30,30,0.9)' },
    { sel: '#sec1', rgb: '70,150,255', count: 50, glow: 'rgba(70,150,255,0.85)' },
    { sel: '#sec2', rgb: '60,200,120', count: 50, glow: 'rgba(60,200,120,0.65)' },
    { sel: '#sec3', rgb: '255,210,90', count: 50, glow: 'rgba(255,210,90,0.85)' }
  ];

  function build() {
    SECTIONS.forEach(function (cfg) {
      var sec = document.querySelector(cfg.sel);
      if (!sec) return;
      var existing = sec.querySelector('.particle-field');
      if (existing) existing.remove();
      var canvas = document.createElement('canvas');
      canvas.className = 'particle-field';
      canvas.setAttribute('aria-hidden', 'true');
      sec.appendChild(canvas);
      run(canvas, cfg);
    });
  }

  function run(canvas, cfg) {
    var ctx = canvas.getContext('2d');
    var w = 0, h = 0, parts = [];
    var DPR = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      var r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width  = Math.max(1, Math.floor(w * DPR));
      canvas.height = Math.max(1, Math.floor(h * DPR));
      canvas.style.width  = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }

    function spawn(seedY) {
      return {
        x: Math.random() * w,
        y: seedY === undefined ? Math.random() * h : seedY,
        r: 0.8 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -0.15 - Math.random() * 0.55,
        life: 0,
        ttl: 220 + Math.random() * 420
      };
    }

    resize();
    for (var i = 0; i < cfg.count; i++) parts.push(spawn());

    var last = performance.now();
    function tick(now) {
      var dt = Math.min(48, now - last); last = now;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.life += dt / 16;
        if (p.life > p.ttl || p.y < -15 || p.x < -25 || p.x > w + 25) {
          parts[i] = spawn(h + 5 + Math.random() * 20);
          continue;
        }
        var fade = p.life < 30
          ? p.life / 30
          : (p.life > p.ttl - 50 ? Math.max(0, (p.ttl - p.life) / 50) : 1);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle   = 'rgba(' + cfg.rgb + ',' + (0.55 * fade) + ')';
        ctx.shadowBlur  = 14;
        ctx.shadowColor = cfg.glow;
        ctx.fill();
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    var t;
    window.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(resize, 180);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    setTimeout(build, 50);
  }
})();

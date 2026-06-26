(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var NAMES  = ['Juan','Lucia','Carlos','Sofia','Diego','Ana','Pablo','Laura','Martín','Carmen','Andrés','Elena','Sergio','Inés','Javier','María','Raúl','Beatriz','Mateo','Clara'];
  var CITIES = ['Madrid','Barcelona','Valencia','Sevilla','Bilbao','Málaga','Zaragoza','Murcia','Alicante','Granada','Córdoba','Vigo'];
  var TIMES  = ['hace 2 min','hace 5 min','hace 8 min','hace 12 min','hace 17 min','hace 23 min','hace 34 min','hace 1 h'];

  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c];
    });
  }

  function getProducts() {
    return fetch('/wp-json/wc/store/v1/products?per_page=24', { credentials: 'same-origin' })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (data) {
        if (!Array.isArray(data)) return [];
        return data.map(function (p) {
          var img = (p.images && p.images[0]) ? (p.images[0].thumbnail || p.images[0].src) : '';
          return { title: p.name, thumb: img };
        }).filter(function (p) { return p.title && p.thumb; });
      })
      .catch(function () { return []; });
  }

  function ensureWrap() {
    var t = document.getElementById('social-toast');
    if (t) return t;
    t = document.createElement('div');
    t.id = 'social-toast';
    t.setAttribute('role', 'status');
    t.setAttribute('aria-live', 'polite');
    t.innerHTML =
      '<button class="st-close" aria-label="Cerrar">×</button>' +
      '<div class="st-thumb"></div>' +
      '<div class="st-body"><div class="st-line"></div><div class="st-time"></div></div>';
    document.body.appendChild(t);
    t.querySelector('.st-close').addEventListener('click', function () {
      t.classList.remove('is-visible');
    });
    return t;
  }

  function showOne(items) {
    if (!items || !items.length) return;
    var prod = pick(items);
    var t    = ensureWrap();
    var thumb = t.querySelector('.st-thumb');
    if (prod.thumb) thumb.style.backgroundImage = 'url("' + encodeURI(prod.thumb) + '")';
    t.querySelector('.st-line').innerHTML =
      '<strong>' + pick(NAMES) + '</strong> de ' + pick(CITIES) + ' compró ' + escapeHtml(prod.title);
    t.querySelector('.st-time').textContent = pick(TIMES);
    requestAnimationFrame(function () { t.classList.add('is-visible'); });
    setTimeout(function () { t.classList.remove('is-visible'); }, 5500);
  }

  function loop(items) {
    setTimeout(function () { showOne(items); loop(items); }, 18000 + Math.random() * 22000);
  }

  function init() {
    getProducts().then(function (items) {
      if (!items.length) {
        items = [
          { title: 'Ferrari F40 Miniatura', thumb: '' },
          { title: 'Lamborghini Aventador SVJ', thumb: '' },
          { title: 'Porsche 911 GT3 RS', thumb: '' }
        ];
      }
      setTimeout(function () { showOne(items); loop(items); }, 7000);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

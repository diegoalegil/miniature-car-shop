/**
 * Home — Features bar (4 columnas) + CTA "Encuentra tu próxima joya"
 *
 * Inyectado al final de la home (.elementor-722) sólo cuando body.home.
 * Requiere los estilos definidos en main.css (#home-cta-joya y #home-features-bar).
 */
(function () {
  function inject() {
    if (!document.body.classList.contains('home')) return;
    if (document.getElementById('home-cta-joya')) return;

    var container = document.querySelector('.elementor-722')
                 || document.querySelector('.elementor-location-single .elementor')
                 || document.querySelector('main');
    if (!container) return;

    var feats = [
      {
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z"/><path d="m9 12 2 2 4-4"/></svg>',
        t1:  'Productos 100% originales',
        t2:  'Garantizamos autenticidad en cada modelo'
      },
      {
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h11v9H3z"/><path d="M14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
        t1:  'Envío seguro',
        t2:  'Embalaje protegido para toda España'
      },
      {
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15 8 22 9 17 14 18 21 12 17 6 21 7 14 2 9 9 8 12 2"/></svg>',
        t1:  'Ediciones limitadas',
        t2:  'Modelos exclusivos y oficiales'
      },
      {
        svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11a9 9 0 0 1 18 0v6a3 3 0 0 1-3 3h-2v-7h5"/><path d="M3 17v-6h5v7H6a3 3 0 0 1-3-3"/></svg>',
        t1:  'Atención personalizada',
        t2:  'Te ayudamos a elegir tu modelo'
      }
    ];

    var bar = document.createElement('div');
    bar.id = 'home-features-bar';
    bar.innerHTML = feats.map(function (f) {
      return '<div class="feat">'
           +   '<div class="ico">' + f.svg + '</div>'
           +   '<div class="txt">'
           +     '<span class="t1">' + f.t1 + '</span>'
           +     '<span class="t2">' + f.t2 + '</span>'
           +   '</div>'
           + '</div>';
    }).join('');

    var cta = document.createElement('section');
    cta.id = 'home-cta-joya';
    cta.innerHTML =
        '<h2>Encuentra <span>tu próxima joya</span></h2>'
      + '<p>Descubre nuestra colección completa y encuentra el modelo que hará única tu vitrina.</p>'
      + '<a class="cta-btn" href="/tienda/">Ir a la tienda</a>';

    container.appendChild(bar);
    container.appendChild(cta);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inject);
  } else {
    inject();
  }
})();

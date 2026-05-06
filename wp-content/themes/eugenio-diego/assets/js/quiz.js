(function () {
  var QUESTIONS = [
    {
      pre: 'Pregunta 1 de 3',
      q: '¿Qué buscas en la carretera?',
      options: [
        { icon: '🔥', text: 'Adrenalina pura',     score: 'italian'      },
        { icon: '🎯', text: 'Precisión absoluta',  score: 'german'       },
        { icon: '👑', text: 'Lujo y exclusividad', score: 'british'      },
        { icon: '🛞', text: 'Fuerza sin límites',  score: 'todoterreno'  }
      ]
    },
    {
      pre: 'Pregunta 2 de 3',
      q: '¿Tu paisaje favorito?',
      options: [
        { icon: '🏎️', text: 'Circuito de Mónaco',     score: 'italian'      },
        { icon: '🌲', text: 'Autobahn alemana',         score: 'german'       },
        { icon: '🏛️', text: 'Avenida Champs-Élysées',  score: 'british'      },
        { icon: '⛰️', text: 'Montañas y barro',         score: 'todoterreno'  }
      ]
    },
    {
      pre: 'Pregunta 3 de 3',
      q: '¿Qué te define mejor?',
      options: [
        { icon: '❤️', text: 'Pasión sin freno',   score: 'italian'      },
        { icon: '🧠', text: 'Mente analítica',    score: 'german'       },
        { icon: '🥂', text: 'Detalle obsesivo',   score: 'british'      },
        { icon: '💪', text: 'Aventura constante', score: 'todoterreno'  }
      ]
    }
  ];

  var RESULTS = {
    italian:      { name: 'Eres un FERRARI',   desc: 'Pura sangre italiana. Vives por la velocidad, el rugido del motor y el rojo pasión.',          coupon: 'PASION15',    cta: 'Ver Ferraris',    url: '/?s=ferrari&post_type=product'  },
    german:       { name: 'Eres un PORSCHE',   desc: 'Ingeniería alemana en estado puro. Disfrutas de la precisión y la velocidad medida.',            coupon: 'PRECISION15', cta: 'Ver Porsches',    url: '/?s=porsche&post_type=product'  },
    british:      { name: 'Eres un ROLLS-ROYCE', desc: 'No corres, no compites. Llegas. Lo tuyo es el lujo silencioso y el cuero a medida.',           coupon: 'LUJO15',      cta: 'Ver exclusivos',  url: '/?s=rolls&post_type=product'    },
    todoterreno:  { name: 'Eres un G-WAGON',   desc: 'Carretera, montaña, desierto. Donde otros se rinden, tú empiezas. Fuerza bruta con clase.',      coupon: 'FUERZA15',    cta: 'Ver todoterrenos', url: '/?s=mercedes&post_type=product' }
  };

  var state = { step: 0, scores: {} };
  function el(id) { return document.getElementById(id); }

  function open() {
    state = { step: 0, scores: {} };
    el('quiz-overlay').classList.add('is-open');
    el('quiz-modal').classList.add('is-open');
    document.body.style.overflow = 'hidden';
    render();
  }

  function close() {
    el('quiz-overlay').classList.remove('is-open');
    el('quiz-modal').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function updateProgress() {
    document.querySelectorAll('#quiz-modal .qz-step').forEach(function (s, i) {
      s.classList.remove('is-active', 'is-done');
      if (i < state.step)      s.classList.add('is-done');
      else if (i === state.step) s.classList.add('is-active');
    });
  }

  function render() {
    updateProgress();
    var content = document.querySelector('#quiz-modal .qz-content');
    if (state.step < QUESTIONS.length) {
      var q    = QUESTIONS[state.step];
      var html = '<div class="qz-pre">' + q.pre + '</div><h2 class="qz-question">' + q.q + '</h2><div class="qz-options">';
      q.options.forEach(function (o) {
        html += '<button type="button" class="qz-option" data-score="' + o.score + '">' +
          '<span class="qz-icon">' + o.icon + '</span><span>' + o.text + '</span></button>';
      });
      html += '</div>';
      content.innerHTML = html;
      content.querySelectorAll('.qz-option').forEach(function (b) {
        b.addEventListener('click', function () {
          state.scores[b.dataset.score] = (state.scores[b.dataset.score] || 0) + 1;
          state.step++;
          render();
        });
      });
    } else {
      var top = Object.keys(state.scores).reduce(function (acc, k) {
        return state.scores[k] > (state.scores[acc] || 0) ? k : acc;
      }, 'italian');
      var r    = RESULTS[top];
      content.innerHTML =
        '<div class="qz-result-title">Tu match</div>' +
        '<h2 class="qz-result-name">' + r.name + '</h2>' +
        '<p class="qz-result-desc">' + r.desc + '</p>' +
        '<div class="qz-coupon">' +
          '<div class="qz-coupon-label">Tu cupón exclusivo</div>' +
          '<div class="qz-coupon-code">' + r.coupon + '</div>' +
          '<small>15% de descuento — válido en tu primer pedido</small>' +
        '</div>' +
        '<a class="qz-cta" href="' + r.url + '">' + r.cta + ' →</a>';
      document.querySelectorAll('#quiz-modal .qz-step').forEach(function (s) {
        s.classList.add('is-done'); s.classList.remove('is-active');
      });
    }
  }

  function init() {
    if (!el('quiz-trigger') || !el('quiz-overlay') || !el('quiz-modal')) return;
    el('quiz-trigger').addEventListener('click', open);
    el('quiz-overlay').addEventListener('click', close);
    document.querySelector('#quiz-modal .qz-close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

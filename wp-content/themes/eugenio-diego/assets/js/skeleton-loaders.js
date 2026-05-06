(function () {
  function buildSkeletonHTML(count) {
    var html = '';
    for (var i = 0; i < count; i++) {
      html +=
        '<li class="product skeleton-product">' +
          '<div class="skel-img"></div>' +
          '<div class="skel-circle"></div>' +
          '<div class="skel-line skel-line--cat"></div>' +
          '<div class="skel-line skel-line--title"></div>' +
          '<div class="skel-line skel-line--price"></div>' +
        '</li>';
    }
    return html;
  }

  function showSkeletons() {
    document.querySelectorAll('.woocommerce ul.products').forEach(function (ul) {
      var existing = ul.children.length || 8;
      var count    = Math.min(Math.max(existing, 4), 12);
      ul.innerHTML = buildSkeletonHTML(count);
    });
  }

  function bind() {
    if (!window.jQuery) return;
    var $ = window.jQuery;
    $(document).on('yith_wcan_ajax_filter_start yith_wcan_changed_filters', showSkeletons);
    $(document).on('click', '.woocommerce nav.woocommerce-pagination a', function () {
      setTimeout(showSkeletons, 0);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bind);
  } else {
    bind();
  }
})();

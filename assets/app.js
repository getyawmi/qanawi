(function () {
  var S = window.SITE || {};
  var waHref = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(S.waMessage || '');

  // أزرار الواتساب
  ['waTop', 'waMain'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) { el.href = waHref; el.target = '_blank'; el.rel = 'noopener'; }
  });

  var ph = document.getElementById('phoneTxt');
  if (ph && S.phoneDisplay) ph.textContent = S.phoneDisplay;

  // زرار الفيسبوك: بيظهر بس لما اللينك يتحط في content.js
  var fb = (S.facebook || '').trim();
  ['fbTop', 'fbMain'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    if (fb) { el.href = fb; el.target = '_blank'; el.rel = 'noopener'; el.hidden = false; }
    else { el.hidden = true; el.removeAttribute('href'); }
  });

  // الخدمات
  var sl = document.getElementById('servicesList');
  if (sl && S.services) {
    sl.innerHTML = S.services.map(function (s) {
      return '<li class="card">' +
        '<span class="glyph g-' + (s.c || 'clay') + '" aria-hidden="true"></span>' +
        '<h3>' + s.t + '</h3>' +
        '<p>' + s.d + '</p>' +
        '</li>';
    }).join('');
  }

  // معرض الأعمال
  var wg = document.getElementById('worksGrid');
  if (wg && S.works) {
    wg.innerHTML = S.works.map(function (w, i) {
      return '<figure class="work">' +
        '<img src="' + w.img + '" alt="' + w.t + '" loading="lazy" decoding="async" width="1200" height="1500">' +
        '<figcaption><span class="num">' + (i + 1) + '</span>' + w.t + '</figcaption>' +
        '</figure>';
    }).join('');
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());
})();

/* Многостраничная версия: общая шапка и подвал для всех страниц */
(function () {
  var A = ARCADIA;
  var page = document.body.dataset.page;
  var links = [['Каталог', 'catalog.html', 'catalog'], ['Послуги', 'services.html', 'services'], ['Контакти', 'contacts.html', 'contacts']];
  var navHTML = links.map(function (l) { return '<a href="' + l[1] + '"' + (l[2] === page ? ' aria-current="page"' : '') + '>' + l[0] + '</a>'; }).join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<header class="hdr"><div class="wrap hdr__in">' +
    '<a class="logo" href="index.html" aria-label="ArcadiaStore — головна">' + A.logo + '<b>Arcadia<i>store</i></b></a>' +
    '<nav class="nav" aria-label="Розділи">' + navHTML + '</nav>' +
    '<div class="hdr__side"><span class="hdr__where">Gagarinn Plaza<br>3 поверх</span><a class="hdr__phone" href="' + A.store.phoneHref + '">' + A.store.phone + '</a>' +
    '<a class="btn btn--sm" href="contacts.html#request">Заявка</a><button class="burger" type="button" aria-label="Меню" aria-expanded="false"><span></span><span></span></button></div></div></header>' +
    '<nav class="mnav" aria-label="Мобільне меню"><a class="mnav__link" href="index.html">Головна</a>' +
    links.map(function (l) { return '<a class="mnav__link" href="' + l[1] + '">' + l[0] + '</a>'; }).join('') +
    '<a class="mnav__link" href="contacts.html#request">Заявка</a>' +
    '<div class="mnav__foot"><a href="' + A.store.phoneHref + '">' + A.store.phone + '</a>' + A.store.address + '<br>' + A.store.hours + '</div></nav>');

  document.body.insertAdjacentHTML('beforeend', A.footerHTML([['Головна', 'index.html']].concat(links.map(function (l) { return [l[0], l[1]]; }))));

  /* Плавный переход картинки товара между страницами (View Transitions, Chrome/Edge/Safari 18+) */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a.pcard'); if (!a) return;
    var art = a.querySelector('.pcard__art');
    if (art) art.style.viewTransitionName = 'product-art';
  });
  window.addEventListener('pageshow', function () {
    document.querySelectorAll('.pcard__art').forEach(function (n) { n.style.viewTransitionName = 'none'; });
  });

  document.addEventListener('DOMContentLoaded', function () { A.boot(); });
})();

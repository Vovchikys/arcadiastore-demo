/* Общие компоненты: шапка, появление при прокрутке, каталог, карточка товара, услуги, схема этажа */
(function () {
  var A = window.ARCADIA;
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.2,.7,.2,1)';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  A.esc = esc; A.el = el;

  A.logo = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 36V20a15 15 0 0 1 30 0v16" fill="none" stroke="#191714" stroke-width="4.5"/><path d="M14 36V22a6 6 0 0 1 12 0v14z" fill="#E2492D"/></svg>';
  A.icon = {
    search: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="7" cy="7" r="5.2"/><path d="M11 11l3.5 3.5"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 8h11M9 4l4 4-4 4"/></svg>',
    expand: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2h4v4M6 12H2V8M12 2L8 6M2 12l4-4"/></svg>'
  };

  /* ——— Шапка и мобильное меню ——— */
  A.initHeader = function () {
    var hdr = document.querySelector('.hdr');
    if (!hdr) return;
    var onScroll = function () { hdr.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    var burger = hdr.querySelector('.burger');
    if (burger) {
      burger.addEventListener('click', function () {
        var open = doc.classList.toggle('menu-open');
        burger.setAttribute('aria-expanded', open);
      });
      document.querySelectorAll('.mnav a').forEach(function (a) {
        a.addEventListener('click', function () { doc.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); });
      });
    }
  };

  /* ——— Разбивка заголовка на строки для анимации (строки разделены <br>) ——— */
  A.split = function (root) {
    (root || document).querySelectorAll('.split:not([data-split])').forEach(function (h) {
      h.dataset.split = 1;
      h.innerHTML = h.innerHTML.split(/<br\s*\/?>/i).map(function (line, i) {
        return '<span class="ln" style="--i:' + i + '"><span>' + line.trim() + '</span></span>';
      }).join('');
    });
  };

  /* ——— Появление при прокрутке ——— */
  var io;
  A.reveal = function (root) {
    var items = (root || document).querySelectorAll('[data-reveal]:not(.is-in), .split:not(.is-in), .plan:not(.is-in), [data-count]:not(.is-in)');
    if (!('IntersectionObserver' in window) || reduced) { items.forEach(function (n) { n.classList.add('is-in'); }); return; }
    io = io || new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        if (e.target.dataset.count) count(e.target);
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (n) { io.observe(n); });
  };
  function count(node) {
    var to = +node.dataset.count, t0 = performance.now();
    (function step(t) {
      var k = Math.min(1, (t - t0) / 1200), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
      node.textContent = v.toLocaleString('uk-UA'); if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ——— Параллакс иллюстраций за курсором ——— */
  A.parallax = function (scope) {
    if (reduced || !window.matchMedia('(hover: hover)').matches || !scope) return;
    var layers = scope.querySelectorAll('[data-depth]'), raf;
    scope.addEventListener('pointermove', function (e) {
      var r = scope.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        layers.forEach(function (l) { var d = +l.dataset.depth; l.style.translate = (x * d) + 'px ' + (y * d) + 'px'; });
      });
    });
    scope.addEventListener('pointerleave', function () { layers.forEach(function (l) { l.style.translate = '0 0'; }); });
  };

  A.tickerHTML = function () {
    var b = ['Apple', 'Rolex', 'Samsung', 'Cartier', 'Sony', 'Omega', 'iPhone', 'Ulysse Nardin', 'MacBook', 'de Grisogono', 'Apple Watch', 'Backes & Strauss'];
    var row = b.map(function (x) { return '<span>' + x + '</span>'; }).join('');
    return '<div class="ticker" aria-label="Бренди в магазині"><div class="ticker__row" aria-hidden="true">' + row + row + '</div></div>';
  };

  /* ——— Карточка товара ——— */
  A.cardHTML = function (p, mode) {
    var c = p.colors[0][1];
    var tagCls = p.old ? 'tag tag--sale' : (p.badge === 'Під замовлення' || p.badge === 'Мало' ? 'tag tag--soft' : 'tag');
    var inner =
      (p.badge ? '<span class="' + tagCls + '">' + esc(p.badge) + '</span>' : '') +
      '<span class="pcard__more" aria-hidden="true">' + A.icon.expand + '</span>' +
      '<span class="pcard__art" style="view-transition-name:none">' + A.art(p.art, c) + '</span>' +
      '<span class="pcard__body"><span class="pcard__brand">' + esc(p.brand) + '</span><span class="pcard__name">' + esc(p.name) + '</span>' +
      '<span class="pcard__foot"><span class="price' + (p.price == null ? ' price--ask' : '') + '">' + (p.old ? '<s>' + A.money(p.old) + '</s>' : '') + A.priceText(p) + '</span>' +
      '<span class="dots" aria-label="' + p.colors.length + ' кол.">' + p.colors.slice(0, 4).map(function (x) { return '<i style="background:' + x[1] + '"></i>'; }).join('') + '</span></span></span>';
    if (mode === 'link') return '<a class="pcard" data-id="' + p.id + '" href="product.html?id=' + p.id + '">' + inner + '</a>';
    return '<button type="button" class="pcard" data-id="' + p.id + '" data-product="' + p.id + '" aria-haspopup="dialog">' + inner + '</button>';
  };

  /* ——— Каталог с фильтрами ——— */
  A.catalog = function (root, opt) {
    opt = opt || {};
    var state = { cat: opt.cat || 'all', q: '', sort: 'pop', shown: opt.limit || 999 };
    var cats = [{ id: 'all', name: 'Усе' }].concat(A.categories);
    root.innerHTML =
      '<div class="filters"><div class="chips" role="group" aria-label="Категорії">' +
      cats.map(function (c) {
        var n = c.id === 'all' ? A.products.length : A.products.filter(function (p) { return p.cat === c.id; }).length;
        return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="' + (c.id === state.cat) + '">' + c.name + '<sup>' + n + '</sup></button>';
      }).join('') + '</div>' +
      '<div class="tools"><label class="search"><span class="sr">Пошук у каталозі</span>' + A.icon.search + '<input type="search" placeholder="Модель або бренд" autocomplete="off"></label>' +
      '<label><span class="sr">Сортування</span><select class="select"><option value="pop">Спершу популярні</option><option value="asc">Спершу дешевші</option><option value="desc">Спершу дорожчі</option></select></label></div></div>' +
      '<div class="grid" aria-live="polite"></div>' +
      '<div class="cat-more" style="display:flex;justify-content:center;align-items:center;gap:18px;margin-top:28px;flex-wrap:wrap"><span class="muted cat-count"></span><button type="button" class="btn btn--line btn--sm cat-more__btn">Показати ще</button></div>';

    var grid = root.querySelector('.grid'), nodes = {}, countEl = root.querySelector('.cat-count'), moreBtn = root.querySelector('.cat-more__btn');

    function list() {
      var q = state.q.toLowerCase();
      var l = A.products.filter(function (p) {
        return (state.cat === 'all' || p.cat === state.cat) && (!q || (p.brand + ' ' + p.name).toLowerCase().indexOf(q) > -1);
      });
      if (state.sort === 'pop' && state.cat === 'all' && !q) {
        // «популярные» на витрине — вперемешку по категориям, чтобы не шли подряд одни телефоны
        var groups = A.categories.map(function (c) { return l.filter(function (p) { return p.cat === c.id; }); }), mix = [];
        for (var i = 0; mix.length < l.length; i++) groups.forEach(function (g) { if (g[i]) mix.push(g[i]); });
        l = mix;
      }
      var pv = function (p) { return p.price == null ? Infinity : p.price; };
      if (state.sort === 'asc') l = l.slice().sort(function (a, b) { return pv(a) - pv(b); });
      if (state.sort === 'desc') l = l.slice().sort(function (a, b) { return (b.price == null ? -1 : b.price) - (a.price == null ? -1 : a.price); });
      return l;
    }
    function render(animate) {
      var all = list(), l = all.slice(0, state.shown);
      var first = new Map();
      if (animate && !reduced) grid.querySelectorAll('.pcard').forEach(function (n) { first.set(n.dataset.id, n.getBoundingClientRect()); });
      var frag = document.createDocumentFragment();
      l.forEach(function (p) { frag.appendChild(nodes[p.id] || (nodes[p.id] = el(A.cardHTML(p, opt.mode)))); });
      if (!l.length) frag.appendChild(el('<div class="empty"><b>Нічого не знайшли</b><span class="muted">Напишіть нам, що шукаєте, — привеземо під замовлення за 2–5 днів.</span></div>'));
      grid.replaceChildren(frag);
      countEl.textContent = 'Показано ' + l.length + ' з ' + all.length;
      moreBtn.hidden = l.length >= all.length;
      if (!animate || reduced) return;
      l.forEach(function (p, i) {
        var n = nodes[p.id], f = first.get(p.id), r = n.getBoundingClientRect();
        if (f) {
          var dx = f.left - r.left, dy = f.top - r.top;
          if (dx || dy) n.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 550, easing: EASE });
        } else {
          n.animate([{ opacity: 0, transform: 'translateY(24px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: Math.min(i, 10) * 35, easing: EASE, fill: 'backwards' });
        }
      });
    }

    root.querySelector('.chips').addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      state.cat = b.dataset.cat; state.shown = opt.limit || 999;
      root.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', c === b); });
      if (opt.onCat) opt.onCat(state.cat);
      render(true);
    });
    var t; root.querySelector('input[type=search]').addEventListener('input', function (e) {
      clearTimeout(t); t = setTimeout(function () { state.q = e.target.value.trim(); render(true); }, 140);
    });
    root.querySelector('select').addEventListener('change', function (e) { state.sort = e.target.value; render(true); });
    moreBtn.addEventListener('click', function () { state.shown += opt.limit || 8; render(true); });
    if (opt.mode !== 'link') grid.addEventListener('click', function (e) { var c = e.target.closest('[data-product]'); if (c) A.openProduct(c.dataset.product, c); });
    render(false);
    return { setCat: function (c) { var b = root.querySelector('.chip[data-cat="' + c + '"]'); if (b) b.click(); } };
  };

  /* ——— Форма заявки ——— */
  A.formHTML = function (o) {
    o = o || {};
    var topics = ['Купити техніку', 'Послуга або ремонт', 'Trade‑in', 'Швейцарський годинник', 'Інше'];
    return '<form class="lead" novalidate data-source="' + esc(o.source || '') + '">' +
      '<div class="form-body"><div class="fields">' +
      '<div class="field"><label for="' + o.id + '-n">Ім’я</label><input id="' + o.id + '-n" name="name" autocomplete="given-name" required><div class="err">Як до вас звертатися?</div></div>' +
      '<div class="field"><label for="' + o.id + '-p">Телефон</label><input id="' + o.id + '-p" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+380 (__) ___-__-__" required><div class="err">Перевірте номер: потрібно 9 цифр після +380</div></div>' +
      (o.product ? '<input type="hidden" name="product" value="' + esc(o.product) + '"><input type="hidden" name="topic" value="Відкласти товар">'
        : '<div class="field full"><label for="' + o.id + '-t">Що цікавить</label><select id="' + o.id + '-t" name="topic">' + topics.map(function (x) { return '<option' + (x === o.topic ? ' selected' : '') + '>' + x + '</option>'; }).join('') + '</select></div>') +
      '<div class="field full"><label for="' + o.id + '-c">' + (o.product ? 'Колір, пам’ять, питання' : 'Коментар') + ' <span class="muted">— необов’язково</span></label><textarea id="' + o.id + '-c" name="comment" rows="1">' + esc(o.comment || '') + '</textarea></div>' +
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '</div><div class="form-foot"><button class="btn btn--accent" type="submit">' + (o.button || 'Надіслати заявку') + '</button><small>' + (o.hint || 'Передзвонимо в робочий час. Номер потрібен лише для зв’язку щодо заявки.') + '</small></div>' +
      '<p class="form-error" hidden>Не вдалося надіслати. Зателефонуйте нам або спробуйте ще раз.</p></div>' +
      '<div class="form-done" role="status"><b>Дякуємо, <span data-name></span>!</b><p>Заявка вже в менеджера. Передзвонимо, щойно звільнимося з покупцем.</p><p class="form-demo" hidden>Демо-режим: Telegram-бот ще не підключений, заявку збережено в браузері.</p><button type="button" class="link" data-again style="background:none;border:0;padding:0">Надіслати ще одну</button></div>' +
      '</form>';
  };

  /* ——— Панель товара (одностраничник и быстрый просмотр) ——— */
  var drawer, lastFocus;
  function ensureDrawer() {
    if (drawer) return drawer;
    document.body.insertAdjacentHTML('beforeend', '<div class="drawer-bg" data-close></div><aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="dw-title"><div class="drawer__top"><span class="kicker" id="dw-cat"></span><button class="drawer__close" type="button" data-close aria-label="Закрити">×</button></div><div class="drawer__scroll" id="dw-content"></div></aside>');
    drawer = document.querySelector('.drawer');
    document.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', A.closeProduct); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && doc.classList.contains('drawer-open')) A.closeProduct(); });
    return drawer;
  }
  A.productDetailHTML = function (p, idp) {
    return '<div class="swatches" role="group" aria-label="Колір">' + p.colors.map(function (c, i) {
      return '<button type="button" class="sw" style="background:' + c[1] + '" data-color="' + c[1] + '" data-name="' + esc(c[0]) + '" aria-pressed="' + (i === 0) + '" aria-label="' + esc(c[0]) + '"></button>';
    }).join('') + '</div><div class="sw-name">' + esc(p.colors[0][0]) + '</div>' +
      '<div class="buyrow"><span class="price' + (p.price == null ? ' price--ask' : '') + '">' + (p.old ? '<s>' + A.money(p.old) + '</s>' : '') + A.priceText(p) + '</span><a class="btn btn--accent" href="#' + idp + '-form">' + (p.price == null ? 'Дізнатися ціну' : 'Відкласти в магазині') + '</a></div>' +
      (p.note ? '<p class="note">' + esc(p.note) + '</p>' : '') +
      '<table class="specs"><tbody>' + Object.keys(p.specs).map(function (k) { return '<tr><th>' + esc(k) + '</th><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<p class="muted" style="font-size:14px">' + (p.cat === 'lux' ? 'Ціну, наявність і фото з усіх ракурсів надішлемо у Viber, WhatsApp або Telegram.' : 'Ціна орієнтовна, актуальну назве менеджер. Старий пристрій можна здати в trade‑in.') + '</p>';
  };
  A.bindSwatches = function (scope, p, artBox) {
    scope.querySelectorAll('.sw').forEach(function (b) {
      b.addEventListener('click', function () {
        scope.querySelectorAll('.sw').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        scope.querySelector('.sw-name').textContent = b.dataset.name;
        artBox.innerHTML = A.art(p.art, b.dataset.color);
        if (!reduced) artBox.firstChild.animate([{ opacity: 0, transform: 'rotate(-10deg) scale(.88)' }, { opacity: 1, transform: 'none' }], { duration: 500, easing: EASE });
        var c = scope.querySelector('textarea[name=comment]'); if (c && (!c.value || c.dataset.auto)) { c.value = 'Колір: ' + b.dataset.name; c.dataset.auto = 1; }
      });
    });
  };
  A.openProduct = function (id, from) {
    var p = A.byId(id); if (!p) return;
    ensureDrawer(); lastFocus = from || document.activeElement;
    document.getElementById('dw-cat').textContent = A.catName(p.cat) + ' · ' + p.brand;
    var box = document.getElementById('dw-content');
    box.innerHTML = '<div class="drawer__art">' + A.art(p.art, p.colors[0][1]) + '</div><div class="drawer__body"><h3 id="dw-title">' + esc(p.name) + '</h3>' +
      A.productDetailHTML(p, 'dw') +
      '<div id="dw-form" style="padding-top:12px"><h3 style="font-size:20px;margin:18px 0 6px">Відкласти ' + esc(p.brand) + '</h3><p class="muted" style="font-size:15px">Перевіримо наявність потрібного кольору й притримаємо товар до вечора наступного дня.</p>' +
      A.formHTML({ id: 'dw', product: p.brand + ' ' + p.name + ' — ' + A.priceText(p), source: 'Швидкий перегляд', button: 'Відкласти', comment: 'Колір: ' + p.colors[0][0] }) + '</div></div>';
    box.scrollTop = 0;
    var ta = box.querySelector('textarea[name=comment]'); if (ta) ta.dataset.auto = 1;
    A.bindSwatches(box, p, box.querySelector('.drawer__art'));
    box.querySelector('a[href="#dw-form"]').addEventListener('click', function (e) { e.preventDefault(); box.querySelector('#dw-form').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); setTimeout(function () { box.querySelector('[name=name]').focus({ preventScroll: true }); }, 450); });
    A.bindForms(box);
    doc.classList.add('drawer-open');
    setTimeout(function () { drawer.querySelector('.drawer__close').focus(); }, 60);
  };
  A.closeProduct = function () { doc.classList.remove('drawer-open'); if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); };

  /* ——— Услуги ——— */
  A.services = function (root, opt) {
    opt = opt || {};
    var l = A.serviceList.slice(0, opt.limit || 99);
    root.innerHTML = '<div class="svc">' + l.map(function (s, i) {
      return '<div class="svc__row' + (i === 0 && opt.openFirst ? ' is-open' : '') + '" data-reveal style="--d:' + (i * 0.04) + 's"><button type="button" class="svc__head" aria-expanded="' + (i === 0 && !!opt.openFirst) + '"><span class="svc__name">' + esc(s.name) + '</span><span class="svc__time">' + esc(s.time) + '</span><span class="svc__price">' + esc(s.price) + '</span><span class="svc__plus" aria-hidden="true"></span></button>' +
        '<div class="svc__body"><div><p>' + esc(s.desc) + (opt.cta ? ' <a class="link" href="' + opt.cta + '" data-topic="' + esc(s.name) + '">Записатися</a>' : '') + '</p></div></div></div>';
    }).join('') + '</div>';
    root.addEventListener('click', function (e) {
      var h = e.target.closest('.svc__head'); if (!h) return;
      var row = h.parentElement, open = row.classList.toggle('is-open'); h.setAttribute('aria-expanded', open);
    });
    root.addEventListener('click', function (e) {
      var a = e.target.closest('[data-topic]'); if (!a || !opt.onBook) return;
      opt.onBook(a.dataset.topic);
    });
  };

  /* ——— Схема 3 этажа (условная) ——— */
  A.planHTML = function () {
    var shops = [[30, 30, 110, 90], [150, 30, 90, 90], [250, 30, 120, 90], [440, 30, 130, 90], [30, 230, 130, 100], [170, 230, 100, 100], [410, 230, 160, 100]];
    return '<div class="plan"><svg viewBox="0 0 600 360" role="img" aria-label="Умовна схема третього поверху: від ескалатора галереєю до ArcadiaStore">' +
      '<rect x="10" y="10" width="580" height="340" rx="18" fill="#EFEBE3" stroke="#191714" stroke-width="2"/>' +
      shops.map(function (s) { return '<rect x="' + s[0] + '" y="' + s[1] + '" width="' + s[2] + '" height="' + s[3] + '" rx="4" fill="#E2DDD1" stroke="#C9C1B1"/>'; }).join('') +
      '<rect x="280" y="230" width="120" height="100" rx="4" fill="#E2492D" stroke="#191714" stroke-width="2"/>' +
      '<text x="340" y="276" text-anchor="middle" font-family="Unbounded, sans-serif" font-weight="600" font-size="13" fill="#fff">Arcadia</text><text x="340" y="294" text-anchor="middle" font-family="Onest, sans-serif" font-size="11" fill="#fff">Store</text>' +
      '<g transform="translate(380 46)"><rect width="50" height="58" rx="4" fill="#fff" stroke="#191714" stroke-width="1.5"/>' +
      [0, 1, 2, 3, 4, 5].map(function (i) { return '<line x1="6" x2="44" y1="' + (9 + i * 8) + '" y2="' + (9 + i * 8) + '" stroke="#191714" stroke-width="1"/>'; }).join('') + '</g>' +
      '<text x="405" y="130" text-anchor="middle" font-family="Onest, sans-serif" font-size="11" fill="#4B453C">ескалатор</text>' +
      '<text x="300" y="182" text-anchor="middle" font-family="Onest, sans-serif" font-size="11" fill="#6B645A" letter-spacing="2">ГАЛЕРЕЯ</text>' +
      '<path class="route-draw" d="M405 140 V170 H340 V222" fill="none" stroke="#191714" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="pin"><circle cx="340" cy="222" r="9" fill="#191714"/><circle cx="340" cy="222" r="3.5" fill="#fff"/></g>' +
      '</svg><span class="plan__cap">Схема умовна — уточнимо телефоном</span></div>';
  };

  A.footerHTML = function (links) {
    var s = A.store;
    return '<footer class="foot"><div class="wrap"><p class="foot__big" aria-hidden="true"><span data-reveal>Arcadia</span><span data-reveal style="--d:.12s;color:#E2492D">.</span></p>' +
      '<div class="foot__cols"><div><h4>Адреса</h4><p>' + s.address + '</p><p><a class="link" href="' + s.mapLink + '" target="_blank" rel="noopener">Відкрити в Google Maps</a></p></div>' +
      '<div><h4>Години</h4><p>' + s.hours + '</p><p>Без перерви</p></div>' +
      '<div><h4>Зв’язок</h4><p><a href="' + s.phoneHref + '">' + s.phone + '</a></p><p><a href="' + s.viber + '">Viber</a> · <a href="' + s.whatsapp + '" target="_blank" rel="noopener">WhatsApp</a> · <a href="' + s.telegramChat + '" target="_blank" rel="noopener">Telegram</a></p><p><a href="' + s.telegram + '" target="_blank" rel="noopener">Канал @arcadiastore</a> · <a href="' + s.instagram + '" target="_blank" rel="noopener">Instagram</a></p></div>' +
      '<div><h4>Розділи</h4>' + links.map(function (l) { return '<p><a href="' + l[1] + '">' + l[0] + '</a></p>'; }).join('') + '</div></div>' +
      '<div class="foot__legal"><span>© ' + new Date().getFullYear() + ' ArcadiaStore, Одеса · 25 років на ринку</span><span>Демоверсія сайту. Ціни й наявність уточнюйте в менеджера.</span></div></div></footer>';
  };

  A.boot = function () {
    A.initHeader(); A.split(); A.reveal(); A.bindForms();
    document.addEventListener('click', function (e) { var c = e.target.closest('[data-product]'); if (c && !c.closest('.grid')) A.openProduct(c.dataset.product, c); });
  };
})();

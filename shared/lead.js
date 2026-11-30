/* Формы заявок: маска телефона, проверка, отправка в Telegram. */
(function () {
  var cfg = window.ARCADIA_CONFIG || {};

  function formatText(d) {
    var lines = ['Нова заявка з сайту (' + (d.source || 'сайт') + ')', '',
      'Ім’я: ' + d.name, 'Телефон: ' + d.phone];
    if (d.topic) lines.push('Тема: ' + d.topic);
    if (d.product) lines.push('Товар: ' + d.product);
    if (d.comment) lines.push('Коментар: ' + d.comment);
    lines.push('', 'Сторінка: ' + location.pathname);
    return lines.join('\n');
  }

  function postJSON(url, data) {
    return fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.error || 'fail'); return j.mode === 'console' ? 'demo' : 'server'; });
  }

  function direct(data) {
    var body = new URLSearchParams({ chat_id: cfg.telegramChatId, text: formatText(data) });
    return fetch('https://api.telegram.org/bot' + cfg.telegramToken + '/sendMessage', { method: 'POST', body: body })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok) throw new Error(j.description); return 'direct'; });
  }

  function send(data) {
    var viaServer = cfg.endpoint && location.protocol.indexOf('http') === 0 ? postJSON(cfg.endpoint, data) : Promise.reject(new Error('no endpoint'));
    return viaServer.catch(function (err) {
      if (err && /^HTTP 5/.test(err.message)) throw err;
      if (cfg.telegramToken && cfg.telegramChatId) return direct(data);
      try {
        var saved = JSON.parse(localStorage.getItem('arcadia-leads') || '[]');
        saved.push(Object.assign({ at: new Date().toISOString() }, data));
        localStorage.setItem('arcadia-leads', JSON.stringify(saved));
      } catch (e) { /* приватный режим */ }
      console.info('[ArcadiaStore] Бот не подключён, заявка сохранена локально:', data);
      return 'demo';
    });
  }

  function maskPhone(input) {
    function fmt() {
      var d = input.value.replace(/\D/g, '');
      if (d.indexOf('380') === 0) d = d.slice(3); else if (d.indexOf('80') === 0) d = d.slice(2); else if (d.indexOf('0') === 0) d = d.slice(1);
      d = d.slice(0, 9);
      var out = '+380';
      if (d.length) out += ' (' + d.slice(0, 2);
      if (d.length >= 2) out += ')';
      if (d.length > 2) out += ' ' + d.slice(2, 5);
      if (d.length > 5) out += '-' + d.slice(5, 7);
      if (d.length > 7) out += '-' + d.slice(7, 9);
      input.value = out;
    }
    input.addEventListener('input', fmt);
    input.addEventListener('focus', function () { if (!input.value) input.value = '+380 ('; });
    input.addEventListener('blur', function () { if (input.value.replace(/\D/g, '').length <= 3) input.value = ''; });
  }

  function bind(form) {
    var phone = form.querySelector('[name=phone]');
    if (phone) maskPhone(phone);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form), data = {};
      fd.forEach(function (v, k) { data[k] = String(v).trim(); });
      if (data.website) return; // ловушка для ботов
      delete data.website;
      var ok = true;
      form.querySelectorAll('.field').forEach(function (f) { f.classList.remove('is-error'); });
      if (!data.name || data.name.length < 2) { mark(form, 'name'); ok = false; }
      if (!data.phone || data.phone.replace(/\D/g, '').length !== 12) { mark(form, 'phone'); ok = false; }
      if (!ok) return;
      data.source = form.dataset.source || document.title;
      var btn = form.querySelector('[type=submit]');
      btn.disabled = true; form.classList.add('is-sending');
      send(data).then(function (mode) {
        form.classList.remove('is-sending'); form.classList.add('is-sent');
        var msg = form.querySelector('.form-done');
        if (msg) {
          msg.querySelector('[data-name]') && (msg.querySelector('[data-name]').textContent = data.name.split(' ')[0]);
          var demo = msg.querySelector('.form-demo'); if (demo) demo.hidden = mode !== 'demo';
        }
        form.reset();
      }).catch(function (err) {
        console.error(err);
        form.classList.remove('is-sending');
        var er = form.querySelector('.form-error'); if (er) er.hidden = false;
      }).then(function () { btn.disabled = false; });
    });
    var again = form.querySelector('[data-again]');
    if (again) again.addEventListener('click', function () { form.classList.remove('is-sent'); });
  }

  function mark(form, name) {
    var el = form.querySelector('[name=' + name + ']');
    var f = el && el.closest('.field'); if (f) { f.classList.add('is-error'); }
    if (el) el.focus();
  }

  window.ARCADIA = window.ARCADIA || {};
  ARCADIA.bindForms = function (root) { (root || document).querySelectorAll('form.lead').forEach(function (f) { if (!f.dataset.bound) { f.dataset.bound = 1; bind(f); } }); };
  ARCADIA.sendLead = send;
})();

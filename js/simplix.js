/* ============================================================
   SIMPLIX — malha de integração + landing. Zero dependências.
   ============================================================ */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------------------------------------------------------
     IDIOMA
     Cada idioma tem a sua propria pagina (/ e /en/), entao o
     documento ja diz qual e. `data-base` resolve o caminho dos
     arquivos para quem esta numa subpasta.
     --------------------------------------------------------- */
  var LANG = (document.documentElement.lang || 'pt').toLowerCase().indexOf('en') === 0 ? 'en' : 'pt';
  var BASE = document.documentElement.getAttribute('data-base') || '';

  var COPY = {
    pt: {
      own:        'Produto próprio da Simplix',
      forClient:  'Projeto para cliente',
      live:       'Em operação',
      liveClient: 'Em operação para cliente',
      shotAlt:    'Tela de ',
      soon:       'imagem em breve',
      errRequired:'Campo obrigatório.',
      errName:    'Diz como a gente te chama.',
      errEmail:   'Precisamos de um e-mail válido para responder.',
      errPick:    'Selecione uma opção, mesmo que seja "ainda não sei".',
      errMsg:     'Duas linhas já bastam: o que precisa existir.',
      missing:    'Faltou preencher um campo.',
      sending:    'Enviando…',
      sent:       'Enviado',
      ok:         'Recebido. Respondemos de contato@simplix.digital.',
      failed:     'Não consegui enviar. Escreva direto para contato@simplix.digital.'
    },
    en: {
      own:        'Simplix product',
      forClient:  'Built for a client',
      live:       'Live',
      liveClient: 'Live, for a client',
      shotAlt:    'Screen of ',
      soon:       'image coming soon',
      errRequired:'This field is required.',
      errName:    'Tell us what to call you.',
      errEmail:   'We need a valid email to reply.',
      errPick:    'Pick an option, even if it is "not sure yet".',
      errMsg:     'Two lines is enough: what needs to exist.',
      missing:    'A field is still empty.',
      sending:    'Sending…',
      sent:       'Sent',
      ok:         'Got it. We reply from contato@simplix.digital.',
      failed:     'Could not send. Write to contato@simplix.digital directly.'
    }
  };
  var T = COPY[LANG];

  /* ---------------------------------------------------------
     DADOS — somente o que a Simplix informou.

     `own` separa produto próprio de trabalho feito PARA cliente.
     A página não pode afirmar posse do que não é dela.

     `what` vazio é proposital: para esses sites a Simplix passou
     o endereço, não a descrição. Nada é inventado.
     --------------------------------------------------------- */
  var WORK = [
    { name:'BeMyGuest',           kind:'Aplicativo', kindEn:'App',     what:{ pt:'Gestão de porta de evento',         en:'Event door and guest-list management' }, own:true,  url:null,                                shot:'bemyguest' },
    { name:'Gamma',               kind:'Aplicativo', kindEn:'App',     what:{ pt:'Mobilidade aquática',               en:'Water mobility' },                      own:true,  url:null,                                shot:'gamma' },
    { name:'RastaHale',           kind:'Aplicativo', kindEn:'App',     what:{ pt:'Streaming de aulas de luta',        en:'Martial-arts class streaming' },        own:true,  url:null,                                shot:'rastahale' },
    { name:'ERP de RH',           kind:'SaaS',       kindEn:'SaaS',    what:{ pt:'Plataforma de RH para a Dharma AI', en:'HR platform for Dharma AI' },           own:false, url:null,                                shot:'dharma-erp' },
    { name:'4uTech',              kind:'Website',    kindEn:'Website', what:{ pt:'', en:'' },                                                                     own:false, url:'https://4utech.com.br',             shot:'4utech' },
    { name:'NT Agência 360',      kind:'Website',    kindEn:'Website', what:{ pt:'NewTech', en:'NewTech' },                                                       own:false, url:'https://ntagencia360.com.br',       shot:'ntagencia360' },
    { name:'Instituto Itamaraty', kind:'Website',    kindEn:'Website', what:{ pt:'', en:'' },                                                                     own:false, url:'https://institutoitamaraty.com.br', shot:'institutoitamaraty' },
    { name:'Maximus Solutions',   kind:'Website',    kindEn:'Website', what:{ pt:'', en:'' },                                                                     own:false, url:'https://maximussolutions.app',      shot:'maximus' },
    { name:'Campanha 360',        kind:'Website',    kindEn:'Website', what:{ pt:'', en:'' },                                                                     own:false, url:'https://campanha360.com.br',        shot:'campanha360' },
    { name:'Faith On',            kind:'Website',    kindEn:'Website', what:{ pt:'', en:'' },                                                                     own:false, url:'https://faithon.ai',                shot:'faithon' },
    { name:'Zero Red',            kind:'Website',    kindEn:'Website', what:{ pt:'', en:'' },                                                                     own:false, url:'https://zerored.club',              shot:'zerored' }
  ];

  /* =========================================================
     1. MALHA DE INTEGRAÇÃO
     Traços ortogonais numa grade, com pulsos de luz viajando
     por eles. Roteamento em L ou Z, como numa placa: é isso
     que "integração entre sistemas" parece.
     ========================================================= */
  function Mesh(canvas, opts) {
    opts = opts || {};
    this.cv = canvas;
    this.ctx = canvas.getContext('2d');
    this.cell = opts.cell || 48;
    this.density = opts.density || 1;
    this.lineAlpha = opts.lineAlpha || 0.2;
    this.pulseCount = opts.pulseCount || 24;
    this.speed = opts.speed || 0.055;
    this.paths = [];
    this.pulses = [];
    this.nodes = [];
    this.raf = 0;
    this.running = false;
    this.w = 0; this.h = 0; this.dpr = 1;

    this.onResize = this.resize.bind(this);
    this.frame = this.tick.bind(this);

    this.resize();
    window.addEventListener('resize', this.onResize, { passive: true });
  }

  Mesh.prototype.resize = function () {
    var r = this.cv.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(1, Math.round(r.width));
    this.h = Math.max(1, Math.round(r.height));
    this.cv.width = Math.round(this.w * this.dpr);
    this.cv.height = Math.round(this.h * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.build();
    this.draw(true);
  };

  // caminho ortogonal entre dois pontos da grade, em L ou em Z
  Mesh.prototype.route = function (ax, ay, bx, by) {
    var pts;
    var mode = Math.random();
    if (mode < 0.4) {
      pts = [[ax, ay], [bx, ay], [bx, by]];
    } else if (mode < 0.8) {
      pts = [[ax, ay], [ax, by], [bx, by]];
    } else {
      var mx = ax + (bx - ax) / 2;
      pts = [[ax, ay], [mx, ay], [mx, by], [bx, by]];
    }
    // comprimentos acumulados, para mover o pulso em velocidade constante
    var segs = [];
    var total = 0;
    for (var i = 1; i < pts.length; i++) {
      var dx = pts[i][0] - pts[i - 1][0];
      var dy = pts[i][1] - pts[i - 1][1];
      var len = Math.abs(dx) + Math.abs(dy);
      if (len === 0) { continue; }
      segs.push({ x0: pts[i - 1][0], y0: pts[i - 1][1], x1: pts[i][0], y1: pts[i][1], len: len, start: total });
      total += len;
    }
    return total > 0 ? { pts: pts, segs: segs, total: total } : null;
  };

  Mesh.prototype.build = function () {
    var cols = Math.ceil(this.w / this.cell) + 1;
    var rows = Math.ceil(this.h / this.cell) + 1;
    var snap = function (n, cell) { return Math.round(n) * cell; };

    this.paths = [];
    this.nodes = [];

    var count = Math.round((cols + rows) * 0.9 * this.density);
    count = Math.max(16, Math.min(count, 150));

    for (var i = 0; i < count; i++) {
      var ax = snap(Math.random() * cols, this.cell);
      var ay = snap(Math.random() * rows, this.cell);
      var bx = snap(Math.random() * cols, this.cell);
      var by = snap(Math.random() * rows, this.cell);
      if (ax === bx && ay === by) { continue; }
      // caminhos muito curtos não leem como rota
      if (Math.abs(ax - bx) + Math.abs(ay - by) < this.cell * 3) { continue; }
      var p = this.route(ax, ay, bx, by);
      if (p) {
        this.paths.push(p);
        this.nodes.push([ax, ay], [bx, by]);
      }
    }

    this.pulses = [];
    if (!this.paths.length) { return; }
    var n = Math.min(this.pulseCount, this.paths.length);
    for (var k = 0; k < n; k++) {
      this.pulses.push({
        path: this.paths[Math.floor(Math.random() * this.paths.length)],
        t: Math.random(),
        v: this.speed * (0.6 + Math.random() * 0.9)
      });
    }
  };

  Mesh.prototype.pointAt = function (path, t) {
    var d = t * path.total;
    var segs = path.segs;
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i];
      if (d <= s.start + s.len) {
        var k = (d - s.start) / s.len;
        return [s.x0 + (s.x1 - s.x0) * k, s.y0 + (s.y1 - s.y0) * k];
      }
    }
    var last = segs[segs.length - 1];
    return [last.x1, last.y1];
  };

  Mesh.prototype.drawTraces = function () {
    var c = this.ctx;
    c.lineWidth = 1;
    c.strokeStyle = 'rgba(143,208,255,' + this.lineAlpha + ')';
    c.beginPath();
    for (var i = 0; i < this.paths.length; i++) {
      var pts = this.paths[i].pts;
      c.moveTo(pts[0][0] + 0.5, pts[0][1] + 0.5);
      for (var j = 1; j < pts.length; j++) {
        c.lineTo(pts[j][0] + 0.5, pts[j][1] + 0.5);
      }
    }
    c.stroke();

    // nós: onde duas rotas se encontram
    c.fillStyle = 'rgba(143,208,255,' + (this.lineAlpha * 2.4) + ')';
    for (var n = 0; n < this.nodes.length; n++) {
      c.fillRect(this.nodes[n][0] - 2, this.nodes[n][1] - 2, 4, 4);
    }
  };

  Mesh.prototype.draw = function (staticOnly) {
    var c = this.ctx;
    c.clearRect(0, 0, this.w, this.h);
    this.drawTraces();
    if (staticOnly) { return; }

    c.lineCap = 'round';
    for (var i = 0; i < this.pulses.length; i++) {
      var p = this.pulses[i];
      var head = this.pointAt(p.path, p.t);
      var tailT = Math.max(0, p.t - 0.16);
      var steps = 9;

      // rastro: segmentos curtos com alfa decrescente, seguindo o traço
      for (var s = 0; s < steps; s++) {
        var t0 = tailT + (p.t - tailT) * (s / steps);
        var t1 = tailT + (p.t - tailT) * ((s + 1) / steps);
        var a = this.pointAt(p.path, t0);
        var b = this.pointAt(p.path, t1);
        var alpha = 0.78 * Math.pow((s + 1) / steps, 2.2);
        c.strokeStyle = 'rgba(143,208,255,' + alpha.toFixed(3) + ')';
        c.lineWidth = 1 + 1.8 * (s / steps);
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(b[0], b[1]);
        c.stroke();
      }

      c.fillStyle = 'rgba(190,230,255,.95)';
      c.beginPath();
      c.arc(head[0], head[1], 2.3, 0, Math.PI * 2);
      c.fill();
    }
  };

  Mesh.prototype.tick = function () {
    if (!this.running) { return; }
    for (var i = 0; i < this.pulses.length; i++) {
      var p = this.pulses[i];
      p.t += p.v / (p.path.total / 100);
      if (p.t >= 1) {
        // reentra por outra rota: nenhum ciclo visível se repete
        p.path = this.paths[Math.floor(Math.random() * this.paths.length)];
        p.t = 0;
        p.v = this.speed * (0.6 + Math.random() * 0.9);
      }
    }
    this.draw(false);
    this.raf = window.requestAnimationFrame(this.frame);
  };

  Mesh.prototype.start = function () {
    if (this.running || reduced) { return; }
    this.running = true;
    this.raf = window.requestAnimationFrame(this.frame);
  };

  Mesh.prototype.stop = function () {
    this.running = false;
    window.cancelAnimationFrame(this.raf);
  };

  var meshes = [];

  function mountMesh(el, opts) {
    if (!el) { return; }
    var m = new Mesh(el, opts);
    meshes.push(m);

    if (reduced) { m.draw(true); return; }

    // só anima o que está na tela
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { m.start(); } else { m.stop(); }
      }, { threshold: 0.01 }).observe(el);
    } else {
      m.start();
    }
  }

  mountMesh($('#mesh'), { cell: 50, pulseCount: 30, density: 1.7, lineAlpha: 0.22 });
  mountMesh($('#meshSap'), { cell: 44, pulseCount: 12, density: 1.1, lineAlpha: 0.16, speed: 0.042 });

  document.addEventListener('visibilitychange', function () {
    meshes.forEach(function (m) {
      if (document.hidden) { m.stop(); }
      else if (m.cv.getBoundingClientRect().bottom > 0) { m.start(); }
    });
  });

  /* =========================================================
     2. GRADE DE TRABALHOS
     ========================================================= */
  var grid = $('#workGrid');

  function shotHTML(item) {
    return '<div class="card__shot">' +
             '<div class="card__blank"><b>' + item.name + '</b>' +
             '<span>' + T.soon + '</span></div>' +
           '</div>';
  }

  if (grid) {
    WORK.forEach(function (item) {
      var li = document.createElement('li');
      li.setAttribute('data-kind', item.kind);

      var tag = item.url ? 'a' : 'div';
      var card = document.createElement(tag);
      card.className = 'card';
      if (item.url) {
        card.href = item.url;
        card.target = '_blank';
        card.rel = 'noopener';
      }

      var desc = item.what[LANG];
      var what = '<p class="card__what">' +
        (desc || (item.own ? T.own : T.forClient)) + '</p>';

      var foot = item.url
        ? '<span class="dot"></span><span class="card__link">' + item.url.replace('https://', '') + '</span>'
        : '<span class="dot"></span><span>' + (item.own ? T.live : T.liveClient) + '</span>';

      card.innerHTML =
        shotHTML(item) +
        '<div class="card__body">' +
          '<div class="card__top">' +
            '<h3 class="card__name">' + item.name + '</h3>' +
            '<span class="card__kind">' + (LANG === 'en' ? item.kindEn : item.kind) + '</span>' +
          '</div>' +
          what +
          '<div class="card__foot">' + foot + '</div>' +
        '</div>';

      li.appendChild(card);
      grid.appendChild(li);

      // O print entra só se existir. A própria <img> percorre as extensões
      // pelo seu onerror: sondar com um Image() separado baixava o arquivo
      // duas vezes e criava uma corrida entre a sonda e a imagem real.
      var slot = $('.card__shot', card);
      var blank = $('.card__blank', card);
      var exts = ['.jpg', '.webp', '.png', '.jpeg'];
      var img = document.createElement('img');
      var at = 0;

      img.alt = T.shotAlt + item.name;
      img.loading = 'lazy';
      img.decoding = 'async';
      // Nao esconder a <img>: loading="lazy" so baixa o que esta
      // renderizado, entao display:none impediria o carregamento e
      // nem load nem error chegariam. Quem cobre e a placa, por cima.
      img.addEventListener('load', function () {
        if (blank.parentNode) { blank.remove(); }
      });
      img.addEventListener('error', function () {
        at += 1;
        if (at < exts.length) { img.src = BASE + 'prints/' + item.shot + exts[at]; return; }
        // nenhuma extensão existe: a placa fica e a <img> sai do documento
        img.remove();
      });

      slot.insertBefore(img, blank);
      img.src = BASE + 'prints/' + item.shot + exts[0];
    });

    // filtros
    $$('.chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var want = chip.getAttribute('data-filter');
        $$('.chip').forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-on', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        $$('#workGrid > li').forEach(function (li) {
          var kind = li.getAttribute('data-kind');
          li.classList.toggle('is-out', want !== 'todos' && kind !== want);
        });
      });
      chip.setAttribute('aria-pressed', chip.classList.contains('is-on') ? 'true' : 'false');
    });
  }

  /* =========================================================
     3. NAV + REVEALS
     ========================================================= */
  var nav = $('#nav');
  var queued = false;
  function onScroll() {
    if (nav) { nav.classList.toggle('is-stuck', (window.scrollY || window.pageYOffset) > 30); }
    queued = false;
  }
  window.addEventListener('scroll', function () {
    if (queued) { return; }
    queued = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  var revealTargets = $$('.sec, .svc__item, .work__filters, .work__grid > li, .sap__in > *, .contact__lede, .form');
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        var sibs = Array.prototype.slice.call(e.target.parentNode.children);
        var i = sibs.indexOf(e.target);
        window.setTimeout(function () { e.target.classList.add('is-in'); }, Math.min(i, 5) * 70);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* =========================================================
     4. FORMULÁRIO
     ========================================================= */
  var form = $('#form');
  if (form) {
    var statusEl = $('#formStatus');
    var submitBtn = $('#submit');
    var label = $('.btn__label', submitBtn);
    var originalLabel = label ? label.textContent : '';

    var MSG = {
      'f-nome':  T.errName,
      'f-email': T.errEmail,
      'f-linha': T.errPick,
      'f-msg':   T.errMsg
    };

    function fieldOf(input) { return input.closest('.field'); }

    function validate(input) {
      var wrap = fieldOf(input);
      if (!wrap) { return true; }
      var err = $('.field__err', wrap);
      var ok = input.checkValidity() && input.value.trim() !== '';
      wrap.classList.toggle('has-err', !ok);
      if (err) { err.textContent = ok ? '' : (MSG[input.id] || T.errRequired); }
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    }

    $$('input[required], select[required], textarea[required]', form).forEach(function (input) {
      input.addEventListener('blur', function () { validate(input); });
      input.addEventListener('input', function () {
        if (fieldOf(input).classList.contains('has-err')) { validate(input); }
      });
    });

    function fail(msg) {
      statusEl.textContent = msg;
      statusEl.className = 'form__status is-bad';
      if (label) { label.textContent = originalLabel; }
      submitBtn.disabled = false;
    }

    form.addEventListener('submit', function (e) {
      var fields = $$('input[required], select[required], textarea[required]', form);
      var allOk = true;
      var first = null;
      fields.forEach(function (input) {
        if (!validate(input) && allOk) { allOk = false; first = input; }
      });

      if (!allOk) {
        e.preventDefault();
        statusEl.textContent = T.missing;
        statusEl.className = 'form__status is-bad';
        if (first) { first.focus(); }
        return;
      }

      if (!window.fetch) { return; }
      e.preventDefault();

      submitBtn.disabled = true;
      if (label) { label.textContent = T.sending; }
      statusEl.textContent = '';
      statusEl.className = 'form__status';

      fetch('https://formsubmit.co/ajax/contato@simplix.digital', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      })
        .then(function (r) { return r.json().catch(function () { return null; }); })
        .then(function (data) {
          // o FormSubmit responde 200 mesmo recusando: o que vale é
          // o campo `success` do corpo, não o status HTTP
          var ok = data && (data.success === true || data.success === 'true');
          if (!ok) { throw new Error('recusado'); }
          form.reset();
          statusEl.textContent = T.ok;
          statusEl.className = 'form__status is-ok';
          if (label) { label.textContent = T.sent; }
          window.setTimeout(function () {
            if (label && label.textContent === T.sent) { label.textContent = originalLabel; }
            submitBtn.disabled = false;
          }, 4000);
        })
        .catch(function () {
          fail(T.failed);
        });
    });
  }
})();

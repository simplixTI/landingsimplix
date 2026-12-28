/* ============================================================
   SIMPLIX — Painel de Partidas
   Motor split-flap + trilho + reveals. Zero dependências.
   ============================================================ */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     DADOS — somente fatos informados pela Simplix.
     Nenhum número, cliente ou data foi inventado.
     --------------------------------------------------------- */
  var PRODUCTS = [
    { code:'SPX 01', name:'BeMyGuest',           flap:'BEMYGUEST',   line:'Aplicativo', what:'Gestão de porta de evento',   url:null,                            shot:'bemyguest' },
    { code:'SPX 02', name:'Gamma',               flap:'GAMMA',       line:'Aplicativo', what:'Mobilidade aquática',         url:null,                            shot:'gamma' },
    { code:'SPX 03', name:'RastaHale',           flap:'RASTAHALE',   line:'Aplicativo', what:'Streaming de aulas de luta',  url:null,                            shot:'rastahale' },
    { code:'SPX 04', name:'ERP de RH',           flap:'DHARMA ERP',  line:'SaaS',       what:'Plataforma de RH para a Dharma AI', url:null,                      shot:'dharma-erp' },
    // Para os sites abaixo a Simplix informou o endereço, não a descrição.
    // `what` fica vazio de propósito: nome + domínio reais bastam, e nada
    // sobre o que cada um faz é inventado aqui. Mande uma linha por site
    // que eu preencho.
    { code:'SPX 05', name:'4uTech',              flap:'4UTECH',      line:'Website',    what:'',                            url:'https://4utech.com.br',          shot:'4utech' },
    { code:'SPX 06', name:'NT Agência 360',      flap:'NT 360',      line:'Website',    what:'NewTech',                     url:'https://ntagencia360.com.br',    shot:'ntagencia360' },
    { code:'SPX 07', name:'Instituto Itamaraty', flap:'ITAMARATY',   line:'Website',    what:'',                            url:'https://institutoitamaraty.com.br', shot:'institutoitamaraty' },
    { code:'SPX 08', name:'Maximus Solutions',   flap:'MAXIMUS',     line:'Website',    what:'',                            url:'https://maximussolutions.app',   shot:'maximus' },
    { code:'SPX 09', name:'Campanha 360',        flap:'CAMPANHA',    line:'Website',    what:'',                            url:'https://campanha360.com.br',     shot:'campanha360' },
    { code:'SPX 10', name:'Faith On',            flap:'FAITHON.AI',  line:'Website',    what:'',                            url:'https://faithon.ai',             shot:'faithon' },
    { code:'SPX 11', name:'Zero Red',            flap:'ZERO RED',    line:'Website',    what:'',                            url:'https://zerored.club',           shot:'zerored' }
  ];

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* =========================================================
     1. MOTOR SPLIT-FLAP
     Cada célula é uma folha real: metade de cima e metade de
     baixo, com duas abas que giram na dobradiça.
     ========================================================= */
  var CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-/';

  function Cell(el) {
    this.el = el;
    this.current = ' ';
    this.timer = null;

    this.top = document.createElement('span');
    this.top.className = 'cell__half cell__top';
    this.top.innerHTML = '<span></span>';

    this.bot = document.createElement('span');
    this.bot.className = 'cell__half cell__bot';
    this.bot.innerHTML = '<span></span>';

    el.appendChild(this.top);
    el.appendChild(this.bot);
    this.paint(' ');
  }

  Cell.prototype.paint = function (ch) {
    this.current = ch;
    this.top.firstChild.textContent = ch;
    this.bot.firstChild.textContent = ch;
    this.el.classList.toggle('cell--blank', ch === ' ');
  };

  Cell.prototype.step = function (next) {
    var prev = this.current;
    var el = this.el;

    var ft = document.createElement('span');
    ft.className = 'cell__flip is-top';
    ft.innerHTML = '<span>' + prev + '</span>';

    var fb = document.createElement('span');
    fb.className = 'cell__flip is-bot';
    fb.innerHTML = '<span>' + next + '</span>';

    // a metade de cima já mostra o próximo, escondida atrás da aba que cai
    this.top.firstChild.textContent = next;
    el.appendChild(ft);
    el.appendChild(fb);

    var self = this;
    window.setTimeout(function () {
      if (ft.parentNode) { ft.parentNode.removeChild(ft); }
      if (fb.parentNode) { fb.parentNode.removeChild(fb); }
      self.paint(next);
    }, 110);
  };

  Cell.prototype.to = function (target, onDone) {
    window.clearTimeout(this.timer);
    target = target.toUpperCase();
    if (CHARS.indexOf(target) === -1) { target = ' '; }

    if (reduced) { this.paint(target); if (onDone) { onDone(); } return; }
    if (target === this.current) { if (onDone) { onDone(); } return; }

    var self = this;
    var run = function () {
      var i = CHARS.indexOf(self.current);
      var n = CHARS.charAt((i + 1) % CHARS.length);
      self.step(n);
      if (n === target) { if (onDone) { onDone(); } return; }
      self.timer = window.setTimeout(run, 42 + Math.random() * 14);
    };
    run();
  };

  Cell.prototype.destroy = function () { window.clearTimeout(this.timer); };

  function Board(host, size) {
    this.cells = [];
    host.innerHTML = '';
    for (var i = 0; i < size; i++) {
      var el = document.createElement('span');
      el.className = 'cell';
      host.appendChild(el);
      this.cells.push(new Cell(el));
    }
  }

  Board.prototype.show = function (text) {
    text = (text || '').toUpperCase();
    // centraliza a palavra no quadro, como numa linha de verdade
    var pad = Math.max(0, Math.floor((this.cells.length - text.length) / 2));
    var padded = new Array(pad + 1).join(' ') + text;
    for (var i = 0; i < this.cells.length; i++) {
      // atraso por coluna: o estalo corre da esquerda para a direita
      (function (cell, ch, idx) {
        window.setTimeout(function () { cell.to(ch); }, reduced ? 0 : idx * 48);
      })(this.cells[i], padded.charAt(i) || ' ', i);
    }
  };

  Board.prototype.destroy = function () {
    this.cells.forEach(function (c) { c.destroy(); });
  };

  /* =========================================================
     2. O QUADRO DO HERO — nunca para
     ========================================================= */
  var heroHost = $('#heroWord');
  var heroDesc = $('#heroDesc');
  var heroLine = $('#heroLine');

  if (heroHost) {
    // 10 colunas: o maior rótulo do quadro tem 10 caracteres, então nenhuma
    // coluna é desperdiçada e cada letra fica o maior possível no celular.
    var SLOTS = 10;
    var board = new Board(heroHost, SLOTS);
    var idx = 0;
    var cycleTimer = null;
    var visible = true;

    function render(i) {
      var p = PRODUCTS[i];
      board.show(p.flap);
      if (heroDesc) { heroDesc.textContent = p.what.toLowerCase(); }
      if (heroLine) { heroLine.textContent = p.line.toLowerCase(); }
    }

    function advance() {
      idx = (idx + 1) % PRODUCTS.length;
      render(idx);
      schedule();
    }

    function schedule() {
      window.clearTimeout(cycleTimer);
      if (reduced || !visible) { return; }
      cycleTimer = window.setTimeout(advance, 3400);
    }

    render(0);
    if (!reduced) { schedule(); }

    // pausa quando o quadro sai da tela ou a aba perde o foco
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) { schedule(); } else { window.clearTimeout(cycleTimer); }
      }, { threshold: 0.15 }).observe(heroHost);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { window.clearTimeout(cycleTimer); } else { schedule(); }
    });
  }

  /* =========================================================
     3. RELÓGIO DO QUADRO
     ========================================================= */
  var clock = $('#clock');
  if (clock) {
    var tick = function () {
      var d = new Date();
      var p = function (n) { return n < 10 ? '0' + n : '' + n; };
      clock.textContent = p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
      clock.setAttribute('datetime', d.toISOString());
    };
    tick();
    window.setInterval(tick, 1000);
  }

  /* =========================================================
     4. TABELA DE PARTIDAS + PORTÃO
     ========================================================= */
  var rowsHost = $('#depRows');
  if (rowsHost) {
    // a tag de imagem nasce no JS, só quando existe um print de verdade:
    // nenhum <img> sem src chega a ser servido
    var gateScreen = $('#gateScreen');
    var gateShot = null;
    var gateBlank = $('#gateBlank');

    function ensureShot() {
      if (gateShot) { return gateShot; }
      gateShot = document.createElement('img');
      gateShot.loading = 'lazy';
      gateShot.decoding = 'async';
      gateScreen.insertBefore(gateShot, gateBlank);
      return gateShot;
    }
    var gateWord  = $('#gateBlankWord');
    var gateName  = $('#gateName');
    var gateDesc  = $('#gateDesc');
    var gateLink  = $('#gateLink');
    var gateToken = 0;

    PRODUCTS.forEach(function (p, i) {
      var li = document.createElement('li');
      var tag = p.url ? 'a' : 'button';
      var row = document.createElement(tag);
      row.className = 'dep__row';
      if (p.url) {
        row.href = p.url;
        row.target = '_blank';
        row.rel = 'noopener';
      } else {
        row.type = 'button';
      }

      var dest = p.url
        ? '<span class="dep__dest">' + p.url.replace('https://', '') + '</span>'
        : '<span class="dep__dest dep__dest--none">aplicativo próprio</span>';

      var status = p.url ? 'No ar' : 'Em operação';

      var what = p.what ? '<span class="dep__what">' + p.what + '</span>' : '';

      row.innerHTML =
        '<span class="dep__code">' + p.code + '</span>' +
        '<span class="dep__name">' + p.name + what + '</span>' +
        '<span class="dep__line">' + p.line + '</span>' +
        dest +
        '<span class="dep__status"><span class="lamp"></span>' + status + '</span>';

      var select = function () {
        $$('.dep__row', rowsHost).forEach(function (r) { r.classList.remove('is-active'); });
        row.classList.add('is-active');
        showGate(p);
      };
      row.addEventListener('mouseenter', select);
      row.addEventListener('focus', select);

      li.appendChild(row);
      rowsHost.appendChild(li);
    });

    function showGate(p) {
      if (!gateName) { return; }
      gateName.textContent = p.name;
      gateDesc.textContent = p.what || (p.url ? p.url.replace('https://', '') : p.line);
      gateWord.textContent = p.flap;

      if (p.url) {
        gateLink.href = p.url;
        gateLink.hidden = false;
        gateLink.textContent = 'Abrir ' + p.url.replace('https://', '');
      } else {
        gateLink.hidden = true;
      }

      // tenta o print em qualquer extensão; se nenhuma existir, cai no
      // fallback tipográfico sem quebrar a página
      var exts = ['.png', '.jpg', '.jpeg', '.webp'];
      var token = ++gateToken;

      (function tryExt(i) {
        if (i >= exts.length) {
          if (token !== gateToken) { return; }
          if (gateShot) { gateShot.hidden = true; gateShot.removeAttribute('src'); }
          gateBlank.style.display = '';
          return;
        }
        var probe = new Image();
        probe.onload = function () {
          if (token !== gateToken) { return; }
          var img = ensureShot();
          img.src = probe.src;
          img.alt = 'Tela do ' + p.name;
          img.hidden = false;
          gateBlank.style.display = 'none';
        };
        probe.onerror = function () { tryExt(i + 1); };
        probe.src = 'prints/' + p.shot + exts[i];
      })(0);
    }

    showGate(PRODUCTS[0]);

    // no celular não existe hover: a linha que cruza o meio da tela comanda
    // o portão, então o print acompanha a rolagem
    var touchQuery = window.matchMedia('(max-width: 1059px)');
    if ('IntersectionObserver' in window) {
      var pickRow = function (entries) {
        if (!touchQuery.matches) { return; }
        entries.forEach(function (e) {
          if (!e.isIntersecting) { return; }
          var row = e.target;
          var i = $$('.dep__row', rowsHost).indexOf(row);
          if (i < 0) { return; }
          $$('.dep__row', rowsHost).forEach(function (r) { r.classList.remove('is-active'); });
          row.classList.add('is-active');
          showGate(PRODUCTS[i]);
        });
      };
      var centreIo = new IntersectionObserver(pickRow, { rootMargin: '-45% 0px -45% 0px' });
      $$('.dep__row', rowsHost).forEach(function (r) { centreIo.observe(r); });
    }
  }

  /* =========================================================
     5. FAIXA DE ANOS — 2012 até hoje, sem inventar nada
     ========================================================= */
  var stripYears = $('#stripYears');
  if (stripYears) {
    var now = new Date().getFullYear();
    for (var y = 2012; y <= now; y++) {
      var b = document.createElement('span');
      b.className = 'year';
      b.setAttribute('data-y', y);
      stripYears.appendChild(b);
    }
  }

  /* =========================================================
     6. REVEALS + CONTADORES
     ========================================================= */
  var revealTargets = $$('.sec__head, .sec__h2, .sec__sub, .route__p, .strip, .manifest__row, .form, .gate');
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  function markIn(el) { el.classList.add('is-in'); }

  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        markIn(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach(function (el) { io.observe(el); });

    // linhas da tabela entram escalonadas, como o quadro virando
    var rowIo = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        var i = $$('.dep__row').indexOf(e.target);
        window.setTimeout(function () { markIn(e.target); }, Math.max(0, i % 6) * 65);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.1 });
    $$('.dep__row').forEach(function (el) { rowIo.observe(el); });

    var yearIo = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        $$('.year').forEach(function (el, i) {
          window.setTimeout(function () { markIn(el); }, i * 45);
        });
        obs.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    if (stripYears) { yearIo.observe(stripYears); }

    var mIo = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        countUp();
        obs.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    var mRow = $('#manifestRow');
    if (mRow) { mIo.observe(mRow); }
  } else {
    revealTargets.forEach(markIn);
    $$('.dep__row, .year').forEach(markIn);
  }

  function countUp() {
    $$('#manifestRow dd').forEach(function (dd) {
      if (dd.getAttribute('data-plain')) { return; }
      var target = parseInt(dd.getAttribute('data-count'), 10);
      if (reduced || !target) { dd.textContent = target; return; }
      var start = null;
      var dur = 900;
      var frame = function (t) {
        if (start === null) { start = t; }
        var k = Math.min(1, (t - start) / dur);
        var eased = 1 - Math.pow(1 - k, 3);
        dd.textContent = Math.round(target * eased);
        if (k < 1) { window.requestAnimationFrame(frame); }
      };
      window.requestAnimationFrame(frame);
    });
  }
  if (reduced) { countUp(); }

  /* =========================================================
     7. TRILHO + MASTHEAD — um rAF só para toda a página
     ========================================================= */
  var railFill = $('#railFill');
  var ticks = $$('.rail__ticks li');
  var masthead = $('#masthead');
  var queued = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(1, y / max) : 0;

    if (railFill) { railFill.style.height = (pct * 100) + '%'; }
    if (masthead) { masthead.classList.toggle('is-stuck', y > 40); }

    var mid = y + window.innerHeight * 0.4;
    var active = null;
    ticks.forEach(function (li) {
      var sec = document.getElementById(li.getAttribute('data-target'));
      if (sec && sec.offsetTop <= mid) { active = li; }
    });
    ticks.forEach(function (li) { li.classList.toggle('is-on', li === active); });

    queued = false;
  }

  window.addEventListener('scroll', function () {
    if (queued) { return; }
    queued = true;
    window.requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  /* =========================================================
     8. FORMULÁRIO — validação com erro ao lado do campo
     ========================================================= */
  var form = $('#form');
  if (form) {
    var statusEl = $('#formStatus');
    var submitBtn = $('#submit');
    var label = $('.btn__label', submitBtn);
    var originalLabel = label ? label.textContent : '';

    var MSG = {
      'f-nome':  'Diz como a gente te chama.',
      'f-email': 'Precisamos de um e-mail válido para responder.',
      'f-linha': 'Escolha uma linha — mesmo que seja "ainda não sei".',
      'f-msg':   'Duas linhas já bastam: o que precisa existir.'
    };

    function fieldOf(input) { return input.closest('.field'); }

    function validate(input) {
      var wrap = fieldOf(input);
      if (!wrap) { return true; }
      var err = $('.field__err', wrap);
      var ok = input.checkValidity() && input.value.trim() !== '';
      wrap.classList.toggle('has-err', !ok);
      if (err) { err.textContent = ok ? '' : (MSG[input.id] || 'Campo obrigatório.'); }
      input.setAttribute('aria-invalid', ok ? 'false' : 'true');
      return ok;
    }

    $$('input[required], select[required], textarea[required]', form).forEach(function (input) {
      input.addEventListener('blur', function () { validate(input); });
      input.addEventListener('input', function () {
        if (fieldOf(input).classList.contains('has-err')) { validate(input); }
      });
    });

    form.addEventListener('submit', function (e) {
      var fields = $$('input[required], select[required], textarea[required]', form);
      var allOk = true;
      var first = null;
      fields.forEach(function (input) {
        if (!validate(input) && allOk) { allOk = false; first = input; }
      });

      if (!allOk) {
        e.preventDefault();
        statusEl.textContent = 'Faltou preencher um campo.';
        statusEl.className = 'form__status is-bad';
        if (first) { first.focus(); }
        return;
      }

      // envio sem sair da página; se o fetch falhar, o POST normal assume
      if (!window.fetch) { return; }
      e.preventDefault();

      form.classList.add('is-sending');
      submitBtn.disabled = true;
      if (label) { label.textContent = 'Enviando…'; }
      statusEl.textContent = '';
      statusEl.className = 'form__status';

      fetch('https://formsubmit.co/ajax/contato@simplix.digital', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      })
        .then(function (r) { if (!r.ok) { throw new Error('http ' + r.status); } return r.json(); })
        .then(function () {
          form.reset();
          statusEl.textContent = 'Ordem recebida. Respondemos de contato@simplix.digital.';
          statusEl.className = 'form__status is-ok';
          if (label) { label.textContent = 'Enviado'; }
        })
        .catch(function () {
          statusEl.textContent = 'Não consegui enviar. Escreva direto para contato@simplix.digital.';
          statusEl.className = 'form__status is-bad';
          if (label) { label.textContent = originalLabel; }
          submitBtn.disabled = false;
        })
        .then(function () {
          form.classList.remove('is-sending');
          window.setTimeout(function () {
            if (label && label.textContent === 'Enviado') { label.textContent = originalLabel; }
            submitBtn.disabled = false;
          }, 4000);
        });
    });
  }
})();

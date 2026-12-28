/* ============================================================
   SIMPLIX — Painel de Partidas
   Motor split-flap + trilho + formulário. Zero dependências.
   ============================================================ */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     DADOS — somente fatos informados pela Simplix.

     `own` separa o que é produto próprio do que foi construído
     PARA cliente. A página não pode afirmar posse do que não é
     dela: sete sites e o ERP são trabalho para terceiros.

     `what` vazio é proposital: para esses sites a Simplix
     informou o endereço, não a descrição. Nada é inventado.
     --------------------------------------------------------- */
  var PRODUCTS = [
    { code:'SPX 01', name:'BeMyGuest',           flap:'BEMYGUEST',  line:'Aplicativo', what:'Gestão de porta de evento',          own:true,  url:null,                                shot:'bemyguest' },
    { code:'SPX 02', name:'Gamma',               flap:'GAMMA',      line:'Aplicativo', what:'Mobilidade aquática',                own:true,  url:null,                                shot:'gamma' },
    { code:'SPX 03', name:'RastaHale',           flap:'RASTAHALE',  line:'Aplicativo', what:'Streaming de aulas de luta',         own:true,  url:null,                                shot:'rastahale' },
    { code:'SPX 04', name:'ERP de RH',           flap:'DHARMA ERP', line:'SaaS',       what:'Plataforma de RH para a Dharma AI',  own:false, url:null,                                shot:'dharma-erp' },
    { code:'SPX 05', name:'4uTech',              flap:'4UTECH',     line:'Website',    what:'',                                   own:false, url:'https://4utech.com.br',             shot:'4utech' },
    { code:'SPX 06', name:'NT Agência 360',      flap:'NT 360',     line:'Website',    what:'NewTech',                            own:false, url:'https://ntagencia360.com.br',       shot:'ntagencia360' },
    { code:'SPX 07', name:'Instituto Itamaraty', flap:'ITAMARATY',  line:'Website',    what:'',                                   own:false, url:'https://institutoitamaraty.com.br', shot:'institutoitamaraty' },
    { code:'SPX 08', name:'Maximus Solutions',   flap:'MAXIMUS',    line:'Website',    what:'',                                   own:false, url:'https://maximussolutions.app',      shot:'maximus' },
    { code:'SPX 09', name:'Campanha 360',        flap:'CAMPANHA',   line:'Website',    what:'',                                   own:false, url:'https://campanha360.com.br',        shot:'campanha360' },
    { code:'SPX 10', name:'Faith On',            flap:'FAITHON.AI', line:'Website',    what:'',                                   own:false, url:'https://faithon.ai',                shot:'faithon' },
    { code:'SPX 11', name:'Zero Red',            flap:'ZERO RED',   line:'Website',    what:'',                                   own:false, url:'https://zerored.club',              shot:'zerored' }
  ];

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* =========================================================
     1. MOTOR SPLIT-FLAP
     Cada célula é uma folha real: metade de cima, metade de
     baixo, e duas abas que giram na dobradiça.
     ========================================================= */
  // Nenhum rótulo do quadro usa acento, então o tambor fica curto e a
  // folha assenta rápido. Números e palavras têm tambores próprios.
  var CHARS = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-/';
  var ALPHA = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var NUMS  = ' 0123456789';

  function Cell(el, charset) {
    this.el = el;
    this.charset = charset || CHARS;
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

  Cell.prototype.to = function (target) {
    window.clearTimeout(this.timer);
    target = target.toUpperCase();
    var set = this.charset;
    if (set.indexOf(target) === -1) { set = CHARS; this.charset = CHARS; }
    if (set.indexOf(target) === -1) { target = ' '; }

    if (reduced) { this.paint(target); return; }
    if (target === this.current) { return; }

    var self = this;
    var run = function () {
      var cs = self.charset;
      var i = cs.indexOf(self.current);
      var n = cs.charAt((i + 1) % cs.length);
      self.step(n);
      if (n === target) { return; }
      self.timer = window.setTimeout(run, 42 + Math.random() * 14);
    };
    run();
  };

  Cell.prototype.destroy = function () { window.clearTimeout(this.timer); };

  function Board(host, size, cls, charset) {
    this.cells = [];
    this.timers = [];
    host.innerHTML = '';
    for (var i = 0; i < size; i++) {
      var el = document.createElement('span');
      el.className = 'cell' + (cls ? ' ' + cls : '');
      host.appendChild(el);
      this.cells.push(new Cell(el, charset));
    }
  }

  Board.prototype.show = function (text, stepDelay) {
    text = (text || '').toUpperCase();
    var delay = stepDelay === undefined ? 48 : stepDelay;
    var self = this;

    this.timers.forEach(window.clearTimeout);
    this.timers = [];

    // quadros de verdade são alinhados à esquerda
    for (var i = 0; i < this.cells.length; i++) {
      (function (cell, ch, idx) {
        if (reduced || !delay) { cell.to(ch); return; }
        self.timers.push(window.setTimeout(function () { cell.to(ch); }, idx * delay));
      })(this.cells[i], text.charAt(i) || ' ', i);
    }
  };

  Board.prototype.destroy = function () {
    this.timers.forEach(window.clearTimeout);
    this.cells.forEach(function (c) { c.destroy(); });
  };

  /* Uma linha de flaps do tamanho exato do texto. Visual: o leitor de
     tela recebe o texto por um irmão .sr-only, nunca pelas células. */
  function flapline(host, text, cls, charset) {
    var b = new Board(host, text.length, cls || 'cell--xs', charset);
    return { board: b, text: text, played: false };
  }

  /* =========================================================
     2. O QUADRO DO HERO — nunca para
     ========================================================= */
  var heroHost = $('#heroWord');
  var heroDesc = $('#heroDesc');
  var heroLine = $('#heroLine');

  if (heroHost) {
    // 10 colunas: o maior rótulo do quadro tem 10 caracteres.
    var SLOTS = 10;
    heroHost.style.setProperty('--slots', SLOTS);
    var board = new Board(heroHost, SLOTS);
    var idx = 0;
    var cycleTimer = null;
    var visible = true;

    function render(i) {
      var p = PRODUCTS[i];
      board.show(p.flap);
      if (heroDesc) { heroDesc.textContent = p.what ? p.what.toLowerCase() : (p.url ? p.url.replace('https://', '') : ''); }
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
     A coluna SITUAÇÃO é feita de flaps: o motor carrega a
     tabela de prova, não só o hero.
     ========================================================= */
  var rowsHost = $('#depRows');
  var statusLines = [];

  if (rowsHost) {
    var gateScreen = $('#gateScreen');
    var gateShot = null;
    var gateBlank = $('#gateBlank');
    var gateWord  = $('#gateBlankWord');
    var gateName  = $('#gateName');
    var gateFlapHost = $('#gateFlap');
    var gateDesc  = $('#gateDesc');
    var gateLink  = $('#gateLink');
    var gateToken = 0;
    var gateFlap = null;

    function ensureShot() {
      if (gateShot) { return gateShot; }
      gateShot = document.createElement('img');
      gateShot.loading = 'lazy';
      gateShot.decoding = 'async';
      gateScreen.insertBefore(gateShot, gateBlank);
      return gateShot;
    }

    PRODUCTS.forEach(function (p, i) {
      var li = document.createElement('li');
      var row = document.createElement(p.url ? 'a' : 'button');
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
        : '<span class="dep__dest dep__dest--none">' + (p.own ? 'aplicativo próprio' : 'plataforma de cliente') + '</span>';

      // vocabulário curto, como num quadro de verdade
      var status = p.url ? 'NO AR' : 'ATIVO';
      var what = p.what ? '<span class="dep__what">' + p.what + '</span>' : '';

      row.innerHTML =
        '<span class="dep__code">' + p.code + '</span>' +
        '<span class="dep__name">' + p.name + what + '</span>' +
        '<span class="dep__line">' + p.line + '</span>' +
        dest +
        '<span class="dep__status"><span class="lamp"></span>' +
          '<span class="sr-only">' + (p.url ? 'No ar' : 'Em operação') + '</span>' +
          '<span class="flapline" aria-hidden="true"></span>' +
        '</span>';

      statusLines.push(flapline($('.flapline', row), status, 'cell--xs', ALPHA));

      var select = function () {
        $$('.dep__row', rowsHost).forEach(function (r) { r.classList.remove('is-active'); });
        row.classList.add('is-active');
        showGate(p);
      };
      row.addEventListener('mouseenter', select);
      row.addEventListener('focus', select);

      // os quatro aplicativos não têm endereço público: o clique leva o
      // visitante ao portão em vez de não fazer nada
      if (!p.url) {
        row.addEventListener('click', function () {
          select();
          var gate = $('#gate');
          if (gate) {
            gate.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest' });
            gate.classList.remove('is-struck');
            void gate.offsetWidth;
            gate.classList.add('is-struck');
          }
        });
      }

      li.appendChild(row);
      rowsHost.appendChild(li);
    });

    function showGate(p) {
      if (!gateName) { return; }
      gateName.textContent = p.name;
      gateDesc.textContent = p.what || (p.url ? p.url.replace('https://', '') : p.line);
      gateWord.textContent = p.flap;
      if (gateFlapHost) {
        // remonta no tamanho exato do rótulo: sem folhas vazias sobrando
        if (gateFlap && gateFlap.cells.length !== p.flap.length) { gateFlap.destroy(); gateFlap = null; }
        if (!gateFlap) { gateFlap = new Board(gateFlapHost, p.flap.length, 'cell--sm'); }
        gateFlap.show(p.flap, 26);
      }

      if (p.url) {
        gateLink.href = p.url;
        gateLink.hidden = false;
        gateLink.textContent = 'Abrir ' + p.url.replace('https://', '');
      } else {
        gateLink.hidden = true;
      }

      // tenta o print em qualquer extensão; sem nenhum, cai no fallback
      // tipográfico sem quebrar a página
      var exts = ['.png', '.jpg', '.jpeg', '.webp'];
      var token = ++gateToken;

      (function tryExt(i) {
        if (i >= exts.length) {
          if (token !== gateToken) { return; }
          if (gateShot) { gateShot.hidden = true; gateShot.removeAttribute('src'); gateShot.alt = ''; }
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
      var centreIo = new IntersectionObserver(function (entries) {
        if (!touchQuery.matches) { return; }
        entries.forEach(function (e) {
          if (!e.isIntersecting) { return; }
          var i = $$('.dep__row', rowsHost).indexOf(e.target);
          if (i < 0) { return; }
          $$('.dep__row', rowsHost).forEach(function (r) { r.classList.remove('is-active'); });
          e.target.classList.add('is-active');
          showGate(PRODUCTS[i]);
        });
      }, { rootMargin: '-45% 0px -45% 0px' });
      $$('.dep__row', rowsHost).forEach(function (r) { centreIo.observe(r); });
    }
  }

  /* =========================================================
     5. FAIXA DE ANOS — 2012 até hoje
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
     6. MANIFESTO EM FLAPS
     ========================================================= */
  var manifestLines = [];
  $$('#manifestRow dd[data-flap]').forEach(function (dd) {
    var text = dd.getAttribute('data-flap');
    var sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = text;
    var host = document.createElement('span');
    host.className = 'flapline';
    host.setAttribute('aria-hidden', 'true');
    dd.appendChild(sr);
    dd.appendChild(host);
    manifestLines.push(flapline(host, text, 'cell--sm', NUMS));
  });

  /* =========================================================
     7. REVEALS
     ========================================================= */
  var revealTargets = $$('.sec__head, .sec__h2, .sec__sub, .route__p, .strip, .manifest__row, .manifest__pending, .manifest__note, .form, .gate');
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  function markIn(el) { el.classList.add('is-in'); }

  function playLines(lines, stagger) {
    lines.forEach(function (l, i) {
      if (l.played) { return; }
      l.played = true;
      window.setTimeout(function () { l.board.show(l.text, 30); }, reduced ? 0 : i * stagger);
    });
  }

  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        markIn(e.target);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach(function (el) { io.observe(el); });

    // a cascata de estalos desce a tabela conforme ela entra
    var rowIo = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        var all = $$('.dep__row');
        var i = all.indexOf(e.target);
        window.setTimeout(function () { markIn(e.target); }, Math.max(0, i % 6) * 65);
        var line = statusLines[i];
        if (line && !line.played) {
          line.played = true;
          window.setTimeout(function () { line.board.show(line.text, 34); }, 220 + (i % 6) * 90);
        }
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
        playLines(manifestLines, 130);
        obs.unobserve(e.target);
      });
    }, { threshold: 0.4 });
    var mRow = $('#manifestRow');
    if (mRow) { mIo.observe(mRow); }
  } else {
    revealTargets.forEach(markIn);
    $$('.dep__row, .year').forEach(markIn);
    playLines(statusLines, 0);
    playLines(manifestLines, 0);
  }

  /* =========================================================
     8. TRILHO + MASTHEAD — um rAF só para toda a página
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
     9. FORMULÁRIO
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

    function fail(msg) {
      statusEl.textContent = msg;
      statusEl.className = 'form__status is-bad';
      if (label) { label.textContent = originalLabel; }
      submitBtn.disabled = false;
      form.classList.remove('is-sending');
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
        statusEl.textContent = 'Faltou preencher um campo.';
        statusEl.className = 'form__status is-bad';
        if (first) { first.focus(); }
        return;
      }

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
        .then(function (r) { return r.json().catch(function () { return null; }); })
        .then(function (data) {
          // o FormSubmit responde 200 mesmo quando recusa o envio: o que
          // vale é o campo `success` do corpo, não o status HTTP
          var ok = data && (data.success === true || data.success === 'true');
          if (!ok) {
            var why = (data && data.message) ? String(data.message) : '';
            throw new Error(why || 'envio recusado');
          }
          form.reset();
          statusEl.textContent = 'Ordem recebida. Respondemos de contato@simplix.digital.';
          statusEl.className = 'form__status is-ok';
          if (label) { label.textContent = 'Enviado'; }
          form.classList.remove('is-sending');
          window.setTimeout(function () {
            if (label && label.textContent === 'Enviado') { label.textContent = originalLabel; }
            submitBtn.disabled = false;
          }, 4000);
        })
        .catch(function () {
          fail('Não consegui enviar. Escreva direto para contato@simplix.digital.');
        });
    });
  }
})();

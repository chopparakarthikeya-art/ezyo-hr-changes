/* EZYO front-end: navigation, mega menus, mobile drawer, animations, AI assistant, AI Solution Finder, lead forms. */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var STATIC = window.EZYO_STATIC; // set only in the static preview build (no Node backend)
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var link = function (u) { return STATIC && window.EZYO_LINK ? window.EZYO_LINK(u) : u; };

  function api(path, body) {
    if (STATIC) return Promise.reject(new Error('static'));
    return fetch('/api' + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw Object.assign(new Error(j.error || 'Request failed'), { data: j }); return j; }); });
  }
  var _data;
  function localData() {
    if (_data) return Promise.resolve(_data);
    var url = STATIC ? STATIC + 'data/ezyo-data.json' : '/api/content';
    return fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      _data = d;
      if (!d.kb) return fetch(STATIC ? STATIC + 'data/kb.json' : '/api/kb').then(function (r) { return r.json(); }).then(function (kb) { _data.kb = kb; return _data; });
      return d;
    });
  }

  /* ---- Header ---- */
  var header = $('#header');
  var onScroll = function () { header && header.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Touch / keyboard support for dropdowns (hover works on desktop via CSS)
  $$('.nav-item').forEach(function (item) {
    var trigger = item.querySelector('.nav-link[aria-haspopup]');
    if (!trigger) return;
    trigger.addEventListener('click', function (e) {
      if (window.matchMedia('(hover: none)').matches && !item.classList.contains('open')) {
        e.preventDefault(); $$('.nav-item.open').forEach(function (o) { o.classList.remove('open'); }); item.classList.add('open');
      }
    });
    item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { item.classList.remove('open'); trigger.focus(); trigger.blur(); } });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav-item')) $$('.nav-item.open').forEach(function (o) { o.classList.remove('open'); }); });

  /* ---- Mobile drawer ---- */
  var drawer = $('#drawer'), burger = $('#burger');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('open', open); drawer.setAttribute('aria-hidden', !open);
    burger && burger.setAttribute('aria-expanded', open); document.body.classList.toggle('locked', open);
  }
  burger && burger.addEventListener('click', function () { setDrawer(true); });
  $$('[data-close]', drawer).forEach(function (b) { b.addEventListener('click', function () { setDrawer(false); }); });
  $$('.drawer a').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
  $$('.m-acc > button').forEach(function (b) {
    b.addEventListener('click', function () { var p = b.parentElement, o = !p.classList.contains('open'); p.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setDrawer(false); setChat(false); } });

  /* ---- Reveal + counters ---- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
    var co = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return; co.unobserve(e.target);
        var el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
        (function tick(t) { var k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(tick); })(t0);
      });
    }, { threshold: 0.5 });
    $$('[data-count]').forEach(function (el) { co.observe(el); });
  } else $$('.reveal').forEach(function (el) { el.classList.add('in'); });

  /* ---- Hero live agent feed ---- */
  var feed = $('#feed');
  if (feed) {
    var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>';
    var ev = [['WhatsApp AI Employee', 'Answered pricing query · Telugu'], ['AI Receptionist', 'Booked a 4:30 PM appointment'], ['AI Accountant Assistant', 'Processed 18 invoices'],
      ['AI Sales Agent', 'Follow-ups sent to 42 leads'], ['AI Inventory Manager', 'Reorder flagged: SKU-2291'], ['AI Reporting Assistant', 'Daily brief sent to owner'],
      ['AI Appointment System', '3 reminders · 1 reschedule'], ['AI HR Assistant', 'Shortlisted 6 of 120 CVs'], ['AI Customer Support', 'Resolved “where is my order?”']];
    var n = 0;
    var push = function () {
      var e = ev[n++ % ev.length], li = document.createElement('li');
      li.innerHTML = '<span class="fi">' + ICON + '</span><div><b>' + e[0] + '</b><span>' + e[1] + '</span></div><time>just now</time>';
      feed.insertBefore(li, feed.firstChild);
      $$('li', feed).forEach(function (c, k) { if (k) c.querySelector('time').textContent = (k * 3) + 's ago'; });
      while (feed.children.length > 5) feed.removeChild(feed.lastChild);
    };
    for (var k = 0; k < 5; k++) push();
    if (!reduce) setInterval(push, 2800);
  }

  /* ---- Report tabs ---- */
  $$('.rep-tabs').forEach(function (list) {
    var tabs = $$('[role=tab]', list);
    function select(t) {
      tabs.forEach(function (x) { x.setAttribute('aria-selected', x === t); x.tabIndex = x === t ? 0 : -1; });
      var shell = list.parentElement; $$('.rep', shell).forEach(function (r) { r.classList.toggle('active', r.id === t.dataset.tab); });
    }
    tabs.forEach(function (t, i) {
      t.tabIndex = i ? -1 : 0;
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) { e.preventDefault(); var nx = tabs[(i + d + tabs.length) % tabs.length]; nx.focus(); select(nx); }
      });
    });
  });

  /* ---- AI Solution Finder ---- */
  var finder = $('#finderForm'), out = $('#finderResult');
  if (finder && out) finder.addEventListener('submit', function (e) {
    e.preventDefault();
    var fd = new FormData(finder);
    var body = { industry: fd.get('industry'), challenges: fd.getAll('challenges'), teamSize: fd.get('teamSize'), hoursPerWeek: fd.get('hoursPerWeek') };
    out.innerHTML = '<div class="empty"><span class="typing"><i></i><i></i><i></i></span><p>Analysing your business…</p></div>';
    api('/ai/recommend', body).catch(function () { return localData().then(function (d) { return window.EzyoAI.recommend(body, d); }); })
      .then(function (r) {
        out.innerHTML =
          '<span class="kicker">Your AI plan' + (r.industry ? ' · ' + esc(r.industry.name) : '') + '</span>' +
          '<p class="big-num" style="margin-top:.8rem">~' + r.estimate.hoursSavedPerMonth + ' hrs</p><p style="font-weight:700;color:var(--navy)">estimated time saved per month (≈ ' + r.estimate.fteEquivalent + ' full-time staff)</p>' +
          '<p class="label">Recommended AI employees</p><div class="rec-list">' + r.products.map(function (p) { return '<a href="' + link(p.url) + '"><span>' + esc(p.name) + '<small>' + esc(p.does || '') + '</small></span><span aria-hidden="true">→</span></a>'; }).join('') + '</div>' +
          '<p class="label">Your 90-day plan</p><ul class="plan">' + r.plan.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' +
          '<p class="tiny">' + esc(r.estimate.assumptions) + '</p>' +
          '<div class="flex-btns mt-1"><a class="btn btn-primary btn-sm" href="' + link('/contact') + '">Book a free AI audit</a><a class="btn btn-outline btn-sm" href="' + link(r.reportUrl) + '">Read the industry report</a></div>';
        try { sessionStorage.setItem('ezyoFinder', JSON.stringify({ input: body, result: r })); } catch (x) {}
      }).catch(function () { out.innerHTML = '<div class="empty"><p>Something went wrong. Please try again.</p></div>'; });
  });

  /* ---- Lead forms ---- */
  $$('.lead-form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = $('.form-msg', f), btn = $('button[type=submit]', f), fd = new FormData(f), body = {};
      fd.forEach(function (v, k) { body[k] = v; });
      body.source = f.dataset.source || 'contact';
      try { var fz = JSON.parse(sessionStorage.getItem('ezyoFinder') || 'null'); if (fz) body.finder = fz; } catch (x) {}
      msg.className = 'form-msg';
      if (!body.name || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email || '')) { msg.className = 'form-msg err'; msg.textContent = 'Please enter your name and a valid email.'; return; }
      if (window.EZYO_STATIC_SITE) { // static hosting: hand the enquiry to the visitor's email app
        var lines = ['Name: ' + body.name, 'Email: ' + body.email, 'Company: ' + (body.company || ''), 'Phone: ' + (body.phone || ''), 'Interest: ' + (body.interest || ''), '', body.message || ''];
        msg.className = 'form-msg ok';
        msg.textContent = 'Your email app should open with your request filled in — please press Send there. If it doesn\'t open, email info@ezyglob.com.';
        location.href = 'mailto:info@ezyglob.com?subject=' + encodeURIComponent('EZYO enquiry — ' + (body.interest || 'AI audit')) + '&body=' + encodeURIComponent(lines.join('\n'));
        return;
      }
      btn.disabled = true; btn.textContent = 'Sending…';
      api('/leads', body).then(function () {
        msg.className = 'form-msg ok'; msg.textContent = 'Thank you! Your request has been received — our team will reply within one business day.'; f.reset();
      }).catch(function (err) {
        msg.className = 'form-msg err';
        msg.textContent = STATIC ? 'This is a preview without the server, so the form was not sent. Please email info@ezyglob.com.' : (err.message || 'Could not send. Please email info@ezyglob.com.');
      }).then(function () { btn.disabled = false; btn.textContent = 'Request my free AI audit →'; });
    });
  });

  /* ---- AI assistant ---- */
  var chat = $('#chat'), fab = $('#chatFab'), body = $('#chatBody'), form = $('#chatForm'), input = $('#chatInput'), sugg = $('#chatSugg');
  var history = [], greeted = false, PAGE = document.body.getAttribute('data-page') || location.pathname;
  function setChat(open) {
    if (!chat) return;
    chat.classList.toggle('open', open); fab.setAttribute('aria-expanded', open);
    if (open) { if (!greeted) { greet(); greeted = true; } setTimeout(function () { input.focus(); }, 150); }
  }
  function bubble(text, who, sources) {
    var d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text;
    if (sources && sources.length) {
      var s = document.createElement('div'); s.className = 'src';
      sources.slice(0, 3).forEach(function (x) { var a = document.createElement('a'); a.href = link(x.url); a.textContent = x.title; s.appendChild(a); });
      d.appendChild(s);
    }
    body.appendChild(d); body.scrollTop = body.scrollHeight; return d;
  }
  function suggestions(list) {
    sugg.innerHTML = '';
    (list || []).forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = function () { send(q); }; sugg.appendChild(b); });
  }
  function greet() {
    bubble(chat.dataset.greet || 'Hi! I\'m the EZYO AI assistant. Ask me which AI solution fits your business, how pricing works, or about staffing and EdTech.', 'bot');
    var sg; try { sg = JSON.parse(chat.dataset.suggest || 'null'); } catch (x) {}
    suggestions(sg || ['Which AI product suits a clinic?', 'How does pricing work?', 'Do you support regional languages?', 'Tell me about staffing']);
  }
  function send(q) {
    q = String(q || '').trim(); if (!q) return;
    bubble(q, 'me'); suggestions([]); input.value = '';
    var t = bubble('', 'bot'); t.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    api('/ai/chat', { message: q, history: history, page: PAGE }).catch(function () {
      return localData().then(function (d) { return window.EzyoAI.answer(q, d.kb, PAGE); });
    }).then(function (r) {
      t.remove(); bubble(r.reply, 'bot', r.sources); suggestions(r.suggestions);
      history.push({ role: 'user', content: q }, { role: 'assistant', content: r.reply }); history = history.slice(-10);
    }).catch(function () { t.remove(); bubble('Sorry — I could not answer right now. Please email info@ezyglob.com.', 'bot'); });
  }
  if (chat) {
    fab.addEventListener('click', function () { setChat(!chat.classList.contains('open')); });
    $('#chatClose').addEventListener('click', function () { setChat(false); });
    form.addEventListener('submit', function (e) { e.preventDefault(); send(input.value); });
    $$('[data-open-chat]').forEach(function (b) { b.addEventListener('click', function () { setChat(true); }); });
  }
})();

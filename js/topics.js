/* Header Topics + Search menu, current-page highlight and breadcrumbs. One file for every page. No tracking, no external requests. */
(function () {
  var s = document.currentScript || document.querySelector('script[src*="topics.js"]');
  var P = (s && s.getAttribute('src') || 'js/topics.js').replace(/js\/topics\.js.*$/, '');
  var G = [
    ['Counting and Cardinality', [['k-m-01', 'Count Objects to 10'], ['k-m-02', 'Numbers 0 to 10: know and write them'], ['k-m-04', 'Count On and One More'], ['k-m-07', 'More, Less, Equal'], ['k-m-08', 'Compare and Order Numbers']]],
    ['Adding and Subtracting', [['k-m-09', 'What Is Adding?'], ['k-m-10', 'Adding Within 5 and 10'], ['k-m-11', 'Addition Stories'], ['k-m-12', 'Number Bonds'], ['k-m-13', 'What Is Subtracting?'], ['k-m-14', 'Subtracting Within 5 and 10'], ['k-m-15', 'Subtraction Stories']]],
    ['Teen Numbers and Place Value', [['k-m-03', 'Numbers 11 to 20'], ['k-m-17', 'Tens and Ones: teen numbers']]],
    ['Measurement and Data', [['k-m-18', 'Long, Short, Tall'], ['k-m-19', 'Weight and Capacity'], ['k-m-20', 'Measure It'], ['k-m-21', 'Sorting and Counting Groups'], ['k-m-22', 'Graphs: Picture and Bar']]],
    ['Shapes and Geometry', [['k-m-23', 'Flat Shapes'], ['k-m-24', 'Solid Shapes'], ['k-m-25', 'Where Is It? Position words'], ['k-m-26', 'Compare, Build and Join Shapes']]]
  ];
  var EXTRA = [
    ['🧩 Math Board', P + 'tools/workspace.html'],
    ['🧮 Teaching Tools', P + 'tools/'],
    ['📌 Anchor Charts', 'https://www.firststepreading.com/curriculum/anchor-charts/'],
    ['🎮 Games and Quizzes', P + 'quiz.html'],
    ['🎬 Videos', P + 'index.html#kindergarten'],
    ['🧰 Teacher Kit (all topics)', P + 'teacher-kit.html'],
    ['📄 Worksheets', P + 'worksheets.html']
  ];
  var TRY = ['add', '10 frames', 'money', 'shapes', 'worksheet'];
  function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var here = /\/(games|tools)\/[^\/]+$/.test(location.pathname) ? location.pathname.replace(/^.*\/(games|tools)\//, '$1/') : (location.pathname.replace(/^.*\//, '') || 'index.html');
  if (/\/tools\/?$/.test(location.pathname)) here = 'tools/index.html';
  function loadIndex(cb) {
    if (window.FSM_INDEX) return cb();
    var x = document.createElement('script'); x.src = P + 'js/search-index.js?v=6'; x.onload = cb; document.head.appendChild(x);
  }
  function build() {
    if (document.getElementById('topicsBtn')) return;
    var css = document.createElement('style');
    css.textContent =
      '.tp-btn{flex:none;white-space:nowrap;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;margin-left:12px;border-radius:50px;background:#1e6edc;color:#fff;font-family:"Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;font-weight:700;font-size:1rem;border:3px solid #0f1e64;box-shadow:0 3px 0 #0f1e64;cursor:pointer;touch-action:manipulation}' +
      '.tp-btn:hover,.tp-btn[aria-expanded=true]{background:#164f95}.tp-btn:focus-visible{outline:3px solid #ffe228;outline-offset:2px}' +
      '.tp-panel{position:fixed;z-index:10000;background:#fff;border:4px solid #0f1e64;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:8px 10px 12px;overflow-y:auto;font-family:"Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;box-sizing:border-box;width:380px;max-width:calc(100vw - 16px)}' +
      '.tp-panel[hidden]{display:none}.tp-panel h3{margin:10px 6px 2px;font-size:.85rem;color:#164f95;text-transform:uppercase;letter-spacing:.04em}' +
      '.tp-panel a{display:flex;align-items:center;min-height:44px;padding:4px 12px;border-radius:12px;color:#0f1e64;text-decoration:none;font-weight:700;font-size:1.02rem}' +
      '.tp-panel a:hover,.tp-panel a:focus-visible{background:#ffe9a8;outline:none}.tp-panel a[aria-current]{background:#dbe7ff;box-shadow:inset 4px 0 0 #1e6edc}.tp-panel .ex{border-bottom:2px solid #dbe7ff;margin-bottom:6px;padding-bottom:6px}' +
      '.tp-search{display:flex;gap:6px;margin:2px 0 6px}.tp-search input{flex:1;min-width:0;min-height:48px;box-sizing:border-box;border:3px solid #1e6edc;border-radius:14px;padding:0 12px;font:700 1.05rem "Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;color:#0f1e64}' +
      '.tp-try{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 4px;font-size:.9rem;color:#33427a}.tp-try button{min-height:36px;border:2px solid #1e6edc;background:#eaf3ff;color:#164f95;border-radius:50px;padding:0 12px;font:700 .95rem "Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;cursor:pointer}' +
      '.tp-res a small{display:block;font-weight:400;color:#55618a;font-size:.8rem}.tp-res .none{padding:10px 12px;color:#33427a}' +
      '.crumbs{max-width:1100px;margin:0 auto;padding:8px 14px;font:700 .95rem "Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;color:#33427a}.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:2px 6px;align-items:center}' +
      '.crumbs li+li:before{content:"\\203A";margin-right:6px;color:#8a97c0}.crumbs a{color:#164f95;text-decoration:none;display:inline-flex;align-items:center;min-height:32px}.crumbs a:hover{text-decoration:underline}.crumbs [aria-current]{color:#0f1e64}' +
      '@media(min-width:769px) and (max-width:1250px){.tp-btn{margin-left:6px;padding:0 11px;font-size:.88rem}.tp-btn~.fsr-btn{margin-left:6px!important;padding:0 11px!important;font-size:.86rem!important}.header-inner .nav-link{padding-left:6px!important;padding-right:6px!important;font-size:.9rem!important}.header-inner .nav-link[href*="firststepreading.com"]{display:none!important}}' +
      '@media(min-width:769px) and (max-width:980px){.main-nav .btn{display:none!important}}' +
      '@media(max-width:768px){.tp-btn{margin-left:auto!important;padding:0 10px;font-size:.84rem;min-height:40px;border-width:2px;box-shadow:0 2px 0 #0f1e64}.tp-btn~.fsr-btn{margin-left:6px!important;padding:0 9px!important;font-size:.78rem!important}.hamburger{order:9;margin-left:6px!important}.header-inner{gap:0}.tp-panel a{min-height:48px}.crumbs{padding:6px 12px;font-size:.9rem}.crumbs a{min-height:40px}}';
    document.head.appendChild(css);
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'topicsBtn'; b.className = 'tp-btn';
    b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'topicsPanel');
    b.innerHTML = '🔍 Topics ▾';
    b.setAttribute('aria-label', 'Topics and search');
    var lists = '<div id="tpLists"><div class="ex">' + EXTRA.map(function (x) { return '<a href="' + x[1] + '">' + e(x[0]) + '</a>'; }).join('') + '</div>';
    G.forEach(function (g) {
      lists += '<h3>' + e(g[0]) + '</h3>' + g[1].map(function (u) { return '<a data-u="' + u[0] + '" href="' + P + 'teacher-kit.html#' + u[0] + '">' + e(u[1]) + '</a>'; }).join('');
    });
    lists += '</div>';
    var top = '<form class="tp-search" role="search" onsubmit="return false"><input id="tpQ" type="search" autocomplete="off" placeholder="Search: add, 10 frames, money" aria-label="Search the site"></form>' +
      '<div class="tp-try" id="tpTry"><span>Try:</span>' + TRY.map(function (t) { return '<button type="button" data-q="' + e(t) + '">' + e(t) + '</button>'; }).join('') + '</div><div class="tp-res" id="tpRes" role="region" aria-live="polite" hidden></div>';
    var pn = document.createElement('div');
    pn.id = 'topicsPanel'; pn.className = 'tp-panel'; pn.hidden = true; pn.setAttribute('role', 'navigation'); pn.setAttribute('aria-label', 'Math topics and search');
    pn.innerHTML = top + lists;
    var fsr = document.querySelector('header .fsr-btn');
    var host = document.querySelector('header .header-inner') || document.querySelector('header');
    if (!host) return;
    var shellS = document.querySelector('.fsm-top .kv-srch');
    if (shellS) { b = shellS; b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false'); }
    else if (fsr && fsr.parentNode) fsr.parentNode.insertBefore(b, fsr); else host.appendChild(b);
    document.body.appendChild(pn);
    var q = pn.querySelector('#tpQ'), res = pn.querySelector('#tpRes'), ls = pn.querySelector('#tpLists');
    function mark() {
      var u = window.FSM_UNITS && FSM_UNITS['games/' + here.replace(/^games\//, '')] || window.FSM_UNITS && FSM_UNITS[here];
      var hash = (location.hash || '').slice(1), id = hash.indexOf('k-m-') === 0 ? hash : (u && u[0]);
      [].forEach.call(pn.querySelectorAll('a[data-u]'), function (a) { if (a.getAttribute('data-u') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
      [].forEach.call(pn.querySelectorAll('.ex a'), function (a) {
        var h = a.getAttribute('href').replace(P, '');
        if (h === here || (h === 'tools/' && here.indexOf('tools/') === 0) || (h === 'teacher-kit.html' && here === 'teacher-kit.html' && !id)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    }
    function search(t) {
      t = (t || '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').trim();
      if (!t) { res.hidden = true; ls.hidden = false; return; }
      ls.hidden = true; res.hidden = false;
      var w = t.split(/\s+/).map(function (x) { return x.replace(/^(\d+)$/, '$1'); });
      var syn = { '10 frames': 'ten frames', 'tenframes': 'ten frames', 'plus': 'add', 'minus': 'subtract', 'taking away': 'subtract', 'print': 'worksheet', 'worksheets': 'worksheet', 'pdf': 'worksheet' };
      if (syn[t]) w = w.concat(syn[t].split(' '));
      var out = [];
      FSM_INDEX.forEach(function (r) {
        var hay = (r[0] + ' ' + r[2]).toLowerCase(), sc = 0;
        w.forEach(function (x) { if (hay.indexOf(x) > -1) sc += (r[0].toLowerCase().indexOf(x) > -1 ? 3 : 1); else if (x.length > 3 && hay.indexOf(x.replace(/s$|ing$/, '')) > -1) sc += 1; });
        if (sc >= Math.min(w.length, 2)) out.push([sc + (r[3] === 'Topic' ? 2 : r[3] === 'Tool' ? 4 : 0) + (r[0].toLowerCase().indexOf(t) > -1 ? 3 : 0), r]);
      });
      out.sort(function (a, c) { return c[0] - a[0]; });
      res.innerHTML = out.length ? out.slice(0, 12).map(function (o) {
        var r = o[1], url = /^(https?:|teacher-kit|index|tools|games|worksheets|math-tools|quiz|about)/.test(r[1]) && !/^https?:/.test(r[1]) ? P + r[1] : r[1];
        return '<a href="' + e(url) + '">' + e(r[0]) + '<small>' + e(r[3]) + '</small></a>';
      }).join('') : '<div class="none">Nothing found. Try: add, 10 frames, money, shapes or worksheet.</div>';
    }
    function place() {
      var r = b.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = Math.min(380, vw - 16);
      var left = Math.max(8, Math.min(r.left, vw - w - 8));
      pn.style.left = left + 'px'; pn.style.top = Math.round(r.bottom + 8) + 'px';
      pn.style.maxHeight = Math.max(200, window.innerHeight - r.bottom - 20) + 'px';
    }
    function open(o) {
      pn.hidden = !o; b.setAttribute('aria-expanded', o ? 'true' : 'false');
      if (o) { loadIndex(function () { mark(); }); place(); }
    }
    b.addEventListener('click', function (ev) { ev.preventDefault(); ev.stopPropagation(); open(pn.hidden); });
    q.addEventListener('input', function () { loadIndex(function () { search(q.value); }); });
    pn.querySelector('#tpTry').addEventListener('click', function (ev) { var d = ev.target.getAttribute && ev.target.getAttribute('data-q'); if (d) { q.value = d; loadIndex(function () { search(d); }); q.focus(); } });
    document.addEventListener('click', function (ev) { if (!pn.hidden && !pn.contains(ev.target)) open(false); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !pn.hidden) { open(false); b.focus(); } });
    window.addEventListener('resize', function () { if (!pn.hidden) place(); });
    window.addEventListener('scroll', function () { if (!pn.hidden) place(); }, { passive: true });
    window.addEventListener('hashchange', mark);
    crumbs();
  }
  function crumbs() {
    if (document.querySelector('.crumbs') || here === 'index.html' || here === '404.html') return;
    loadIndex(function () {
      var hd = document.querySelector('header'); if (!hd) return;
      var t = (document.querySelector('h1') || {}).textContent || document.title.split(/\s[|–-]\s/)[0];
      t = t.replace(/\s+/g, ' ').trim();
      var u = window.FSM_UNITS && FSM_UNITS[here], trail = [['Home', P + 'index.html']];
      if (u && u[0] === 'tools') { if (here !== 'tools/index.html') trail.push(['Teaching Tools', P + 'tools/']); }
      else if (u) { trail.push([u[2], P + 'teacher-kit.html']); trail.push([u[1], P + 'teacher-kit.html#' + u[0]]); }
      else if (here !== 'teacher-kit.html') trail.push(['Teacher Kit', P + 'teacher-kit.html']);
      trail.push([t.length > 60 ? t.slice(0, 57) + '...' : t, null]);
      var n = document.createElement('nav'); n.className = 'crumbs'; n.setAttribute('aria-label', 'You are here');
      n.innerHTML = '<ol>' + trail.map(function (c) { return '<li>' + (c[1] ? '<a href="' + c[1] + '">' + e(c[0]) + '</a>' : '<span aria-current="page">' + e(c[0]) + '</span>') + '</li>'; }).join('') + '</ol>';
      var tb = document.querySelector('.ttbar'); if (tb) tb.parentNode.insertBefore(n, tb.nextSibling); else hd.parentNode.insertBefore(n, hd.nextSibling);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

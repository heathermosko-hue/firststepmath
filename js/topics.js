/* Topics drop-down for the site header (tap or keyboard; works on every page). */
(function () {
  var s = document.currentScript || document.querySelector('script[src$="topics.js"]');
  var P = (s && s.getAttribute('src') || 'js/topics.js').replace('js/topics.js', '');
  var G = [
    ['Counting and Cardinality', [['k-m-01', 'Count Objects to 10'], ['k-m-02', 'Numbers 0 to 10: know and write them'], ['k-m-04', 'Count On and One More'], ['k-m-07', 'More, Less, Equal'], ['k-m-08', 'Compare and Order Numbers']]],
    ['Adding and Subtracting', [['k-m-09', 'What Is Adding?'], ['k-m-10', 'Adding Within 5 and 10'], ['k-m-11', 'Addition Stories'], ['k-m-12', 'Number Bonds'], ['k-m-13', 'What Is Subtracting?'], ['k-m-14', 'Subtracting Within 5 and 10'], ['k-m-15', 'Subtraction Stories']]],
    ['Teen Numbers and Place Value', [['k-m-03', 'Numbers 11 to 20'], ['k-m-17', 'Tens and Ones: teen numbers']]],
    ['Measurement and Data', [['k-m-18', 'Long, Short, Tall'], ['k-m-19', 'Weight and Capacity'], ['k-m-20', 'Measure It'], ['k-m-21', 'Sorting and Counting Groups'], ['k-m-22', 'Graphs: Picture and Bar']]],
    ['Shapes and Geometry', [['k-m-23', 'Flat Shapes'], ['k-m-24', 'Solid Shapes'], ['k-m-25', 'Where Is It? Position words'], ['k-m-26', 'Compare, Build and Join Shapes']]]
  ];
  var EXTRA = [
    ['🧮 Teaching Tools', P + 'tools/'],
    ['📌 Anchor Charts', 'https://www.firststepreading.com/curriculum/anchor-charts/'],
    ['🎮 Games and Quizzes', P + 'quiz.html'],
    ['🎬 Videos', P + 'index.html#kindergarten'],
    ['🧰 Teacher Kit (all topics)', P + 'teacher-kit.html'],
    ['📄 Worksheets', P + 'worksheets.html']
  ];
  function e(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function build() {
    if (document.getElementById('topicsBtn')) return;
    var css = document.createElement('style');
    css.textContent =
      '.tp-btn{flex:none;white-space:nowrap;display:inline-flex;align-items:center;min-height:44px;padding:0 16px;margin-left:12px;border-radius:50px;background:#1e6edc;color:#fff;font-family:"Comic Sans MS","Comic Sans",Chalkboard SE,cursive;font-weight:700;font-size:1rem;border:3px solid #0f1e64;box-shadow:0 3px 0 #0f1e64;cursor:pointer;touch-action:manipulation}' +
      '.tp-btn:hover,.tp-btn[aria-expanded=true]{background:#164f95}.tp-btn:focus-visible{outline:3px solid #ffe228;outline-offset:2px}' +
      '.tp-panel{position:fixed;z-index:10000;background:#fff;border:4px solid #0f1e64;border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:8px 10px 12px;overflow-y:auto;font-family:"Comic Sans MS","Comic Sans",Chalkboard SE,cursive;box-sizing:border-box;width:380px;max-width:calc(100vw - 16px)}' +
      '.tp-panel[hidden]{display:none}.tp-panel h3{margin:10px 6px 2px;font-size:.85rem;color:#164f95;text-transform:uppercase;letter-spacing:.04em}' +
      '.tp-panel a{display:flex;align-items:center;min-height:44px;padding:4px 12px;border-radius:12px;color:#0f1e64;text-decoration:none;font-weight:700;font-size:1.02rem}' +
      '.tp-panel a:hover,.tp-panel a:focus-visible{background:#ffe9a8;outline:none}.tp-panel .ex{border-bottom:2px solid #dbe7ff;margin-bottom:6px;padding-bottom:6px}' +
      '@media(min-width:769px) and (max-width:1250px){.tp-btn{margin-left:6px;padding:0 11px;font-size:.88rem}.tp-btn~.fsr-btn{margin-left:6px!important;padding:0 11px!important;font-size:.86rem!important}.header-inner .nav-link{padding-left:6px!important;padding-right:6px!important;font-size:.9rem!important}.header-inner .nav-link[href*="firststepreading.com"]{display:none!important}}' +
      '@media(min-width:769px) and (max-width:980px){.main-nav .btn{display:none!important}}' +
      '@media(max-width:768px){.tp-btn{margin-left:auto!important;padding:0 10px;font-size:.84rem;min-height:40px;border-width:2px;box-shadow:0 2px 0 #0f1e64}.tp-btn~.fsr-btn{margin-left:6px!important;padding:0 9px!important;font-size:.78rem!important}.hamburger{order:9;margin-left:6px!important}.header-inner{gap:0}.tp-panel a{min-height:48px}}';
    document.head.appendChild(css);
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'topicsBtn'; b.className = 'tp-btn';
    b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'topicsPanel');
    b.innerHTML = '📚 Topics ▾';
    var h = '<div class="ex">' + EXTRA.map(function (x) { return '<a href="' + x[1] + '">' + e(x[0]) + '</a>'; }).join('') + '</div>';
    G.forEach(function (g) {
      h += '<h3>' + e(g[0]) + '</h3>' + g[1].map(function (u) { return '<a href="' + P + 'teacher-kit.html#' + u[0] + '">' + e(u[1]) + '</a>'; }).join('');
    });
    var pn = document.createElement('div');
    pn.id = 'topicsPanel'; pn.className = 'tp-panel'; pn.hidden = true; pn.setAttribute('role', 'navigation'); pn.setAttribute('aria-label', 'Math topics');
    pn.innerHTML = h;
    var fsr = document.querySelector('header .fsr-btn');
    var host = document.querySelector('header .header-inner') || document.querySelector('header');
    if (!host) return;
    if (fsr && fsr.parentNode) fsr.parentNode.insertBefore(b, fsr); else host.appendChild(b);
    document.body.appendChild(pn);
    function place() {
      var r = b.getBoundingClientRect(), vw = document.documentElement.clientWidth, w = Math.min(380, vw - 16);
      var left = Math.max(8, Math.min(r.left, vw - w - 8));
      pn.style.left = left + 'px'; pn.style.top = Math.round(r.bottom + 8) + 'px';
      pn.style.maxHeight = Math.max(200, window.innerHeight - r.bottom - 20) + 'px';
    }
    function open(o) {
      pn.hidden = !o; b.setAttribute('aria-expanded', o ? 'true' : 'false');
      if (o) { place(); var a = pn.querySelector('a'); }
    }
    b.addEventListener('click', function (ev) { ev.stopPropagation(); open(pn.hidden); });
    document.addEventListener('click', function (ev) { if (!pn.hidden && !pn.contains(ev.target)) open(false); });
    document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !pn.hidden) { open(false); b.focus(); } });
    window.addEventListener('resize', function () { if (!pn.hidden) place(); });
    window.addEventListener('scroll', function () { if (!pn.hidden) place(); }, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();

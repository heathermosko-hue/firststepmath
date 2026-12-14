/* FirstStepMath: ChatGPT-written kindergarten quizzes, standards-reviewed (14 Dec 2026).
   Loaded after questions-k.js; each def() replaces that topic's earlier set. Pictures are code-drawn SVG (exact counts) plus img/quiz art. */
(function () {
  var K = QUESTIONS.kindergarten, F = 'font-family="Comic Sans MS, Comic Neue, sans-serif" font-weight="700"';
  var COL = { red: '#e03a3a', blue: '#2f6fe0', green: '#2fa84f', yellow: '#f2c31a', purple: '#8a4fd0', orange: '#f28a1a', pink: '#e0507a', gray: '#8a97c0' };
  function svg(w, h, inner) { return { type: 'svg', html: '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" style="max-width:100%;height:auto" role="img">' + inner + '</svg>' }; }
  function t(x, y, s, size, fill, a) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="' + (size || 16) + '" fill="' + (fill || '#0f1e64') + '" ' + F + '>' + s + '</text>'; }
  function Q(q, visual, correct, wrongs, std) {
    var ans = [String(correct)], i; for (i = 0; i < wrongs.length; i++) if (ans.indexOf(String(wrongs[i])) < 0) ans.push(String(wrongs[i]));
    return { q: q, visual: visual, answers: ans, correct: String(correct), standard: std };
  }
  function def(id, title, std, qs) { K[id] = { title: title, icon: '', difficulty: 1, standard: std, questions: qs }; }
  var UNIT = 30; /* one block = 30 px */
  /* bar-like object: crayon/pencil/ribbon/stick, length in blocks (or px), at x,y */
  function obj(kind, x, y, len, col) {
    var w = len * UNIT, c = COL[col], s = '';
    if (kind === 'ribbon') s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="16" rx="3" fill="' + c + '"/><path d="M' + x + ' ' + y + 'l-8 8 8 8z M' + (x + w) + ' ' + y + 'l8 8 -8 8z" fill="' + c + '"/>';
    else if (kind === 'stick') s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="14" rx="7" fill="' + c + '" stroke="#5a3a1a" stroke-width="2"/>';
    else if (kind === 'pencil') s += '<rect x="' + x + '" y="' + y + '" width="' + (w - 18) + '" height="18" fill="' + c + '"/><polygon points="' + (x + w - 18) + ',' + y + ' ' + (x + w) + ',' + (y + 9) + ' ' + (x + w - 18) + ',' + (y + 18) + '" fill="#f1d4a3"/><polygon points="' + (x + w - 6) + ',' + (y + 6) + ' ' + (x + w) + ',' + (y + 9) + ' ' + (x + w - 6) + ',' + (y + 12) + '" fill="#333"/>';
    else s += '<rect x="' + x + '" y="' + y + '" width="' + (w - 12) + '" height="18" fill="' + c + '"/><polygon points="' + (x + w - 12) + ',' + y + ' ' + (x + w) + ',' + (y + 9) + ' ' + (x + w - 12) + ',' + (y + 18) + '" fill="' + c + '"/>';
    return s;
  }
  function blocks(x, y, n, gap, over) { var s = '', i, step = UNIT + (gap || 0) - (over || 0); for (i = 0; i < n; i++) s += '<rect x="' + (x + i * step) + '" y="' + y + '" width="' + UNIT + '" height="22" fill="#9ccaf6" stroke="#2f6fe0" stroke-width="2"/>'; return s; }
  function clips(x, y, n) { var s = '', i; for (i = 0; i < n; i++) s += '<rect x="' + (x + i * UNIT + 2) + '" y="' + y + '" width="' + (UNIT - 4) + '" height="14" rx="7" fill="none" stroke="#7a869c" stroke-width="3"/>'; return s; }
  function pair(kindA, lenA, colA, kindB, lenB, colB, withBlocks) {
    var W = 360, s = '', yA = 16, yB = 66;
    s += obj(kindA, 20, yA, lenA, colA) + obj(kindB, 20, yB, lenB, colB);
    if (withBlocks) s += blocks(20, yA + 24, lenA) + blocks(20, yB + 24, lenB);
    return svg(W, 120, s + '<line x1="20" y1="4" x2="20" y2="116" stroke="#cfd8ee" stroke-width="2" stroke-dasharray="4 4"/>');
  }
  function row(kind, len, col, unitKind, label) {
    var s = obj(kind, 20, 10, len, col);
    s += unitKind === 'clip' ? clips(20, 36, len) : blocks(20, 36, len);
    return svg(Math.max(240, len * UNIT + 60), 74, s);
  }
  function balance(heavyLeft, imgL, imgR) {
    var dy = heavyLeft ? 16 : -16, s = '<polygon points="150,170 130,200 170,200" fill="#8a97c0"/><rect x="146" y="60" width="8" height="112" fill="#8a97c0"/>';
    s += '<line x1="40" y1="' + (60 + dy) + '" x2="260" y2="' + (60 - dy) + '" stroke="#0f1e64" stroke-width="7" stroke-linecap="round"/>';
    s += '<path d="M24 ' + (110 + dy) + ' h50 l-6 8 h-38z" fill="#9ccaf6" stroke="#2f6fe0" stroke-width="3"/><path d="M226 ' + (110 - dy) + ' h50 l-6 8 h-38z" fill="#9ccaf6" stroke="#2f6fe0" stroke-width="3"/>';
    s += '<line x1="40" y1="' + (60 + dy) + '" x2="30" y2="' + (110 + dy) + '" stroke="#0f1e64" stroke-width="2"/><line x1="40" y1="' + (60 + dy) + '" x2="68" y2="' + (110 + dy) + '" stroke="#0f1e64" stroke-width="2"/><line x1="260" y1="' + (60 - dy) + '" x2="232" y2="' + (110 - dy) + '" stroke="#0f1e64" stroke-width="2"/><line x1="260" y1="' + (60 - dy) + '" x2="270" y2="' + (110 - dy) + '" stroke="#0f1e64" stroke-width="2"/>';
    s += '<image href="' + imgL + '" x="22" y="' + (50 + dy) + '" width="54" height="54"/><image href="' + imgR + '" x="224" y="' + (50 - dy) + '" width="54" height="54"/>';
    return svg(300, 210, s);
  }
  function three(len, which) { /* stick with 3 candidate rows A,B,C; which = correct letter */
    var s = '', i, ys = [10, 100, 190], kinds = ['gap', 'over', 'ok'];
    var order = which === 'A' ? ['ok', 'gap', 'over'] : which === 'B' ? ['gap', 'ok', 'over'] : ['gap', 'over', 'ok'];
    for (i = 0; i < 3; i++) {
      s += t(14, ys[i] + 30, 'ABC'.charAt(i), 22) + obj('stick', 40, ys[i], len, 'green');
      var k = order[i];
      s += k === 'ok' ? blocks(40, ys[i] + 22, len) : k === 'gap' ? blocks(40, ys[i] + 22, len, 10) : blocks(40, ys[i] + 22, len, 0, 10);
    }
    return svg(40 + len * UNIT + 40, 230, s);
  }
  var ENR = 'Enrichment: measuring with blocks';
  def('k-m-20', 'Measure It', 'K.MD.1-2', [
    Q('Which crayon is longer?', svg(360, 100, obj('crayon', 20, 12, 8, 'red') + obj('crayon', 20, 58, 4, 'blue') + '<line x1="20" y1="4" x2="20" y2="96" stroke="#cfd8ee" stroke-width="2" stroke-dasharray="4 4"/>'), 'Red', ['Blue'], 'K.MD.2'),
    Q('Which pencil is shorter?', svg(360, 100, obj('pencil', 20, 12, 8, 'green') + obj('pencil', 20, 58, 4, 'yellow') + '<line x1="20" y1="4" x2="20" y2="96" stroke="#cfd8ee" stroke-width="2" stroke-dasharray="4 4"/>'), 'Yellow', ['Green'], 'K.MD.2'),
    Q('What can we tell about how long this ribbon is?', svg(360, 50, obj('ribbon', 20, 14, 10, 'purple')), 'Long', ['Heavy', 'Full'], 'K.MD.1'),
    Q('How many blocks long is the red crayon?', row('crayon', 4, 'red'), '4', ['3', '5'], ENR),
    Q('How many paper clips long is the pencil?', row('pencil', 6, 'yellow', 'clip'), '6', ['5', '7'], ENR),
    Q('Which ribbon is shorter?', pair('ribbon', 5, 'red', 'ribbon', 3, 'purple', true), 'Purple', ['Red'], 'K.MD.2'),
    Q('Which is heavier?', balance(true, 'img/quiz/apple.webp', 'img/quiz/feather.webp'), 'The apple', ['The feather'], 'K.MD.2'),
    Q('Which picture shows the right way to measure the stick with blocks? Look at A, B and C.', three(4, 'C'), 'C', ['A', 'B'], ENR),
    (function () { var s = obj('pencil', 20, 8, 5, 'red') + blocks(20, 32, 5) + obj('pencil', 20, 64, 4, 'blue') + blocks(20, 88, 4) + obj('pencil', 20, 120, 5, 'green') + blocks(20, 144, 5) + obj('pencil', 20, 176, 6, 'yellow') + blocks(20, 200, 6);
      return Q('Which pencil is the same length as the red pencil?', svg(240, 230, s), 'Green', ['Blue', 'Yellow'], 'K.MD.2'); })(),
    Q('How many extra blocks does the blue ribbon have?', pair('ribbon', 7, 'blue', 'ribbon', 4, 'red', true), '3', ['2', '4', '7'], ENR)
  ]);
})();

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

  /* ---------- shapes, groups, graphs ---------- */
  function shape(kind, cx, cy, r, col) {
    var c = COL[col] || col;
    if (kind === 'circle') return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '"/>';
    if (kind === 'button') return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="2"/><circle cx="' + (cx - r / 3) + '" cy="' + (cy - r / 4) + '" r="' + (r / 8 + 1) + '" fill="#fff"/><circle cx="' + (cx + r / 3) + '" cy="' + (cy - r / 4) + '" r="' + (r / 8 + 1) + '" fill="#fff"/><circle cx="' + (cx - r / 3) + '" cy="' + (cy + r / 3) + '" r="' + (r / 8 + 1) + '" fill="#fff"/><circle cx="' + (cx + r / 3) + '" cy="' + (cy + r / 3) + '" r="' + (r / 8 + 1) + '" fill="#fff"/>';
    if (kind === 'square') return '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" rx="3" fill="' + c + '"/>';
    if (kind === 'triangle') return '<polygon points="' + cx + ',' + (cy - r) + ' ' + (cx + r) + ',' + (cy + r) + ' ' + (cx - r) + ',' + (cy + r) + '" fill="' + c + '"/>';
    var pts = [], i; for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + pts.join(' ') + '" fill="' + c + '"/>';
  }
  function art(name, cx, cy, sz) { return '<image href="img/quiz/' + name + '.webp" x="' + (cx - sz / 2) + '" y="' + (cy - sz / 2) + '" width="' + sz + '" height="' + sz + '"/>'; }
  function grid(x0, y0, n, kind, col, per, gap, r) { var s = '', i; for (i = 0; i < n; i++) s += shape(kind, x0 + (i % per) * gap, y0 + Math.floor(i / per) * gap, r || 13, col); return s; }
  function box(x, y, w, h, inner, line) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="#9ccaf6" stroke-width="3"/>' + inner; }
  /* three separate groups side by side: spec [[kind,col,n],...] */
  function groups3(spec, per) {
    var s = '', i; for (i = 0; i < spec.length; i++) { var g = spec[i], x = 10 + i * 118; s += box(x, 10, 108, 100, grid(x + 24, 34, g[2], g[0], g[1], per || 3, 30, 12)); }
    return svg(360, 120, s);
  }
  var CW = { Red: 'red', Blue: 'blue', Green: 'green', Yellow: 'yellow', Purple: 'purple', Orange: 'orange' };
  function dotify(qs) { qs.forEach(function (q) { if (/circle|button|star|square|triangle|basket|apple|banana|orange\b(?!.*,)/i.test(q.correct) && !/^(Red|Blue|Green|Yellow|Purple|Orange)( and |, |$)/.test(q.correct)) return;
      var f = function (a) { return String(a).replace(/\b(Red|Blue|Green|Yellow|Purple|Orange)\b/g, function (m) { return '<span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:' + COL[CW[m]] + ';margin:0 4px 0 2px;vertical-align:-2px;border:2px solid #fff;box-shadow:0 0 0 1px #8a97c0"></span>' + m; }); };
      q.answers = q.answers.map(f); q.correct = f(q.correct); }); return qs; }
  def('k-m-21', 'Sorting and Counting Groups', 'K.MD.3', [
    Q('Which basket does the red apple belong in?', svg(360, 130, box(10, 20, 110, 90, art('banana', 45, 65, 44) + art('banana', 90, 65, 44)) + art('apple', 180, 65, 50) + box(240, 20, 110, 90, art('apple', 270, 65, 44) + art('apple', 322, 65, 44))), 'The apple basket', ['The banana basket'], 'K.MD.3'),
    Q('Which shape belongs with the circles?', svg(360, 70, shape('circle', 70, 35, 22, 'blue') + shape('circle', 150, 35, 22, 'blue') + shape('circle', 230, 35, 22, 'blue') + t(300, 40, '+ ?', 24)), 'Circle', ['Square', 'Triangle'], 'K.MD.3'),
    Q('How many red buttons are there?', groups3([['button', 'red', 3], ['button', 'blue', 2]]), '3', ['2', '5'], 'K.MD.3'),
    (function () { var s = '', pos = [[40, 36, 'star', 'yellow'], [110, 70, 'circle', 'green'], [170, 30, 'star', 'yellow'], [230, 74, 'circle', 'green'], [290, 40, 'star', 'yellow'], [70, 90, 'circle', 'green'], [190, 90, 'star', 'yellow']], i; for (i = 0; i < pos.length; i++) s += shape(pos[i][2], pos[i][0], pos[i][1], 16, pos[i][3]); return Q('How many stars are there?', svg(340, 120, s), '4', ['3', '7'], 'K.MD.3'); })(),
    Q('Which group has the most blocks?', groups3([['square', 'blue', 2], ['square', 'red', 5], ['square', 'green', 3]]), 'Red', ['Blue', 'Green'], 'K.MD.3'),
    Q('Which group has the fewest buttons?', groups3([['button', 'purple', 4], ['button', 'yellow', 2], ['button', 'orange', 3]]), 'Yellow', ['Purple', 'Orange'], 'K.MD.3'),
    Q('Which two groups have the same number of stars?', groups3([['star', 'red', 3], ['star', 'blue', 4], ['star', 'green', 3]]), 'Red and green', ['Red and blue', 'Blue and green'], 'K.CC.6'),
    Q('Which button does not belong in the red group?', svg(300, 120, box(20, 10, 260, 100, grid(60, 40, 5, 'button', 'red', 3, 50, 17).replace(/<circle cx="\d+" cy="\d+" r="17" fill="#e03a3a"/g, function (m) { return m; }) + shape('button', 215, 76, 17, 'blue'))), 'The blue button', ['A red button'], 'K.MD.3'),
    Q('Which row goes from the least circles to the most circles?', groups3([['circle', 'green', 4], ['circle', 'red', 2], ['circle', 'blue', 3]], 2), 'Red, blue, green', ['Green, blue, red', 'Blue, red, green', 'Red, green, blue'], 'K.MD.3'),
    (function () { var s = '', pos = [[40, 36, 'red'], [100, 60, 'red'], [160, 30, 'blue'], [220, 66, 'red'], [280, 34, 'blue'], [70, 96, 'blue'], [130, 100, 'green'], [190, 100, 'red'], [250, 100, 'green'], [310, 70, 'yellow']], i; for (i = 0; i < pos.length; i++) s += shape('button', pos[i][0], pos[i][1], 18, pos[i][2]); return Q('Which color has the fewest buttons?', svg(340, 130, s), 'Yellow', ['Green', 'Red', 'Blue'], 'K.MD.3'); })()
  ]);
  dotify(K['k-m-21'].questions);
  /* picture graph: cols [[img|shape spec, n],...]; counting area bordered, labels (colour dot or picture) below the line */
  function pgraph(cols, labels) {
    var W = 60 + cols.length * 90, s = box(10, 8, W - 20, 150, '') + '<line x1="20" y1="148" x2="' + (W - 20) + '" y2="148" stroke="#9ccaf6" stroke-width="3"/>', i, j;
    for (i = 0; i < cols.length; i++) {
      var cx = 60 + i * 90, c = cols[i];
      for (j = 0; j < c[1]; j++) { var cy = 134 - j * 26; s += c[0].art ? art(c[0].art, cx, cy, 26) : shape(c[0].k, cx, cy, 11, c[0].c); }
    }
    return svg(W, 150, s);
  }
  function labeled(cols, labels) { /* draws graph with labels underneath as separate band */
    var W = 60 + cols.length * 90, s = '', i, j;
    s += '<rect x="10" y="6" width="' + (W - 20) + '" height="' + (labels ? 252 : 214) + '" rx="12" fill="#fff" stroke="#9ccaf6" stroke-width="3"/><line x1="20" y1="' + (labels ? 220 : 198) + '" x2="' + (W - 20) + '" y2="' + (labels ? 220 : 198) + '" stroke="#9ccaf6" stroke-width="3"/>';
    for (i = 0; i < cols.length; i++) {
      var cx = 56 + i * 90, c = cols[i];
      for (j = 0; j < c[1]; j++) { var cy = (labels ? 198 : 178) - j * 30; s += c[0].art ? art(c[0].art, cx, cy, 32) : shape(c[0].k, cx, cy, 13, c[0].c); }
      s += labels ? (labels[i].art ? art(labels[i].art, cx, 240, 26) : shape(labels[i].k, cx, 238, 12, labels[i].c)) : '';
    }
    return svg(W, labels ? 262 : 222, s);
  }
  var A = function (n) { return { art: n }; }, Sh = function (k, c) { return { k: k, c: c }; };
  def('k-m-22', 'Picture Graphs', 'K.MD.3', [
    Q('How many apples are inside the graph?', labeled([[A('apple'), 2], [A('banana'), 3], [A('orange'), 1]], null), '2', ['1', '3'], 'K.MD.3'),
    Q('Which color has the most stars?', labeled([[Sh('star', 'red'), 4], [Sh('star', 'blue'), 2], [Sh('star', 'green'), 1]], [Sh('circle', 'red'), Sh('circle', 'blue'), Sh('circle', 'green')]), 'Red', ['Blue', 'Green'], 'K.MD.3'),
    Q('Which animal has the fewest pictures?', labeled([[A('puppy'), 3], [A('duck'), 1], [A('rabbit'), 2]], null), 'The duck', ['The puppy', 'The rabbit'], 'K.MD.3'),
    Q('How many blue circles are on the graph?', labeled([[Sh('circle', 'red'), 3], [Sh('circle', 'blue'), 5], [Sh('circle', 'yellow'), 2]], [Sh('square', 'red'), Sh('square', 'blue'), Sh('square', 'yellow')]), '5', ['3', '4'], 'K.MD.3'),
    Q('Which fruit has the most pictures?', labeled([[A('apple'), 2], [A('banana'), 3], [A('orange'), 4]], null), 'The orange', ['The apple', 'The banana'], 'K.MD.3'),
    Q('Which two colors have the same number of circles?', labeled([[Sh('circle', 'red'), 3], [Sh('circle', 'blue'), 4], [Sh('circle', 'yellow'), 3]], [Sh('square', 'red'), Sh('square', 'blue'), Sh('square', 'yellow')]), 'Red and yellow', ['Red and blue', 'Blue and yellow'], 'K.CC.6'),
    Q('How many more puppies are there than ducks?', labeled([[A('puppy'), 5], [A('duck'), 3], [A('rabbit'), 2]], null), '2', ['3', '1', '5'], 'Enrichment: how many more'),
    Q('Count all the stars. How many are there?', labeled([[Sh('star', 'red'), 2], [Sh('star', 'blue'), 4], [Sh('star', 'green'), 3]], null), '9', ['6', '8', '7'], 'K.CC.5'),
    Q('Which group needs one more square to have as many as the blue group?', labeled([[Sh('square', 'red'), 2], [Sh('square', 'blue'), 4], [Sh('square', 'green'), 3]], [Sh('circle', 'red'), Sh('circle', 'blue'), Sh('circle', 'green')]), 'Green', ['Red', 'Blue'], 'K.CC.6'),
    Q('How many more bananas are there than oranges?', labeled([[A('apple'), 3], [A('banana'), 6], [A('orange'), 1]], null), '5', ['3', '6', '4'], 'Enrichment: how many more')
  ]);
  dotify(K['k-m-22'].questions);

  /* ---------- position words (blue box scenes) ---------- */
  function bx(x, y, w, h, open) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" fill="#4a8be0" stroke="#164f95" stroke-width="3"/>'; if (open) s += '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (w - 12) + '" height="' + (h * 0.35) + '" fill="#2f5fa8"/>'; else s += '<line x1="' + x + '" y1="' + (y + 14) + '" x2="' + (x + w) + '" y2="' + (y + 14) + '" stroke="#164f95" stroke-width="3"/>'; return s; }
  function ball(cx, cy, r) { return shape('circle', cx, cy, r, 'red'); }
  function pgrnd(inner) { return svg(320, 190, '<line x1="10" y1="170" x2="310" y2="170" stroke="#cfd8ee" stroke-width="3"/>' + inner); }
  var POS = ['Above', 'Below', 'Inside', 'Beside', 'Behind', 'In front of'];
  function PQ(q, vis, ans, opts, std) { return Q(q, vis, ans, opts.filter(function (o) { return o !== ans; }), std || 'K.G.1'); }
  def('k-m-25', 'Where Is It? Position Words', 'K.G.1', [
    PQ('Where is the yellow star compared to the box? Is it below or above the box?', pgrnd(bx(100, 100, 120, 70) + shape('star', 160, 40, 24, 'yellow')), 'Above', ['Below', 'Above']),
    PQ('Is the red ball inside or beside the box?', pgrnd(bx(100, 90, 120, 80, true) + ball(160, 112, 16)), 'Inside', ['Inside', 'Beside']),
    PQ('Where is the green circle compared to the box?', pgrnd('<rect x="105" y="80" width="10" height="50" fill="#164f95"/><rect x="205" y="80" width="10" height="50" fill="#164f95"/><line x1="100" y1="130" x2="100" y2="170" stroke="#164f95" stroke-width="6"/><line x1="220" y1="130" x2="220" y2="170" stroke="#164f95" stroke-width="6"/>' + bx(90, 50, 140, 80) + shape('circle', 160, 152, 16, 'green')), 'Below', ['Above', 'Inside', 'Below']),
    PQ('Where is the yellow star compared to the box?', pgrnd(bx(60, 100, 110, 70) + shape('star', 240, 142, 26, 'yellow')), 'Beside', ['Behind', 'Beside', 'Above']),
    PQ('Where is the red ball compared to the box?', pgrnd(bx(90, 50, 140, 100) + ball(160, 160, 26)), 'In front of', ['Behind', 'Inside', 'In front of']),
    PQ('Where is the yellow star compared to the box?', pgrnd(shape('star', 160, 112, 62, 'yellow') + bx(115, 105, 90, 65)), 'Behind', ['Behind', 'In front of', 'Beside']),
    PQ('Which shape is next to the box?', pgrnd(bx(60, 100, 110, 70) + shape('circle', 205, 148, 20, 'red') + shape('star', 115, 42, 24, 'yellow') + shape('triangle', 115, 140, 14, 'green')), 'The red circle', ['The yellow star', 'The red circle', 'The green triangle']),
    PQ('Which shape is in front of the box?', pgrnd(shape('star', 150, 100, 36, 'yellow') + bx(90, 90, 120, 80) + shape('circle', 150, 138, 22, 'red') + shape('square', 262, 148, 18, 'green')), 'The red circle', ['The green square', 'The yellow star', 'The red circle']),
    PQ('Which shape is directly below the yellow star?', svg(220, 180, shape('star', 55, 45, 30, 'yellow') + shape('triangle', 165, 45, 28, 'purple') + shape('circle', 55, 135, 28, 'blue') + shape('square', 165, 135, 28, 'green')), 'The blue circle', ['The purple triangle', 'The green square', 'The yellow star', 'The blue circle']),
    PQ('Which shape is above the box and beside the star?', pgrnd(bx(70, 100, 180, 70, true) + shape('triangle', 160, 135, 14, 'green') + shape('star', 110, 48, 24, 'yellow') + shape('circle', 170, 48, 20, 'red') + '<path d="M285 150c-8-10-14-4-14 2s8 10 14 16c6-6 14-10 14-16s-6-12-14-2z" fill="#f28a1a"/>' + shape('square', 30, 150, 14, 'purple')), 'The red circle', ['The green triangle', 'The orange heart', 'The purple square', 'The red circle'])
  ]);

  /* ---------- shapes, numbers, counting, quick facts ---------- */
  function ico(kind, col) { var c = COL[col || 'blue'], b = '';
    if (kind === 'circle') b = '<circle cx="15" cy="15" r="12" fill="' + c + '"/>';
    else if (kind === 'square') b = '<rect x="4" y="4" width="22" height="22" fill="' + c + '"/>';
    else if (kind === 'rectangle') b = '<rect x="1" y="8" width="28" height="14" fill="' + c + '"/>';
    else if (kind === 'triangle') b = '<polygon points="15,3 28,27 2,27" fill="' + c + '"/>';
    else if (kind === 'oval') b = '<ellipse cx="15" cy="15" rx="14" ry="9" fill="' + c + '"/>';
    else if (kind === 'pentagon') b = '<polygon points="15,2 28,12 23,27 7,27 2,12" fill="' + c + '"/>';
    else if (kind === 'cube') b = '<rect x="4" y="9" width="17" height="17" fill="' + c + '"/><polygon points="4,9 10,3 27,3 21,9" fill="#9ccaf6"/><polygon points="21,9 27,3 27,20 21,26" fill="#5a8fe0"/>';
    else if (kind === 'sphere') b = '<circle cx="15" cy="15" r="12" fill="' + c + '"/><circle cx="11" cy="11" r="4" fill="#fff" opacity=".5"/>';
    else if (kind === 'cone') b = '<polygon points="15,2 27,24 3,24" fill="' + c + '"/><ellipse cx="15" cy="24" rx="12" ry="4" fill="#5a8fe0"/>';
    else if (kind === 'cylinder') b = '<rect x="4" y="7" width="22" height="18" fill="' + c + '"/><ellipse cx="15" cy="7" rx="11" ry="4" fill="#9ccaf6"/><ellipse cx="15" cy="25" rx="11" ry="4" fill="' + c + '"/>';
    return '<svg viewBox="0 0 30 30" width="34" height="34" style="vertical-align:middle;margin-right:8px">' + b + '</svg>'; }
  function lab(kind, word, col) { return ico(kind, col) + word; }
  function big(kind, x, y, r, col) { var c = COL[col] || col;
    if (kind === 'circle') return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>';
    if (kind === 'square') return '<rect x="' + (x - r) + '" y="' + (y - r) + '" width="' + 2 * r + '" height="' + 2 * r + '" fill="' + c + '"/>';
    if (kind === 'rectangle') return '<rect x="' + (x - r * 1.4) + '" y="' + (y - r * 0.7) + '" width="' + 2.8 * r + '" height="' + 1.4 * r + '" fill="' + c + '"/>';
    return '<polygon points="' + x + ',' + (y - r) + ' ' + (x + r) + ',' + (y + r) + ' ' + (x - r) + ',' + (y + r) + '" fill="' + c + '"/>'; }
  function sticksPoly(pts, col) { var s = '', i; for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="#b5762a" stroke-width="9" stroke-linecap="round"/>'; } return s; }
  function hexPts(cx, cy, r) { var a = [], i; for (i = 0; i < 6; i++) a.push([cx + r * Math.cos(i * Math.PI / 3), cy + r * Math.sin(i * Math.PI / 3)]); return a; }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }
  def('k-m-26', 'Compare, Build and Join Shapes', 'K.G.4', [
    Q('Which shape has three corners?', svg(330, 90, big('circle', 60, 45, 30, 'red') + big('square', 165, 45, 30, 'blue') + big('triangle', 270, 45, 32, 'green')), lab('triangle', 'Triangle', 'green'), [lab('circle', 'Circle', 'red'), lab('square', 'Square', 'blue')], 'K.G.4'),
    Q('Which shape has no corners?', svg(330, 90, big('circle', 60, 45, 30, 'yellow') + big('rectangle', 165, 45, 26, 'purple') + big('triangle', 270, 45, 32, 'orange')), lab('circle', 'Circle', 'yellow'), [lab('rectangle', 'Rectangle', 'purple'), lab('triangle', 'Triangle', 'orange')], 'K.G.4'),
    Q('Which shape matches the blue square?', svg(330, 160, big('square', 165, 45, 38, 'blue') + big('triangle', 60, 125, 24, 'red') + big('circle', 165, 125, 24, 'green') + big('square', 270, 125, 24, 'yellow')), lab('square', 'Yellow square', 'yellow'), [lab('triangle', 'Red triangle', 'red'), lab('circle', 'Green circle', 'green')], 'K.G.4'),
    Q('What shape did these sticks make?', svg(260, 150, sticksPoly([[130, 20], [210, 130], [50, 130]], 'x')), lab('triangle', 'Triangle'), [lab('square', 'Square'), lab('rectangle', 'Rectangle')], 'K.G.2'),
    Q('What shape did these sticks make?', svg(260, 150, sticksPoly([[75, 15], [185, 15], [185, 125], [75, 125]], 'x')), lab('square', 'Square'), [lab('triangle', 'Triangle'), lab('circle', 'Circle')], 'K.G.2'),
    Q('What shape will these two squares make when we put their sides together?', svg(330, 120, big('square', 100, 60, 40, 'blue') + big('square', 230, 60, 40, 'blue') + '<text x="165" y="68" text-anchor="middle" font-size="28" fill="#0f1e64">→ ←</text>'), lab('rectangle', 'Wide rectangle'), [lab('triangle', 'Triangle'), lab('circle', 'Circle')], 'K.G.6'),
    Q('Use one stick for each side. How many sticks do you need to make this shape?', svg(330, 150, '<polygon points="' + pts(hexPts(100, 75, 55)) + '" fill="none" stroke="#8a4fd0" stroke-width="8"/><line x1="230" y1="75" x2="285" y2="75" stroke="#b5762a" stroke-width="9" stroke-linecap="round"/>'), '6', ['4', '5', '7'], 'K.G.4'),
    Q('Which solid shape looks like this clay ball?', svg(200, 120, '<circle cx="100" cy="60" r="48" fill="#4fb85f"/><circle cx="82" cy="42" r="12" fill="#fff" opacity=".35"/>'), lab('sphere', 'Sphere', 'blue'), [lab('cube', 'Cube', 'blue'), lab('cone', 'Cone', 'blue'), lab('cylinder', 'Cylinder', 'blue')], 'K.G.2'),
    Q('What shape will these two pieces make when their straight sides touch?', svg(330, 110, '<path d="M110 40a50 50 0 0 1 100 0z" fill="#f28a1a"/><path d="M110 40a50 50 0 0 0 100 0z" fill="#f28a1a"/>'), lab('circle', 'Circle', 'orange'), [lab('oval', 'Oval', 'orange'), lab('square', 'Square', 'orange'), lab('triangle', 'Triangle', 'orange')], 'K.G.6'),
    Q('What shape will these triangles make when their long sides touch?', svg(330, 130, '<polygon points="40,20 40,100 120,100" fill="#e03a3a"/><polygon points="150,20 230,20 230,100" fill="#2f6fe0" transform="translate(30 0)"/><text x="145" y="66" text-anchor="middle" font-size="26" fill="#0f1e64">→ ←</text>'), lab('square', 'Square'), [lab('rectangle', 'Long rectangle'), lab('circle', 'Circle'), lab('pentagon', 'Pentagon')], 'K.G.6')
  ]);
  /* number cards */
  function card(x, y, label, col) { return '<rect x="' + x + '" y="' + y + '" width="46" height="56" rx="9" fill="' + (label === null ? '#fff' : COL[col || 'blue']) + '" stroke="' + (label === null ? '#9ca7d0' : '#0f1e64') + '" stroke-width="3"' + (label === null ? ' stroke-dasharray="5 4"' : '') + '/>' + (label === null ? t(x + 23, y + 38, '?', 28, '#9ca7d0') : t(x + 23, y + 38, label, String(label).length > 2 ? 18 : 26, '#fff')); }
  function cards(list, col) { var w = list.length * 54 + 6, i, o = ''; for (i = 0; i < list.length; i++) o += card(6 + i * 54, 6, list[i], col); return svg(w, 70, o); }
  function nstr(n, mirror) { return '<svg viewBox="0 0 30 34" width="34" height="38" style="vertical-align:middle"><text x="' + (mirror ? -30 : 0) + '" y="28" font-size="32" font-weight="700" font-family="Comic Sans MS" fill="#0f1e64"' + (mirror ? ' transform="scale(-1 1)"' : '') + '>' + n + '</text></svg>'; }
  function dots(n, col, x0, y0) { var s = '', i; for (i = 0; i < n; i++) s += '<circle cx="' + (x0 + (i % 5) * 26) + '" cy="' + (y0 + Math.floor(i / 5) * 26) + '" r="10" fill="' + COL[col] + '"/>'; return s; }
  function tenframe(x, y, n, col) { var s = '<rect x="' + (x - 14) + '" y="' + (y - 14) + '" width="140" height="56" fill="#fff" stroke="#9ccaf6" stroke-width="3"/>'; return s + dots(n, col, x, y); }
  function frames(a, b, col) { return svg(330, 130, tenframe(14, 24, a, col) + (b != null ? tenframe(14, 88, b, col) : '')); }
  function irow(n, kind, col, per) { var s = '', i; for (i = 0; i < n; i++) s += kind === 'apple' ? art('apple', 30 + i * 40, 36, 36) : shape(kind, 24 + (i % (per || 10)) * 36, 30 + Math.floor(i / (per || 10)) * 36, 14, col); return svg(Math.max(120, 40 + Math.min(n, per || 10) * 40), 24 + 36 * Math.ceil(n / (per || 10)) + 10, s); }
  def('k-m-02', 'Numbers 0 to 20: Count and Match', 'K.CC.3', [
    Q('Count the apples. Tap the number that tells how many.', irow(2, 'apple'), '2', ['3', '5'], 'K.CC.3'),
    Q('Count the stars. Tap the number that tells how many.', irow(7, 'star', 'yellow'), '7', ['6', '1'], 'K.CC.3'),
    Q('How many apples are in the basket?', svg(200, 110, '<path d="M30 40h140l-16 56H46z" fill="#b5762a"/><path d="M30 40h140" stroke="#7a4a12" stroke-width="6"/>'), '0', ['1', '2'], 'K.CC.3'),
    Q('Which number three is facing the right way?', irow(3, 'circle', 'green'), nstr(3, false), [nstr(3, true)], 'K.CC.3'),
    Q('Which number five is facing the right way?', irow(5, 'star', 'purple'), nstr(5, false), [nstr(5, true)], 'K.CC.3'),
    Q('Which number six is facing the right way?', irow(6, 'circle', 'orange', 3), nstr(6, false), [nstr(6, true), nstr(9, false)], 'K.CC.3'),
    Q('How many counters are there altogether?', frames(10, 2, 'blue'), '12', ['21', '10', '11'], 'K.CC.3'),
    Q('How many counters are there altogether?', frames(10, 5, 'red'), '15', ['14', '16', '5'], 'K.CC.3'),
    Q('How many counters are there altogether?', frames(10, 10, 'green'), '20', ['2', '10', '12'], 'K.CC.3'),
    Q('Count all the cubes. Which number tells how many?', svg(330, 130, '<rect x="10" y="10" width="26" height="110" fill="#2f6fe0" stroke="#fff" stroke-width="2"/>' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return '<line x1="10" y1="' + (10 + i * 11) + '" x2="36" y2="' + (10 + i * 11) + '" stroke="#fff" stroke-width="2"/>'; }).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<rect x="' + (80 + (i % 4) * 34) + '" y="' + (40 + Math.floor(i / 4) * 34) + '" width="30" height="30" fill="#2f6fe0" stroke="#fff" stroke-width="2"/>'; }).join('')), '18', ['17', '19', '16'], 'K.CC.3')
  ]);
  def('ex-100', 'Counting to 100 by Ones and Tens', 'K.CC.1', [
    Q('Count: one, two, three. What number comes next?', cards([1, 2, 3, null], 'blue'), '4', ['5', '2'], 'K.CC.1'),
    Q('Start at four. What number is missing?', cards([4, 5, null, 7, 8], 'green'), '6', ['9', '3'], 'K.CC.2'),
    Q('Seven, eight, nine. What comes next?', cards([7, 8, 9, null], 'yellow'), '10', ['8', '11'], 'K.CC.2'),
    Q('Count by tens with me. Ten, twenty, thirty. What comes next?', cards([10, 20, 30, null], 'purple'), '40', ['50', '31'], 'K.CC.1'),
    Q('Eighteen, nineteen, blank, twenty-one, twenty-two. What number is missing?', cards([18, 19, null, 21, 22], 'orange'), '20', ['17', '30'], 'K.CC.2'),
    Q('Twenty, thirty, blank, fifty, sixty. What number is missing?', cards([20, 30, null, 50, 60], 'blue'), '40', ['35', '70'], 'K.CC.1'),
    Q('Forty-seven, forty-eight, forty-nine. What comes next?', cards([47, 48, 49, null], 'red'), '50', ['40', '51', '60'], 'K.CC.2'),
    Q('Count by tens. Seventy, eighty, ninety. What comes next?', cards([70, 80, 90, null], 'green'), '100', ['91', '80', '99'], 'K.CC.1'),
    Q('Ninety-six, ninety-seven, blank, ninety-nine, one hundred. What number is missing?', cards([96, 97, null, 99, 100], 'yellow'), '98', ['95', '89', '90'], 'K.CC.2'),
    Q('Count by tens. Fifty, sixty, blank, blank, ninety, one hundred. Which two numbers fill the spaces, in order?', cards([50, 60, null, null, 90, 100], 'purple'), '70, 80', ['61, 62', '80, 70', '65, 75'], 'K.CC.1')
  ]);
  function eq(txt) { return svg(300, 90, t(150, 62, txt, 54, '#0f1e64')); }
  def('ex-fluency5', 'Add and Subtract Within 5 (Quick Facts)', 'K.OA.5', [
    Q('What is one plus one?', eq('1 + 1 = ?'), '2', ['1', '3'], 'K.OA.5'),
    Q('What is two plus one?', eq('2 + 1 = ?'), '3', ['2', '4'], 'K.OA.5'),
    Q('What is two take away one?', eq('2 − 1 = ?'), '1', ['0', '2'], 'K.OA.5'),
    Q('What is two plus two?', eq('2 + 2 = ?'), '4', ['3', '5'], 'K.OA.5'),
    Q('What is four take away three?', eq('4 − 3 = ?'), '1', ['2', '3'], 'K.OA.5'),
    Q('What is three plus two?', eq('3 + 2 = ?'), '5', ['4', '3'], 'K.OA.5'),
    Q('What is five take away five?', eq('5 − 5 = ?'), '0', ['5', '1', '2'], 'K.OA.5'),
    Q('What is zero plus four?', eq('0 + 4 = ?'), '4', ['0', '3', '5'], 'K.OA.5'),
    Q('What is five take away two?', eq('5 − 2 = ?'), '3', ['2', '4', '5'], 'K.OA.5'),
    Q('What is five take away three?', eq('5 − 3 = ?'), '2', ['3', '5', '4'], 'K.OA.5')
  ]);
})();

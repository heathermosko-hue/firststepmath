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
})();

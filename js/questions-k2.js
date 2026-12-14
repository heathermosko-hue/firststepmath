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
    return svg(40 + len * UNIT + 40, 255, s);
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
    Q('What shape will these two pieces make when their straight sides touch?', svg(330, 120, '<path d="M110 20a50 50 0 0 0 0 100z" transform="translate(-50 0)" fill="#f28a1a"/><path d="M220 20a50 50 0 0 1 0 100z" transform="translate(50 0)" fill="#f28a1a"/><text x="165" y="76" text-anchor="middle" font-size="26" fill="#0f1e64">→ ←</text>'), lab('circle', 'Circle', 'orange'), [lab('oval', 'Oval', 'orange'), lab('square', 'Square', 'orange'), lab('triangle', 'Triangle', 'orange')], 'K.G.6'),
    Q('What shape will these triangles make when their long sides touch?', svg(330, 130, '<polygon points="40,20 40,100 120,100" fill="#e03a3a"/><polygon points="150,20 230,20 230,100" fill="#2f6fe0" transform="translate(30 0)"/><text x="145" y="66" text-anchor="middle" font-size="26" fill="#0f1e64">→ ←</text>'), lab('square', 'Square'), [lab('rectangle', 'Long rectangle'), lab('circle', 'Circle'), lab('pentagon', 'Pentagon')], 'K.G.6')
  ]);
  /* number cards */
  function card(x, y, label, col) { return '<rect x="' + x + '" y="' + y + '" width="46" height="56" rx="9" fill="' + (label === null ? '#fff' : COL[col || 'blue']) + '" stroke="' + (label === null ? '#9ca7d0' : '#0f1e64') + '" stroke-width="3"' + (label === null ? ' stroke-dasharray="5 4"' : '') + '/>' + (label === null ? t(x + 23, y + 38, '?', 28, '#9ca7d0') : t(x + 23, y + 38, label, String(label).length > 2 ? 22 : 26, '#fff')); }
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

  /* ---------- capacity, order, break apart 5, skip counting ---------- */
  function glass(x, col, frac, w, h) { w = w || 56; h = h || 96; var y = 20, c = COL[col];
    return '<rect x="' + (x + 3) + '" y="' + (y + h * (1 - frac)) + '" width="' + (w - 6) + '" height="' + (h * frac) + '" fill="#6fb8ff"/><path d="M' + x + ' ' + y + 'v' + h + 'h' + w + 'v-' + h + '" fill="none" stroke="#5a6aa0" stroke-width="4"/><rect x="' + (x - 3) + '" y="' + (y + h) + '" width="' + (w + 6) + '" height="12" rx="3" fill="' + c + '"/>'; }
  function glasses(list) { var s = '', i; for (i = 0; i < list.length; i++) s += glass(24 + i * 100, list[i][0], list[i][1]); return svg(60 + list.length * 100, 140, s); }
  function cyl(x, col, h, w) { w = w || 60; var y = 130 - h; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#5a6aa0" stroke-width="4"/><rect x="' + (x - 3) + '" y="124" width="' + (w + 6) + '" height="10" rx="3" fill="' + COL[col] + '"/>'; }
  function faucet(x) { return '<rect x="' + (x - 6) + '" y="0" width="12" height="18" fill="#8a97c0"/><rect x="' + (x - 6) + '" y="14" width="22" height="8" fill="#8a97c0"/><line x1="' + (x + 12) + '" y1="22" x2="' + (x + 12) + '" y2="50" stroke="#6fb8ff" stroke-width="5"/>'; }
  def('k-m-19', 'Capacity: Which Holds More?', 'K.MD.2', [
    dotify([Q('Which cup can hold more water?', svg(280, 150, cyl(60, 'red', 60) + cyl(170, 'blue', 110)), 'Blue', ['Red'], 'K.MD.2')])[0],
    Q('Which bucket can hold less water?', svg(280, 150, '<path d="M50 40h110l-14 90H64z" fill="#4fb85f"/><path d="M200 90h50l-6 40h-38z" fill="#f2c31a"/>'), 'The yellow bucket', ['The green bucket'], 'K.MD.2'),
    Q('Can these two cups hold the same amount of water?', svg(280, 150, cyl(60, 'blue', 90) + cyl(170, 'purple', 90)), 'Yes', ['No'], 'K.MD.2'),
    dotify([Q('Which glass is completely full?', glasses([['red', 0.5], ['blue', 0], ['green', 1]]), 'Green', ['Red', 'Blue'], 'K.MD.1')])[0],
    dotify([Q('Which glass has the least water?', glasses([['red', 0.25], ['blue', 0.5], ['green', 1]]), 'Red', ['Blue', 'Green'], 'K.MD.2')])[0],
    dotify([Q('Which container can hold the most water?', svg(320, 150, cyl(40, 'green', 80) + cyl(130, 'blue', 120) + cyl(220, 'orange', 45)), 'Blue', ['Orange', 'Green'], 'K.MD.2')])[0],
    dotify([Q('Which two glasses have the same amount of water?', glasses([['red', 0.5], ['blue', 0.5], ['green', 0.25]]), 'Red and Blue', ['Red and Green', 'Green and Blue'], 'K.MD.2')])[0],
    Q('Both cups are empty. We pour water into both at the same speed. Which cup will be full first?', svg(260, 190, faucet(50) + cyl(30, 'red', 60, 50).replace(/y="[^"]*"/, function (m) { return m; }) + faucet(170) + cyl(150, 'blue', 110, 50)), 'The red cup', ['The blue cup', 'Both cups'], 'K.MD.2'),
    Q('Four small cups fill the blue jug. Six small cups fill the green jug. Which jug holds more water?', svg(340, 160, '<path d="M30 50h70l-6 80H36z" fill="#2f6fe0"/><path d="M190 50h70l-6 80h-58z" fill="#2fa84f"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (112 + (i % 2) * 22) + '" y="' + (84 + Math.floor(i / 2) * 22) + '" width="18" height="18" fill="#6fb8ff" stroke="#5a6aa0" stroke-width="2"/>'; }).join('') + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (272 + (i % 2) * 22) + '" y="' + (66 + Math.floor(i / 2) * 22) + '" width="18" height="18" fill="#6fb8ff" stroke="#5a6aa0" stroke-width="2"/>'; }).join('')), 'The green jug', ['The blue jug', 'Both jugs hold the same amount'], 'Enrichment: cups'),
    dotify([Q('Which glass needs the least water to become full?', glasses([['red', 0], ['blue', 0.5], ['green', 0.75], ['yellow', 0.25]]), 'Green', ['Red', 'Yellow', 'Blue'], 'K.MD.2')])[0]
  ]);
  dotify(K['k-m-19'].questions.slice(7, 8)); 
  function nums(a) { return a.join(', '); }
  function pairCards(a, b, col) { return card(0, 0, a, col) + card(54, 0, b, col); }
  def('k-m-08', 'Compare and Order Numbers', 'K.CC.7', [
    Q('Which number is greater?', cards([2, 5], 'blue'), '5', ['2'], 'K.CC.7'),
    Q('Which number is smaller?', cards([3, 7], 'green'), '3', ['7'], 'K.CC.7'),
    Q('Which two numbers are equal?', svg(380, 70, '<g>' + card(6, 6, 4, 'yellow') + card(60, 6, 6, 'yellow') + '</g>' + card(142, 6, 3, 'blue') + card(196, 6, 5, 'blue') + card(278, 6, 4, 'red') + card(332, 6, 4, 'red')), '4 and 4', ['4 and 6', '3 and 5'], 'K.CC.7'),
    Q('Which number is the biggest?', cards([3, 8, 5], 'purple'), '8', ['3', '5'], 'Enrichment: three numbers'),
    Q('Which number is the smallest?', cards([6, 2, 9], 'orange'), '2', ['6', '9'], 'Enrichment: three numbers'),
    Q('Which number is greater than seven?', cards([7], 'blue'), '9', ['6', '5'], 'K.CC.7'),
    Q('Which row starts with the smallest number and ends with the biggest?', cards([5, 2, 8], 'green'), '2, 5, 8', ['5, 2, 8', '8, 5, 2', '2, 8, 5'], 'Enrichment: order'),
    Q('Which row puts the numbers in order from biggest to smallest?', cards([4, 10, 7], 'red'), '10, 7, 4', ['4, 7, 10', '7, 10, 4', '10, 4, 7'], 'Enrichment: order'),
    Q('Which of these numbers is bigger than three and smaller than seven?', cards([3, null, 7], 'blue'), '5', ['2', '8', '7'], 'Enrichment: compare'),
    Q('Put four, six and nine in order from smallest to biggest. Which number goes in the middle?', cards([9, 4, 6], 'purple'), '6', ['4', '9', '7'], 'Enrichment: order')
  ]);
  function frame5(items, x0, y0) { var s = '', i; for (i = 0; i < 5; i++) { var cx = x0 + i * 44; s += '<rect x="' + (cx - 20) + '" y="' + (y0 - 20) + '" width="40" height="40" fill="#fff" stroke="#9ccaf6" stroke-width="3"/>'; var it = items[i]; if (it) s += it.k === 'apple' ? art('apple', cx, y0, 34) : shape(it.k, cx, y0, 14, it.c); } return s; }
  function fill(n, k, c, total) { var a = [], i; for (i = 0; i < (total || 5); i++) a.push(i < n ? { k: k, c: c } : null); return a; }
  function mini(r, b) { var s = '', i; for (i = 0; i < r + b; i++) s += '<circle cx="' + (9 + i * 18) + '" cy="10" r="7" fill="' + (i < r ? COL.red : COL.blue) + '"/>'; return '<svg viewBox="0 0 96 20" width="96" height="20" style="vertical-align:middle;margin-right:8px">' + s + '</svg>'; }
  def('k-m-12', 'Number Bonds: Make 5, Make 10, Missing Part', 'K.OA.3', [
    Q('How many more apples make five?', svg(260, 60, frame5(fill(4, 'apple'), 28, 30)), '1', ['2'], 'K.OA.3'),
    Q('How many more stars make five?', svg(260, 60, frame5(fill(3, 'star', 'yellow'), 28, 30)), '2', ['3', '1'], 'K.OA.3'),
    Q('How many more circles make five?', svg(260, 60, frame5(fill(2, 'circle', 'blue'), 28, 30)), '3', ['2', '4'], 'K.OA.3'),
    Q('You have one counter. How many more make five?', svg(300, 120, t(150, 34, '5', 34, '#0f1e64') + shape('circle', 70, 85, 18, 'red') + '<circle cx="230" cy="85" r="26" fill="none" stroke="#9ca7d0" stroke-width="4" stroke-dasharray="6 5"/><line x1="40" y1="52" x2="260" y2="52" stroke="#cfd8ee" stroke-width="3"/>'), '4', ['3', '5'], 'K.OA.3'),
    Q('You already have five counters. How many more do you need to make five?', svg(260, 60, frame5(fill(5, 'circle', 'green'), 28, 30)), '0', ['1', '5'], 'K.OA.3'),
    Q('Five buttons are in two groups. Which two numbers make five?', svg(300, 90, '<rect x="14" y="10" width="110" height="70" rx="10" fill="#fff" stroke="#9ccaf6" stroke-width="3"/><rect x="160" y="10" width="130" height="70" rx="10" fill="#fff" stroke="#9ccaf6" stroke-width="3"/>' + grid(44, 35, 2, 'button', 'purple', 2, 40, 16) + grid(190, 35, 3, 'button', 'purple', 3, 40, 16)), '2 and 3', ['1 and 3', '2 and 2'], 'K.OA.3'),
    dotify([Q('Which two plates have five apples altogether?', svg(380, 110, [[1, 'red'], [2, 'green'], [3, 'yellow'], [5, 'purple']].map(function (p, i) { var x = 5 + i * 94, j, a = '<circle cx="' + (x + 44) + '" cy="52" r="44" fill="#fff" stroke="' + COL[p[1]] + '" stroke-width="6"/>'; for (j = 0; j < p[0]; j++) a += art('apple', x + 22 + (j % 3) * 22, 36 + Math.floor(j / 3) * 26, 24); return a; }).join('')), 'Green and Yellow', ['Red and Green', 'Red and Yellow', 'Yellow and Purple'], 'K.OA.3')])[0],
    Q('There are five stars. How many are hiding?', svg(300, 120, t(150, 30, '5', 30, '#0f1e64') + [0, 1, 2].map(function (i) { return shape('star', 50 + i * 50, 80, 20, 'yellow'); }).join('') + '<rect x="190" y="52" width="80" height="60" rx="8" fill="#2f6fe0"/><text x="230" y="92" text-anchor="middle" font-size="30" fill="#fff" font-family="Comic Sans MS" font-weight="700">?</text>'), '2', ['3', '1', '4'], 'K.OA.3'),
    Q('Which two groups do not make five altogether?', svg(120, 50, t(60, 40, '5', 38, '#0f1e64')), mini(2, 2) + 'Two red and two blue', [mini(1, 4) + 'One red and four blue', mini(2, 3) + 'Two red and three blue'], 'K.OA.3'),
    Q('There are two red counters and three blue counters. Turn one blue counter red. How many of each color will there be?', svg(300, 80, frame5([{ k: 'circle', c: 'red' }, { k: 'circle', c: 'red' }, { k: 'circle', c: 'blue' }, { k: 'circle', c: 'blue' }, { k: 'circle', c: 'blue' }], 28, 40)), mini(3, 2) + 'Three red and two blue', [mini(4, 1) + 'Four red and one blue', mini(1, 4) + 'One red and four blue', mini(2, 3) + 'Two red and three blue'], 'K.OA.3')
  ]);
  function hand(x, y) { var s = '<rect x="' + x + '" y="' + (y + 18) + '" width="36" height="26" rx="8" fill="#f5c9a0"/>', i; for (i = 0; i < 5; i++) s += '<rect x="' + (x + i * 7) + '" y="' + y + '" width="6" height="22" rx="3" fill="#f5c9a0"/>'; return s; }
  function pairs(n, x, y) { var s = '', i; for (i = 0; i < n; i++) s += '<circle cx="' + (x + (i % 2) * 14 - 7) + '" cy="' + (y + Math.floor(i / 2) * 14) + '" r="5.5" fill="' + COL.blue + '"/>'; return s; }
  function cardsUnder(list, extra, col) { var w = list.length * 54 + 6, i, o = ''; for (i = 0; i < list.length; i++) o += card(6 + i * 54, 6, list[i], col); return svg(w, 100, o + extra); }
  def('ex-skip', 'Counting Back and Skip Counting by 2s and 5s', 'K.CC.1', [
    Q('Two, four, six. Count by twos. What comes next?', cardsUnder([2, 4, 6, null], pairs(2, 29, 78) + pairs(4, 83, 78) + pairs(6, 137, 78), 'blue'), '8', ['7', '9'], 'Enrichment: counting by twos'),
    Q('Five, ten. Count by fives. What comes next?', cardsUnder([5, 10, null], hand(11, 70) + hand(65, 62).replace(/y="62"/g, 'y="62"') + hand(95, 66), 'green'), '15', ['11', '20'], 'Enrichment: counting by fives'),
    Q('Count backward. Five, four, three. What comes next?', cards([5, 4, 3, null], 'yellow'), '2', ['4', '1'], 'K.CC.1'),
    Q('Count by tens. Thirty, forty, fifty. What comes next?', cards([30, 40, 50, null], 'purple'), '60', ['51', '70'], 'K.CC.1'),
    Q('Count by twos. Ten, twelve, blank, sixteen, eighteen. What number is missing?', cards([10, 12, null, 16, 18], 'orange'), '14', ['13', '15'], 'Enrichment: counting by twos'),
    Q('Count backward from twenty. Twenty, nineteen, blank, seventeen, sixteen. What number is missing?', cards([20, 19, null, 17, 16], 'blue'), '18', ['21', '15'], 'K.CC.1'),
    Q('Count by fives. Five, ten, blank, twenty, twenty-five. What number is missing?', cards([5, 10, null, 20, 25], 'red'), '15', ['11', '12', '16'], 'Enrichment: counting by fives'),
    Q('Count backward with me. Twelve, eleven, ten. What comes next?', cards([12, 11, 10, null], 'green'), '9', ['11', '8', '0'], 'K.CC.1'),
    Q('Which row counts by twos?', svg(300, 100, card(10, 34, 2, 'blue') + card(120, 34, 4, 'blue') + card(230, 34, 6, 'blue') + '<path d="M56 34q32-22 64 0" fill="none" stroke="#0f1e64" stroke-width="3"/><path d="M166 34q32-22 64 0" fill="none" stroke="#0f1e64" stroke-width="3"/>' + t(88, 14, '+2', 16, '#0f1e64') + t(198, 14, '+2', 16, '#0f1e64')), '2, 4, 6, 8', ['2, 3, 4, 5', '2, 5, 8, 11'], 'Enrichment: counting by twos'),
    Q('Count backward. Twenty, nineteen, blank, blank, sixteen, fifteen. Which two numbers fill the spaces in the right order?', cards([20, 19, null, null, 16, 15], 'purple'), '18, 17', ['17, 18', '18, 16', '19, 18'], 'K.CC.1')
  ]);

  /* ---------- PART 2 review fixes on existing sets (14 Dec) ---------- */
  function P(id, n, o) { var q = K[id].questions[n - 1], k; for (k in o) q[k] = o[k]; }
  function ANS(correct, wrongs) { return { answers: [correct].concat(wrongs), correct: correct }; }
  function pq(id, n, text, correct, wrongs, std, vis) { var o = ANS(correct, wrongs); o.q = text; if (std) o.standard = std; if (vis !== undefined) o.visual = vis; P(id, n, o); }
  function crossed(total, gone) { var i, o = ''; for (i = 0; i < total; i++) { o += shape('star', 30 + i * 44, 34, 17, 'yellow'); if (i >= total - gone) o += '<line x1="' + (12 + i * 44) + '" y1="16" x2="' + (48 + i * 44) + '" y2="52" stroke="#e03a3a" stroke-width="5"/><line x1="' + (48 + i * 44) + '" y1="16" x2="' + (12 + i * 44) + '" y2="52" stroke="#e03a3a" stroke-width="5"/>'; } return svg(total * 44 + 16, 70, o); }
  pq('k-m-03', 8, 'Tap the number seventeen.', '17', ['70', '16', '11'], 'K.CC.3');
  P('k-m-03', 9, { standard: 'K.CC.2' }); P('k-m-03', 10, { standard: 'K.CC.2' });
  pq('k-m-04', 9, 'Start at 2. What number comes next?', '3', ['2', '4', '1'], 'K.CC.2', null);
  pq('k-m-04', 10, 'Start at 6. Count on two more numbers. Where do you stop?', '8', ['7', '9', '6'], 'K.CC.2');
  pq('k-m-07', 7, 'Which group has more, or do they have the same number?', 'Same', ['Red circles', 'Blue squares'], 'K.CC.6');
  pq('k-m-07', 8, 'Do these groups have the same number?', 'Yes', ['No'], 'K.CC.6');
  pq('k-m-07', 10, 'Which group has fewer, or do they have the same number?', 'Same', ['Red circles', 'Blue squares'], 'K.CC.6');
  P('k-m-09', 4, { q: 'Put the red dots and yellow dots together. How many in all?' });
  P('k-m-09', 5, { q: 'Put the red dots and yellow dots together. How many in all?', visual: { type: 'tenframe_add', a: 3, b: 4 } }); pq('k-m-09', 5, 'Put the red dots and yellow dots together. How many in all?', '7', ['6', '8', '5'], 'K.OA.1', { type: 'tenframe_add', a: 3, b: 4 });
  pq('k-m-09', 9, 'There are 2 stars and 3 stars. Which addition sentence matches the picture?', '2 + 3', ['2 − 3', '3 − 2'], 'K.OA.1', svg(330, 90, shape('star', 30, 45, 20, 'yellow') + shape('star', 76, 45, 20, 'yellow') + t(130, 56, '+', 36, '#0f1e64') + shape('star', 185, 45, 20, 'orange') + shape('star', 231, 45, 20, 'orange') + shape('star', 277, 45, 20, 'orange')));
  pq('k-m-13', 8, 'There were 5 stars. 2 are crossed out. Which subtraction sentence matches?', '5 − 2', ['5 + 2', '2 + 3'], 'K.OA.1', crossed(5, 2));
  pq('k-m-17', 3, 'How many tens and ones? This shows a teen number.', '1 ten and 2 ones', ['1 ten and 3 ones', '1 ten and 1 one', '2 tens and 1 one'], 'K.NBT.1');
  pq('k-m-17', 5, 'How many tens and ones? This shows a teen number.', '1 ten and 1 one', ['1 ten and 2 ones', '1 ten and 0 ones', '2 tens and 1 one'], 'K.NBT.1');
  P('k-m-13', 10, { q: 'Solve the subtraction.' });
  [8, 9, 10].forEach(function (n) { P('k-m-18', n, { standard: 'Enrichment: three lengths' }); });
  pq('k-m-23', 2, 'What shape is this?', 'square', ['circle', 'triangle', 'hexagon'], 'K.G.2');
  [6, 7, 8].forEach(function (n) { P('k-m-23', n, { standard: 'K.G.4' }); });
  pq('k-m-23', 9, 'Does this shape have straight sides or corners?', 'neither', ['straight sides', 'corners'], 'K.G.4');
  P('k-m-24', 5, { standard: 'K.G.4' }); P('k-m-24', 6, { standard: 'K.G.4' });
  pq('k-m-24', 7, 'Is this shape flat or solid?', 'flat', ['solid'], 'K.G.3');
  P('k-m-24', 8, { standard: 'K.G.3' });
  pq('k-m-24', 10, 'Which shape has one pointed tip and a round, flat bottom?', 'cone', ['cube', 'sphere', 'cylinder'], 'K.G.4');
})();

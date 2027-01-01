/* FINAL (post-test) banks: k-m-01, 02, 03, 04, 07, 08, 09, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26 and ex-100, ex-skip, ex-fluency5 (each -final); also registers the M039/M040 topics ex-before and ex-numline with their finals. Load AFTER js/questions.js. Not linked from any page.
   Helpers below are copied from questions-k.js so the pictures are identical in style. */
/* FirstStepMath - per-topic Kindergarten quizzes (one quiz per topic page k-m-XX).
   Every question is multiple choice, picture based (SVG pictures drawn here, no emoji),
   and tests only THIS topic's skill and Common Core Kindergarten standard. 13 Dec 2026. */
(function () {
  var K = QUESTIONS.kindergarten;
  var COL = { red: '#e03a3a', blue: '#2f6fe0', green: '#2aa05a', yellow: '#f2b61f', purple: '#8a4fd6', orange: '#f07a1a' };
  var FONT = "font-family=\"Comic Sans MS,Comic Neue,sans-serif\"";

  function svgWrap(w, h, inner) {
    return { type: 'svg', html: '<svg viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" style="max-width:100%;height:auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Picture for the question">' + inner + '</svg>' };
  }
  function star(cx, cy, r, f) {
    var p = [], i;
    for (i = 0; i < 10; i++) { var a = Math.PI * i / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r; p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(' ') + '" fill="' + f + '" stroke="#fff" stroke-width="1"/>';
  }
  function obj(kind, cx, cy, f) {
    if (kind === 'star') return star(cx, cy, 18, f);
    if (kind === 'square') return '<rect x="' + (cx - 15) + '" y="' + (cy - 15) + '" width="30" height="30" rx="4" fill="' + f + '"/>';
    if (kind === 'triangle') return '<polygon points="' + cx + ',' + (cy - 18) + ' ' + (cx + 18) + ',' + (cy + 15) + ' ' + (cx - 18) + ',' + (cy + 15) + '" fill="' + f + '"/>';
    return '<circle cx="' + cx + '" cy="' + cy + '" r="16" fill="' + f + '"/>';
  }
  /* n objects in rows of `per`, optional crossed-out count x (last x items get a red X) */
  function items(n, kind, color, per, x) {
    per = per || 5; x = x || 0;
    var rows = Math.max(1, Math.ceil(n / per)), w = Math.min(n, per) * 46 + 14, h = rows * 46 + 10, s = '', i;
    if (n === 0) return svgWrap(120, 60, '<rect x="6" y="6" width="108" height="48" rx="10" fill="none" stroke="#b9c2e8" stroke-width="3" stroke-dasharray="6 6"/>');
    for (i = 0; i < n; i++) {
      var cx = 30 + (i % per) * 46, cy = 28 + Math.floor(i / per) * 46;
      s += obj(kind, cx, cy, color);
      if (i >= n - x) s += '<line x1="' + (cx - 18) + '" y1="' + (cy - 18) + '" x2="' + (cx + 18) + '" y2="' + (cy + 18) + '" stroke="#111" stroke-width="5"/><line x1="' + (cx + 18) + '" y1="' + (cy - 18) + '" x2="' + (cx - 18) + '" y2="' + (cy + 18) + '" stroke="#111" stroke-width="5"/>';
    }
    return svgWrap(w, h, s);
  }
  function twoGroups(a, b, kindA, kindB) {
    var s = '', i, per = 4, rowsA = Math.ceil(a / per), rowsB = Math.ceil(b / per), h = Math.max(rowsA, rowsB, 1) * 44 + 10;
    for (i = 0; i < a; i++) s += obj(kindA || 'circle', 26 + (i % per) * 42, 26 + Math.floor(i / per) * 44, COL.red);
    for (i = 0; i < b; i++) s += obj(kindB || 'square', 220 + (i % per) * 42, 26 + Math.floor(i / per) * 44, COL.blue);
    s += '<line x1="196" y1="4" x2="196" y2="' + (h - 4) + '" stroke="#b9c2e8" stroke-width="3" stroke-dasharray="5 5"/>';
    return svgWrap(400, h, s);
  }
  function txt(x, y, t, size, fill, anchor) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '" font-size="' + (size || 14) + '" fill="' + (fill || '#222') + '" ' + FONT + '>' + t + '</text>'; }
  function eq(t) { return { type: 'equation', text: t }; }

  function shuffled(a) { var r = a.slice(), i, j, t; for (i = r.length - 1; i > 0; i--) { j = Math.floor(Math.random() * (i + 1)); t = r[i]; r[i] = r[j]; r[j] = t; } return r; }
  /* near-number distractors, distinct, inside [lo,hi] */
  function near(n, lo, hi) {
    var c = [n - 1, n + 1, n - 2, n + 2, n + 3, n - 3], o = [], i;
    for (i = 0; i < c.length && o.length < 3; i++) if (c[i] >= lo && c[i] <= hi && c[i] !== n) o.push(String(c[i]));
    return o;
  }
  function Q(q, visual, correct, wrongs, std) {
    var ans = [String(correct)], i;
    for (i = 0; i < wrongs.length; i++) if (ans.indexOf(String(wrongs[i])) < 0) ans.push(String(wrongs[i]));
    return { q: q, visual: visual, answers: ans, correct: String(correct), standard: std };
  }
  function N(q, visual, n, lo, hi, std) { return Q(q, visual, n, near(n, lo, hi), std); }
  function def(id, title, std, qs) { if (!/-final$/.test(id)) return; K[id] = { title: title, icon: '', difficulty: 1, standard: std, questions: qs }; }

  /* ---------------- K.CC ---------------- */
  var kinds = ['star', 'circle', 'square', 'triangle'], cols = [COL.red, COL.blue, COL.green, COL.purple, COL.orange];
  function many(n, i, std, lo, hi) { var k = kinds[i % 4], c = cols[i % 5]; return N('How many ' + (k === 'star' ? 'stars' : k === 'circle' ? 'circles' : k === 'square' ? 'squares' : 'triangles') + ' are there?', items(n, k, c), n, lo, hi, std); }

  def('k-m-01', 'Count Objects to 10', 'K.CC.4-5', [
    many(3, 0, 'K.CC.5', 1, 6), many(5, 1, 'K.CC.5', 2, 8), many(7, 2, 'K.CC.5', 4, 10), many(10, 3, 'K.CC.5', 6, 10), many(4, 0, 'K.CC.5', 1, 8),
    many(8, 1, 'K.CC.5', 5, 10), many(6, 3, 'K.CC.5', 3, 9), many(9, 2, 'K.CC.5', 6, 10), many(2, 1, 'K.CC.5', 1, 5),
    Q('You count a group. The last number you say is 7. How many are in the group?', items(7, 'star', COL.orange), 7, ['6', '8', '5'], 'K.CC.4')
  ]);

  function numWord(n) { return ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'][n]; }

  def('k-m-02', 'Numbers 0 to 10: Know Them and Write Them', 'K.CC.3', [
    N('How many are there? Pick the number that shows how many.', items(0, 'circle', COL.red), 0, 0, 4, 'K.CC.3'),
    N('How many are there? Pick the number that shows how many.', items(4, 'star', COL.red), 4, 1, 8, 'K.CC.3'),
    N('How many are there? Pick the number that shows how many.', items(9, 'square', COL.blue), 9, 5, 10, 'K.CC.3'),
    N('How many are there? Pick the number that shows how many.', items(6, 'triangle', COL.green), 6, 3, 9, 'K.CC.3'),
    Q('Which number says "seven"?', null, 7, ['1', '6', '9'], 'K.CC.3'),
    Q('Which number says "zero"? It means none.', null, 0, ['1', '10', '2'], 'K.CC.3'),
    Q('Which word says 5?', null, 'five', ['four', 'nine', 'six'], 'K.CC.3'),
    Q('Which number is this word? "eight"', null, 8, ['3', '5', '9'], 'K.CC.3'),
    N('Count the dots in the ten frame. Which number shows how many?', { type: 'tenframe', filled: 8, max: 10 }, 8, 4, 10, 'K.CC.3'),
    N('Count the dots in the ten frame. Which number shows how many?', { type: 'tenframe', filled: 3, max: 10 }, 3, 1, 7, 'K.CC.4')
  ]);

  function teenPic(n, c) {
    var s = '', i; for (i = 0; i < n; i++) s += obj('circle', 22 + (i % 10) * 36, 24 + Math.floor(i / 10) * 40, c);
    return svgWrap(384, n > 10 ? 88 : 48, s);
  }
  def('k-m-03', 'Numbers 11 to 20', 'K.CC.1-3', [
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(13, COL.red), 13, 10, 20, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(16, COL.blue), 16, 11, 20, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(11, COL.green), 11, 10, 18, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(18, COL.purple), 18, 11, 20, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(20, COL.orange), 20, 14, 20, 'K.CC.3'),
    Q('Which number says "fifteen"?', null, 15, ['5', '50', '14'], 'K.CC.3'),
    Q('Which number says "twelve"?', null, 12, ['2', '21', '13'], 'K.CC.3'),
    Q('Which word says 17?', null, 'seventeen', ['seventy', 'sixteen', 'eleven'], 'K.CC.3'),
    N('Count by ones. What comes next? 11, 12, 13, ?', null, 14, 11, 18, 'K.CC.1'),
    N('Count by ones. What comes next? 16, 17, 18, ?', null, 19, 14, 20, 'K.CC.1')
  ]);

  def('k-m-04', 'Count On and One More', 'K.CC.2', [
    N('What is one more than 4?', { type: 'numberline', min: 0, max: 10, mark: 4 }, 5, 1, 9, 'K.CC.2'),
    N('What is one more than 7?', { type: 'numberline', min: 0, max: 10, mark: 7 }, 8, 3, 10, 'K.CC.2'),
    N('Start at 3. Count on: 3, 4, 5, ?', null, 6, 3, 9, 'K.CC.2'),
    N('Start at 8. Count on: 8, 9, ?', null, 10, 6, 12, 'K.CC.2'),
    N('Count on from 5: 5, 6, 7, 8, ?', null, 9, 6, 12, 'K.CC.2'),
    N('Start at 12. What is one more?', null, 13, 10, 18, 'K.CC.2'),
    N('Start at 15. Count on: 15, 16, ?', null, 17, 13, 20, 'K.CC.2'),
    N('Start at 9. What is one more than 9?', null, 10, 6, 13, 'K.CC.2'),
    N('You have 2 stars. You get one more. How many now? Count on from 2.', items(2, 'star', COL.yellow), 3, 1, 6, 'K.CC.2'),
    N('Count on from 6. Say 6, then 7, 8. Where do you stop if you count on 2 more?', { type: 'numberline', min: 4, max: 10, mark: 6 }, 8, 5, 10, 'K.CC.2')
  ]);

  function cmpQ(q, a, b, std) { return Q(q, twoGroups(a, b, 'circle', 'square'), a > b ? 'Red circles' : (b > a ? 'Blue squares' : 'Same'), ['Red circles', 'Blue squares', 'Same'].filter(function (x) { return x !== (a > b ? 'Red circles' : (b > a ? 'Blue squares' : 'Same')); }), std); }
  function cmpLess(q, a, b, std) { var c = a < b ? 'Red circles' : (b < a ? 'Blue squares' : 'Same'); return Q(q, twoGroups(a, b, 'circle', 'square'), c, ['Red circles', 'Blue squares', 'Same'].filter(function (x) { return x !== c; }), std); }
  def('k-m-07', 'More, Less, Equal', 'K.CC.6', [
    cmpQ('Which group has MORE?', 6, 3, 'K.CC.6'), cmpQ('Which group has MORE?', 2, 5, 'K.CC.6'), cmpQ('Which group has MORE?', 7, 4, 'K.CC.6'),
    cmpLess('Which group has FEWER?', 5, 8, 'K.CC.6'), cmpLess('Which group has FEWER?', 9, 6, 'K.CC.6'), cmpLess('Which group has FEWER?', 3, 7, 'K.CC.6'),
    cmpQ('Which group has MORE?', 4, 4, 'K.CC.6'), cmpQ('Are the groups equal? Pick the group with more, or Same.', 5, 5, 'K.CC.6'),
    cmpQ('Which group has MORE?', 8, 6, 'K.CC.6'), cmpLess('Which group has FEWER?', 4, 4, 'K.CC.6')
  ]);

  function ord(q, correct, wrongs) { return Q(q, null, correct, wrongs, 'K.CC.7'); }
  def('k-m-08', 'Compare and Order Numbers', 'K.CC.6-7', [
    Q('Which number is GREATER? 12 or 9', null, 12, ['9', 'Same'], 'K.CC.7'),
    Q('Which number is LESS? 14 or 18', null, 14, ['18', 'Same'], 'K.CC.7'),
    Q('Which number is GREATER? 7 or 10', null, 10, ['7', 'Same'], 'K.CC.7'),
    Q('Which number is GREATEST? 4, 9, 6', null, 9, ['4', '6', '5'], 'K.CC.7'),
    Q('Which number is LEAST? 8, 3, 6', null, 3, ['8', '6', '5'], 'K.CC.7'),
    ord('Which shows the numbers in order from smallest to biggest?', '2, 5, 8', ['8, 5, 2', '5, 2, 8', '2, 8, 5']),
    ord('Which shows the numbers in order from smallest to biggest?', '4, 6, 9', ['9, 6, 4', '6, 4, 9', '4, 9, 6']),
    Q('Which symbol goes in the circle? 7 ○ 4', null, '>', ['<', '='], 'K.CC.7'),
    Q('Which symbol goes in the circle? 3 ○ 8', null, '<', ['>', '='], 'K.CC.7'),
    Q('Which number is bigger? Look at the number line.', { type: 'numberline_compare', min: 0, max: 10, a: 3, b: 8 }, 8, ['3', 'Same'], 'K.CC.7')
  ]);

  /* ---------------- K.OA ---------------- */
  function add(a, b, std, vis) { return N(a + ' + ' + b + ' = ?', vis || eq(a + ' + ' + b + ' = ?'), a + b, 0, 12, std); }
  def('k-m-09', 'What Is Adding?', 'K.OA.1', [
    N('Add the groups. How many in all?', twoGroups(2, 1, 'star', 'star'), 3, 1, 7, 'K.OA.1'),
    N('Add the groups. How many in all?', twoGroups(3, 2, 'circle', 'circle'), 5, 2, 8, 'K.OA.1'),
    N('2 and 2 together. How many in all?', twoGroups(2, 2, 'square', 'square'), 4, 1, 7, 'K.OA.1'),
    N('Count all the dots. How many in all?', { type: 'tenframe_add', a: 4, b: 2 }, 6, 3, 9, 'K.OA.1'),
    N('Count all the dots. How many in all?', { type: 'tenframe_add', a: 3, b: 3 }, 6, 3, 9, 'K.OA.1'),
    N('Hold up 4 fingers on one hand and 1 on the other. How many fingers in all?', eq('4 + 1'), 5, 2, 8, 'K.OA.1'),
    N('Which number completes it? 1 + 1 = ?', eq('1 + 1 = ?'), 2, 0, 5, 'K.OA.1'),
    N('Which number completes it? 3 + 1 = ?', eq('3 + 1 = ?'), 4, 1, 7, 'K.OA.1'),
    Q('The + sign means what?', null, 'put together', ['take away', 'count down', 'the same size'], 'K.OA.1'),
    N('Which number completes it? 2 + 4 = ?', eq('2 + 4 = ?'), 6, 3, 9, 'K.OA.1')
  ]);
  def('k-m-10', 'Adding Within 5 and 10', 'K.OA.1-2', [
    add(2, 3, 'K.OA.2'), add(1, 4, 'K.OA.2'), add(3, 2, 'K.OA.2'), add(4, 1, 'K.OA.2'),
    add(5, 3, 'K.OA.2'), add(6, 2, 'K.OA.2'), add(4, 4, 'K.OA.2'), add(7, 3, 'K.OA.2'), add(5, 5, 'K.OA.2'), add(6, 4, 'K.OA.2')
  ]);
  function story(q, a, b, std) { return N(q, null, a + b, 1, 11, std); }
  def('k-m-11', 'Addition Stories', 'K.OA.2', [
    story('3 frogs sit on a log. 2 more frogs jump on. How many frogs in all?', 3, 2),
    story('Mia has 4 red crayons and 3 blue crayons. How many crayons in all?', 4, 3),
    story('There are 2 ducks in a pond. 5 more ducks come. How many ducks now?', 2, 5),
    story('Tom has 6 apples. He picks 2 more. How many apples now?', 6, 2),
    story('There are 1 dog and 4 cats. How many animals in all?', 1, 4),
    story('Lily has 5 stickers. Her friend gives her 3 more. How many stickers now?', 5, 3),
    story('4 birds are in a tree. 4 more birds fly in. How many birds in all?', 4, 4),
    story('Sam has 3 cars. Dad gives him 6 more. How many cars now?', 3, 6),
    story('There are 7 kids on the bus. 2 more get on. How many kids now?', 7, 2),
    story('A garden has 5 flowers. 5 more grow. How many flowers in all?', 5, 5)
  ].map(function (x) { x.standard = 'K.OA.2'; return x; }));

  function bond(total, part, std, vis) { return N(part + ' and ? make ' + total + '.', vis || eq(part + ' + ? = ' + total), total - part, 0, total, std); }
  def('k-m-12', 'Number Bonds: Make 5, Make 10, Missing Part', 'K.OA.3-4', [
    bond(5, 2, 'K.OA.3'), bond(5, 4, 'K.OA.3'), bond(5, 1, 'K.OA.3'), bond(5, 3, 'K.OA.3'),
    N('How many more dots to make 10?', { type: 'tenframe', filled: 7, max: 10 }, 3, 1, 9, 'K.OA.4'),
    N('How many more dots to make 10?', { type: 'tenframe', filled: 4, max: 10 }, 6, 2, 9, 'K.OA.4'),
    N('How many more dots to make 10?', { type: 'tenframe', filled: 9, max: 10 }, 1, 0, 5, 'K.OA.4'),
    bond(10, 8, 'K.OA.4'), bond(10, 5, 'K.OA.4'),
    Q('Which two numbers make 10 together?', null, '6 and 4', ['6 and 3', '5 and 4', '7 and 2'], 'K.OA.4')
  ]);

  function sub(a, b, std) { return N(a + ' − ' + b + ' = ?', eq(a + ' − ' + b + ' = ?'), a - b, 0, 10, std); }
  function cross(n, x, kind, c, q) { return N(q || ('There were ' + n + '. ' + x + ' crossed out. How many are left?'), items(n, kind, c, 5, x), n - x, 0, 10, 'K.OA.1'); }
  def('k-m-13', 'What Is Subtracting?', 'K.OA.1', [
    cross(5, 2, 'star', COL.red), cross(4, 1, 'circle', COL.blue), cross(6, 3, 'square', COL.green), cross(3, 2, 'triangle', COL.purple),
    cross(7, 4, 'star', COL.orange), cross(5, 4, 'circle', COL.red), cross(8, 3, 'square', COL.blue),
    Q('The − sign means what?', null, 'take away', ['put together', 'count on', 'the same size'], 'K.OA.1'),
    N('You have 4 stars. Take away 2. How many are left?', items(4, 'star', COL.yellow, 5, 2), 2, 0, 6, 'K.OA.1'),
    N('2 − 1 = ?', eq('2 − 1 = ?'), 1, 0, 4, 'K.OA.1')
  ]);
  def('k-m-14', 'Subtracting Within 5 and 10', 'K.OA.2', [
    sub(5, 2, 'K.OA.2'), sub(4, 3, 'K.OA.2'), sub(5, 5, 'K.OA.2'), sub(3, 1, 'K.OA.2'),
    sub(8, 3, 'K.OA.2'), sub(9, 4, 'K.OA.2'), sub(10, 2, 'K.OA.2'), sub(7, 5, 'K.OA.2'), sub(6, 6, 'K.OA.2'), sub(10, 7, 'K.OA.2')
  ]);
  function sstory(q, a, b) { var r = N(q, null, a - b, 0, 10, 'K.OA.2'); return r; }
  def('k-m-15', 'Subtraction Stories', 'K.OA.2', [
    sstory('Kate has 5 stickers. She gives 2 away. How many are left?', 5, 2),
    sstory('Mom has 6 balloons. 3 pop. How many are left?', 6, 3),
    sstory('There are 4 birds. 1 flies away. How many stay?', 4, 1),
    sstory('8 ducks are in a pond. 5 swim away. How many stay?', 8, 5),
    sstory('Sam has 9 grapes. He eats 4. How many are left?', 9, 4),
    sstory('There are 7 cookies. The kids eat 6. How many are left?', 7, 6),
    sstory('Lily has 10 crayons. She loses 3. How many are left?', 10, 3),
    sstory('5 frogs sit on a log. 5 jump off. How many are left?', 5, 5),
    sstory('There are 3 puppies. 2 go home. How many are left?', 3, 2),
    sstory('A box has 8 blocks. Tom takes out 2. How many are left?', 8, 2)
  ]);

  /* ---------------- K.NBT ---------------- */
  function tn(n) { var o = n - 10; return Q('How many tens and ones? This shows a teen number.', { type: 'base10', tens: 1, ones: o }, '1 ten and ' + o + ' ones', ['1 ten and ' + (o + 1) + ' ones', '1 ten and ' + Math.max(0, o - 1) + ' ones', o + ' tens and 1 one'].filter(function (x, i, a) { return x !== '1 ten and ' + o + ' ones'; }), 'K.NBT.1'); }
  def('k-m-17', 'Tens and Ones: Teen Numbers', 'K.NBT.1', [
    tn(13), tn(15), tn(12), tn(18), tn(11),
    Q('14 is 1 ten and how many ones?', null, 4, ['1', '10', '5'], 'K.NBT.1'),
    Q('17 is 1 ten and how many ones?', null, 7, ['1', '10', '6'], 'K.NBT.1'),
    Q('Which number is 1 ten and 6 ones?', null, 16, ['61', '15', '10'], 'K.NBT.1'),
    Q('Which number is 1 ten and 9 ones?', null, 19, ['91', '18', '10'], 'K.NBT.1'),
    Q('10 + 2 = ?  Which teen number is that?', eq('10 + 2 = ?'), 12, ['2', '20', '11'], 'K.NBT.1')
  ]);

  /* ---------------- K.MD ---------------- */
  function bars(list, horizontal) {
    var s = '', i, W = horizontal ? 300 : 60 + list.length * 90, H = horizontal ? 40 + list.length * 46 : 190;
    list.forEach(function (b, i) {
      if (horizontal) s += '<rect x="10" y="' + (14 + i * 46) + '" width="' + (b.v * 24) + '" height="30" rx="6" fill="' + COL[b.c] + '"/>';
      else s += '<rect x="' + (30 + i * 90) + '" y="' + (176 - b.v * 26) + '" width="50" height="' + (b.v * 26) + '" rx="6" fill="' + COL[b.c] + '"/>';
    });
    if (!horizontal) s += '<line x1="12" y1="177" x2="' + (W - 8) + '" y2="177" stroke="#444" stroke-width="3"/>';
    return svgWrap(W, H, s);
  }
  function cn(c) { return c.charAt(0).toUpperCase() + c.slice(1); }
  function longer(list, word, kind) { /* kind 'long'|'short'|'tall'|'small' */
    var horizontal = (word === 'longer' || word === 'shorter' || word === 'longest' || word === 'shortest');
    var vals = list.map(function (b) { return b.v; });
    var pick = (word === 'longer' || word === 'taller' || word === 'longest' || word === 'tallest') ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
    var winner = list.filter(function (b) { return b.v === pick; })[0];
    return Q('Which one is ' + word + '?', bars(list, horizontal), cn(winner.c), list.filter(function (b) { return b !== winner; }).map(function (b) { return cn(b.c); }), 'K.MD.2');
  }
  /* balance scale: heavier pan lower. left color / right color */
  function scale(lc, rc, heavier) { /* heavier: 'left'|'right'|'same' */
    var tilt = heavier === 'same' ? 0 : (heavier === 'left' ? 14 : -14), ly = 52 + tilt, ry = 52 - tilt, s = '';
    s += '<line x1="150" y1="30" x2="150" y2="150" stroke="#555" stroke-width="6"/><rect x="110" y="150" width="80" height="10" rx="4" fill="#555"/>';
    s += '<line x1="40" y1="' + ly + '" x2="260" y2="' + ry + '" stroke="#555" stroke-width="6"/>';
    s += '<rect x="14" y="' + (ly + 6) + '" width="52" height="8" rx="3" fill="#888"/><rect x="234" y="' + (ry + 6) + '" width="52" height="8" rx="3" fill="#888"/>';
    s += '<rect x="26" y="' + (ly - 26) + '" width="28" height="28" rx="4" fill="' + COL[lc] + '"/><rect x="246" y="' + (ry - 26) + '" width="28" height="28" rx="4" fill="' + COL[rc] + '"/>';
    return svgWrap(300, 170, s);
  }
  function cup(x, w, h, fill, color) {
    var y = 150 - h, wl = 150 - h * fill;
    return '<path d="M' + x + ' ' + y + ' L' + (x + w) + ' ' + y + ' L' + (x + w - 8) + ' 150 L' + (x + 8) + ' 150 Z" fill="' + (fill === 0 ? COL[color] : '#f4f7ff') + '" fill-opacity="' + (fill === 0 ? '0.55' : '1') + '" stroke="#555" stroke-width="3"/>' +
      (fill > 0 ? '<path d="M' + (x + 3 + (1 - fill) * 0) + ' ' + wl + ' L' + (x + w - 3) + ' ' + wl + ' L' + (x + w - 8) + ' 148 L' + (x + 8) + ' 148 Z" fill="' + COL[color] + '" opacity="0.85"/>' : '');
  }
  function capQ(q, list, bestIdx, std) { /* list [{w,h,fill,c}] choose by color */
    var s = '', xs = list.length === 2 ? [40, 200] : [20, 120, 220];
    list.forEach(function (c, i) { s += cup(xs[i], c.w, c.h, c.fill, c.c) ; });
    return Q(q, svgWrap(300, 160, s), cn(list[bestIdx].c), list.filter(function (x, i) { return i !== bestIdx; }).map(function (x) { return cn(x.c); }), std || 'K.MD.2');
  }
  def('k-m-18', 'Long, Short, Tall: Compare Lengths and Heights', 'K.MD.1-2', [
    longer([{ c: 'red', v: 9 }, { c: 'blue', v: 5 }], 'longer'),
    longer([{ c: 'green', v: 4 }, { c: 'purple', v: 8 }], 'longer'),
    longer([{ c: 'red', v: 3 }, { c: 'blue', v: 7 }], 'shorter'),
    longer([{ c: 'orange', v: 8 }, { c: 'green', v: 2 }], 'shorter'),
    longer([{ c: 'red', v: 6 }, { c: 'blue', v: 3 }], 'taller'),
    longer([{ c: 'green', v: 2 }, { c: 'purple', v: 5 }], 'taller'),
    longer([{ c: 'red', v: 5 }, { c: 'blue', v: 2 }], 'shorter'),
    longer([{ c: 'red', v: 4 }, { c: 'blue', v: 9 }, { c: 'green', v: 6 }], 'longest'),
    longer([{ c: 'red', v: 3 }, { c: 'blue', v: 6 }, { c: 'green', v: 4 }], 'tallest'),
    longer([{ c: 'orange', v: 7 }, { c: 'purple', v: 2 }, { c: 'yellow', v: 5 }], 'shortest')
  ]);
  def('k-m-19', 'Weight and Capacity: Heavy, Light, Holds More', 'K.MD.1-2', [
    Q('Which side is heavier? The lower side is heavier.', scale('red', 'blue', 'left'), 'Red', ['Blue', 'Same'], 'K.MD.2'),
    Q('Which side is heavier? The lower side is heavier.', scale('red', 'blue', 'right'), 'Blue', ['Red', 'Same'], 'K.MD.2'),
    Q('Which side is lighter? The higher side is lighter.', scale('green', 'orange', 'left'), 'Orange', ['Green', 'Same'], 'K.MD.2'),
    Q('Which side is lighter? The higher side is lighter.', scale('purple', 'red', 'right'), 'Purple', ['Red', 'Same'], 'K.MD.2'),
    Q('The scale is level. What does that tell you?', scale('red', 'blue', 'same'), 'They weigh the same', ['Red is heavier', 'Blue is heavier'], 'K.MD.1'),
    capQ('Which cup has MORE water?', [{ w: 80, h: 100, fill: 0.9, c: 'blue' }, { w: 80, h: 100, fill: 0.3, c: 'red' }], 0),
    capQ('Which cup has LESS water?', [{ w: 80, h: 100, fill: 0.2, c: 'green' }, { w: 80, h: 100, fill: 0.8, c: 'purple' }], 0),
    capQ('Which container HOLDS MORE?', [{ w: 70, h: 60, fill: 0, c: 'red' }, { w: 90, h: 130, fill: 0, c: 'blue' }], 1),
    capQ('Which container HOLDS LESS?', [{ w: 100, h: 130, fill: 0, c: 'orange' }, { w: 60, h: 70, fill: 0, c: 'green' }], 1),
    capQ('Which cup is FULL?', [{ w: 80, h: 100, fill: 1, c: 'blue' }, { w: 80, h: 100, fill: 0.4, c: 'red' }], 0)
  ]);

  /* measure with units: object bar with cubes underneath */
  function measure(n, name, c) {
    var u = 36, s = '<rect x="20" y="14" width="' + (n * u) + '" height="26" rx="5" fill="' + COL[c] + '"/>', i;
    for (i = 0; i < n; i++) s += '<rect x="' + (20 + i * u) + '" y="52" width="' + u + '" height="' + u + '" fill="#fff6c8" stroke="#c9a100" stroke-width="2.5"/>';
    return svgWrap(n * u + 40, 100, s);
  }
  def('k-m-20', 'Measure It: Blocks and the Right Tool', 'K.MD.2', [
    N('How many blocks long is the red bar? Count the blocks under it.', measure(4, 'bar', 'red'), 4, 1, 9, 'K.MD.2'),
    N('How many blocks long is the blue bar? Count the blocks under it.', measure(6, 'bar', 'blue'), 6, 2, 10, 'K.MD.2'),
    N('How many blocks long is the green bar? Count the blocks under it.', measure(3, 'bar', 'green'), 3, 1, 8, 'K.MD.2'),
    N('How many blocks long is the purple bar? Count the blocks under it.', measure(8, 'bar', 'purple'), 8, 4, 10, 'K.MD.2'),
    N('How many blocks long is the orange bar? Count the blocks under it.', measure(5, 'bar', 'orange'), 5, 2, 9, 'K.MD.2'),
    N('How many blocks long is the red bar? Count the blocks under it.', measure(7, 'bar', 'red'), 7, 3, 10, 'K.MD.2'),
    Q('You want to know how long your desk is. Which tool helps?', null, 'a ruler', ['a cup', 'a clock', 'a scale'], 'K.MD.1'),
    Q('You want to know how heavy a book is. Which tool helps?', null, 'a scale', ['a ruler', 'a cup', 'a clock'], 'K.MD.1'),
    Q('Start at the left edge when you measure. Where do the blocks start?', measure(4, 'bar', 'blue'), 'at the left end of the bar', ['in the middle of the bar', 'past the end of the bar'], 'K.MD.2'),
    Q('Blocks must have no gaps. Which is the right way to measure?', null, 'blocks touching, end to end', ['blocks spread far apart', 'blocks piled up high'], 'K.MD.2')
  ]);

  /* sorting and counting: mixed colored shapes */
  function mixed(spec) { /* [{k,c}] */
    var s = '', i; spec.forEach(function (o, i) { s += obj(o.k, 30 + (i % 6) * 46, 28 + Math.floor(i / 6) * 46, COL[o.c]); });
    return svgWrap(300, Math.ceil(spec.length / 6) * 46 + 10, s);
  }
  var sortA = [{ k: 'circle', c: 'red' }, { k: 'circle', c: 'blue' }, { k: 'circle', c: 'red' }, { k: 'square', c: 'blue' }, { k: 'circle', c: 'red' }, { k: 'square', c: 'blue' }, { k: 'circle', c: 'green' }, { k: 'square', c: 'red' }];
  var sortB = [{ k: 'star', c: 'yellow' }, { k: 'triangle', c: 'green' }, { k: 'star', c: 'yellow' }, { k: 'triangle', c: 'green' }, { k: 'triangle', c: 'green' }, { k: 'star', c: 'purple' }, { k: 'triangle', c: 'green' }];
  function cnt(arr, f) { return arr.filter(f).length; }
  def('k-m-21', 'Sorting and Counting Groups', 'K.MD.3', [
    N('Sort by color. How many are red?', mixed(sortA), cnt(sortA, function (o) { return o.c === 'red'; }), 1, 7, 'K.MD.3'),
    N('Sort by color. How many are blue?', mixed(sortA), cnt(sortA, function (o) { return o.c === 'blue'; }), 1, 7, 'K.MD.3'),
    N('Sort by shape. How many are circles?', mixed(sortA), cnt(sortA, function (o) { return o.k === 'circle'; }), 2, 8, 'K.MD.3'),
    N('Sort by shape. How many are squares?', mixed(sortA), cnt(sortA, function (o) { return o.k === 'square'; }), 1, 6, 'K.MD.3'),
    Q('Which color has the MOST?', mixed(sortA), 'Red', ['Blue', 'Green'], 'K.MD.3'),
    Q('Which color has the FEWEST?', mixed(sortA), 'Green', ['Red', 'Blue'], 'K.MD.3'),
    N('Sort by shape. How many are triangles?', mixed(sortB), cnt(sortB, function (o) { return o.k === 'triangle'; }), 1, 7, 'K.MD.3'),
    N('Sort by color. How many are yellow?', mixed(sortB), cnt(sortB, function (o) { return o.c === 'yellow'; }), 1, 6, 'K.MD.3'),
    Q('Which shape has the MOST?', mixed(sortB), 'Triangles', ['Stars', 'Same'], 'K.MD.3'),
    N('How many shapes are there in all?', mixed(sortB), sortB.length, 4, 10, 'K.MD.3')
  ]);

  /* graphs */
  var GR = { A: [{ c: 'red', v: 5 }, { c: 'blue', v: 3 }, { c: 'green', v: 4 }], B: [{ c: 'yellow', v: 2 }, { c: 'purple', v: 6 }, { c: 'orange', v: 4 }] };
  function pictureGraph(list, kind) {
    var s = '', W = 330, rows = list.length, i, j;
    list.forEach(function (b, i) {
      s += txt(8, 40 + i * 50, cn(b.c), 15, '#222', 'start');
      for (j = 0; j < b.v; j++) s += obj(kind || 'square', 90 + j * 38, 34 + i * 50, COL[b.c]).replace(/r="16"/, 'r="14"');
    });
    return svgWrap(W, rows * 50 + 14, s);
  }
  function barGraph(list) {
    var s = '', W = 330, H = 220, i, v, max = 7;
    for (v = 0; v <= max; v++) { var y = 190 - v * 24; s += '<line x1="40" y1="' + y + '" x2="320" y2="' + y + '" stroke="#e1e6f5" stroke-width="1.5"/>' + txt(30, y + 5, v, 12, '#333', 'end'); }
    list.forEach(function (b, i) {
      var x = 70 + i * 90;
      s += '<rect x="' + x + '" y="' + (190 - b.v * 24) + '" width="48" height="' + (b.v * 24) + '" rx="4" fill="' + COL[b.c] + '"/>' + txt(x + 24, 210, cn(b.c), 13);
    });
    return svgWrap(W, H, s);
  }
  function gq(q, vis, ans, wrong) { return Q(q, vis, ans, wrong, 'K.MD.3'); }
  def('k-m-22', 'Graphs: Picture Graphs and Bar Graphs', 'K.MD.3', [
    N('Picture graph: each square is 1. How many red?', pictureGraph(GR.A), 5, 1, 8, 'K.MD.3'),
    N('Picture graph: each square is 1. How many blue?', pictureGraph(GR.A), 3, 1, 8, 'K.MD.3'),
    gq('Picture graph: which color has the MOST?', pictureGraph(GR.B), 'Purple', ['Yellow', 'Orange']),
    gq('Picture graph: which color has the FEWEST?', pictureGraph(GR.B), 'Yellow', ['Purple', 'Orange']),
    N('Picture graph: how many orange?', pictureGraph(GR.B, 'circle'), 4, 1, 8, 'K.MD.3'),
    N('Bar graph: how many green?', barGraph(GR.A), 4, 1, 7, 'K.MD.3'),
    N('Bar graph: how many purple?', barGraph(GR.B), 6, 2, 7, 'K.MD.3'),
    gq('Bar graph: which bar is the TALLEST?', barGraph(GR.A), 'Red', ['Blue', 'Green']),
    gq('Bar graph: which bar is the SHORTEST?', barGraph(GR.A), 'Blue', ['Red', 'Green']),
    N('Bar graph: how many yellow?', barGraph(GR.B), 2, 1, 6, 'K.MD.3')
  ]);

  /* ---------------- K.G ---------------- */
  function sh(name, q, correct, wrong) { return Q(q || 'What shape is this?', { type: 'shape', name: name }, correct, wrong, 'K.G.2'); }
  def('k-m-23', 'Flat Shapes: Circle, Square, Triangle, Rectangle, Hexagon', 'K.G.2', [
    sh('circle', null, 'circle', ['square', 'triangle', 'hexagon']), sh('square', null, 'square', ['rectangle', 'circle', 'triangle']),
    sh('triangle', null, 'triangle', ['square', 'circle', 'hexagon']), sh('rectangle', null, 'rectangle', ['square', 'circle', 'triangle']),
    sh('hexagon', null, 'hexagon', ['circle', 'square', 'rectangle']),
    sh('triangle', 'How many sides does this shape have?', 3, ['2', '4', '5']),
    sh('square', 'How many corners does this shape have?', 4, ['3', '5', '0']),
    sh('hexagon', 'How many sides does this shape have?', 6, ['4', '5', '8']),
    sh('circle', 'Does this shape have straight sides or corners?', 'no sides and no corners', ['3 sides', '4 corners']),
    sh('rectangle', 'This shape has 4 sides. Two are long and two are short. What is it?', 'rectangle', ['circle', 'triangle', 'hexagon'])
  ].map(function (x) { x.answers = x.answers.map(String); x.correct = String(x.correct); return x; }));

  /* solid shapes drawn in SVG */
  function solid(name) {
    var s = '';
    if (name === 'sphere') s = '<defs><radialGradient id="sp" cx="35%" cy="30%"><stop offset="0" stop-color="#ffb3b3"/><stop offset="1" stop-color="#d33"/></radialGradient></defs><circle cx="80" cy="80" r="60" fill="url(#sp)"/>';
    if (name === 'cube') s = '<polygon points="30,50 100,50 100,120 30,120" fill="#7fb0ff"/><polygon points="30,50 60,25 130,25 100,50" fill="#b7d3ff"/><polygon points="100,50 130,25 130,95 100,120" fill="#4a85e0"/>';
    if (name === 'cone') s = '<polygon points="80,15 30,125 130,125" fill="#f5a34a"/><ellipse cx="80" cy="125" rx="50" ry="14" fill="#d9822b"/>';
    if (name === 'cylinder') s = '<rect x="35" y="35" width="90" height="95" fill="#5cc38a"/><ellipse cx="80" cy="130" rx="45" ry="14" fill="#3ea06b"/><ellipse cx="80" cy="35" rx="45" ry="14" fill="#8ee0b0"/>';
    return svgWrap(160, 160, s);
  }
  function sol(name, q, c, w) { return Q(q || 'What solid shape is this?', solid(name), c, w, 'K.G.2'); }
  def('k-m-24', 'Solid Shapes: Cube, Sphere, Cone, Cylinder', 'K.G.2', [
    sol('sphere', null, 'sphere', ['cube', 'cone', 'cylinder']), sol('cube', null, 'cube', ['sphere', 'cone', 'cylinder']),
    sol('cone', null, 'cone', ['cube', 'sphere', 'cylinder']), sol('cylinder', null, 'cylinder', ['cube', 'sphere', 'cone']),
    sol('sphere', 'Which solid shape can roll in every direction?', 'sphere', ['cube', 'cone', 'cylinder']),
    sol('cube', 'Which solid shape has 6 flat square faces?', 'cube', ['sphere', 'cone', 'cylinder']),
    Q('This is a flat shape. Is it flat or solid?', { type: 'shape', name: 'circle' }, 'flat', ['solid'], 'K.G.2'),
    Q('Is this shape flat or solid?', solid('cube'), 'solid', ['flat'], 'K.G.2'),
    sol('cylinder', 'Which solid shape looks like a can?', 'cylinder', ['cube', 'sphere', 'cone']),
    sol('cone', 'Which solid shape has one point at the top?', 'cone', ['cube', 'sphere', 'cylinder'])
  ]);

  /* position words: star and square scene */
  function scene(kind) {
    var sq = '<rect x="100" y="70" width="80" height="80" rx="6" fill="' + COL.blue + '"/>', st = function (x, y) { return star(x, y, 26, COL.yellow).replace('stroke="#fff"', 'stroke="#b88a00"'); }, s = '';
    if (kind === 'above') s = sq + st(140, 34);
    if (kind === 'below') s = '<rect x="100" y="20" width="80" height="60" rx="6" fill="' + COL.blue + '"/>' + st(140, 124);
    if (kind === 'beside') s = sq + st(224, 110);
    if (kind === 'behind') s = st(140, 66) + '<rect x="100" y="86" width="80" height="64" rx="6" fill="' + COL.blue + '"/>';
    if (kind === 'front') s = sq + st(140, 122);
    if (kind === 'inside') s = '<rect x="70" y="30" width="140" height="120" rx="10" fill="#eef3ff" stroke="' + COL.blue + '" stroke-width="6"/>' + st(140, 90);
    return svgWrap(280, 170, s);
  }
  var POS = ['above', 'below', 'beside', 'behind', 'in front of', 'inside'], posKey = { 'above': 'above', 'below': 'below', 'beside': 'beside', 'behind': 'behind', 'in front of': 'front', 'inside': 'inside' };
  function pos(w, other) { return Q('Where is the star? It is ______ the blue box.', scene(posKey[w]), w, other, 'K.G.1'); }
  def('k-m-25', 'Where Is It? Position Words', 'K.G.1', [
    pos('above', ['below', 'beside', 'inside']), pos('below', ['above', 'beside', 'behind']), pos('beside', ['above', 'inside', 'below']),
    pos('behind', ['in front of', 'beside', 'above']), pos('in front of', ['behind', 'beside', 'below']), pos('inside', ['above', 'beside', 'behind']),
    pos('above', ['inside', 'behind', 'in front of']), pos('below', ['inside', 'beside', 'in front of']),
    pos('beside', ['behind', 'in front of', 'inside']), pos('in front of', ['above', 'inside', 'beside'])
  ]);

  /* compose / build / compare shapes */
  function joinPic(kind) {
    var s = '';
    if (kind === 'rect2sq') s = '<rect x="40" y="40" width="70" height="70" fill="' + COL.blue + '" stroke="#fff" stroke-width="3"/><rect x="110" y="40" width="70" height="70" fill="' + COL.green + '" stroke="#fff" stroke-width="3"/>';
    if (kind === 'sq2tri') s = '<polygon points="40,110 40,30 120,110" fill="' + COL.red + '" stroke="#fff" stroke-width="3"/><polygon points="120,30 120,110 40,30" fill="' + COL.orange + '" stroke="#fff" stroke-width="3"/>';
    if (kind === 'hex') s = '<polygon points="60,20 120,20 150,70 120,120 60,120 30,70" fill="' + COL.purple + '"/><line x1="30" y1="70" x2="150" y2="70" stroke="#fff" stroke-width="4"/>';
    return svgWrap(210, 140, s);
  }
  def('k-m-26', 'Compare, Build and Join Shapes', 'K.G.4-6', [
    Q('Two squares are joined side by side. What bigger shape do they make?', joinPic('rect2sq'), 'rectangle', ['circle', 'triangle', 'hexagon'], 'K.G.6'),
    Q('Two triangles are joined. What bigger shape do they make?', joinPic('sq2tri'), 'square', ['circle', 'hexagon', 'rectangle'], 'K.G.6'),
    Q('How many sides does a square have?', { type: 'shape', name: 'square' }, 4, ['3', '5', '6'], 'K.G.4'),
    Q('Which shape has 3 sides and 3 corners?', null, 'triangle', ['square', 'circle', 'rectangle'], 'K.G.4'),
    Q('Which shape has 4 sides that are all the same length?', null, 'square', ['rectangle', 'triangle', 'circle'], 'K.G.4'),
    Q('Which shape has 4 sides, 2 long and 2 short?', null, 'rectangle', ['square', 'triangle', 'hexagon'], 'K.G.4'),
    Q('You build a house with a square and a triangle on top. Which shape is the roof?', null, 'triangle', ['circle', 'rectangle', 'hexagon'], 'K.G.5'),
    Q('You can build a shape with sticks and clay balls. What do the clay balls make?', null, 'the corners', ['the sides', 'the middle'], 'K.G.5'),
    Q('A square and a rectangle both have how many corners?', null, 4, ['3', '5', '6'], 'K.G.4'),
    Q('How many sides does a hexagon have?', { type: 'shape', name: 'hexagon' }, 6, ['4', '5', '8'], 'K.G.4')
  ].map(function (x) { x.answers = x.answers.map(String); x.correct = String(x.correct); return x; }));

  /* ---------------- Extra practice unit (more-worksheets) ---------------- */
  var EX = 'Extra practice';
  function seq(q, correct, wrongs, std) { return Q(q, null, correct, wrongs, std || 'K.CC.1'); }
  def('ex-100', 'Counting to 100 by Ones and Tens', 'K.CC.1', [
    seq('Count by ones. What comes next? 28, 29, ?', 30, ['20', '31', '39']),
    seq('Count by ones. What comes next? 49, 50, ?', 51, ['40', '41', '60']),
    seq('What number comes after 59?', 60, ['50', '58', '61']),
    seq('Count by tens. What comes next? 10, 20, 30, ?', 40, ['31', '35', '50']),
    seq('Count by tens. What comes next? 50, 60, ?', 70, ['61', '65', '80']),
    seq('What number comes before 40?', 39, ['41', '30', '38']),
    seq('Count by tens. What comes after 90?', 100, ['91', '99', '110']),
    seq('How many tens do you count to get to 100?', 10, ['5', '9', '100']),
    seq('What number comes after 99?', 100, ['90', '101', '98']),
    seq('Count by ones. What comes next? 73, 74, ?', 75, ['70', '73', '84'])
  ]);
  def('ex-skip', 'Counting Back and Skip Counting by 2s and 5s', EX, [
    seq('Count back. What comes next? 10, 9, 8, ?', 7, ['6', '9', '11'], EX),
    seq('Count back. What comes next? 5, 4, 3, ?', 2, ['1', '3', '6'], EX),
    seq('Count back from 20. 20, 19, ?', 18, ['17', '21', '10'], EX),
    seq('Count back. What comes next? 3, 2, ?', 1, ['0', '3', '4'], EX),
    seq('Count by 2s. What comes next? 2, 4, 6, ?', 8, ['7', '9', '10'], EX),
    seq('Count by 2s. What comes next? 8, 10, ?', 12, ['11', '13', '14'], EX),
    seq('Count by 5s. What comes next? 5, 10, 15, ?', 20, ['16', '25', '30'], EX),
    seq('Count by 5s. What comes next? 20, 25, ?', 30, ['26', '35', '40'], EX),
    seq('Count by 5s. What comes next? 10, 15, ?', 20, ['16', '25', '30'], EX),
    seq('Count by 2s. What comes next? 4, 6, 8, ?', 10, ['9', '11', '12'], EX)
  ]);
  function fact(a, op, b, r) { return Q(a + ' ' + op + ' ' + b + ' = ?', eq(a + ' ' + op + ' ' + b + ' = ?'), r, near(r, 0, 6), 'K.OA.5'); }
  def('ex-fluency5', 'Add and Subtract Within 5 (Quick Facts)', 'K.OA.5', [
    fact(1, '+', 1, 2), fact(2, '+', 1, 3), fact(3, '+', 2, 5), fact(4, '+', 1, 5), fact(2, '+', 2, 4),
    fact(3, '−', 1, 2), fact(5, '−', 2, 3), fact(4, '−', 3, 1), fact(5, '−', 5, 0), fact(3, '+', 0, 3)
  ]);
  /* patterns */
  function patt(list, next) {
    var s = '', i; list.forEach(function (o, i) { s += obj(o.k, 32 + i * 46, 30, COL[o.c]); });
    s += '<rect x="' + (14 + list.length * 46) + '" y="10" width="40" height="40" rx="8" fill="#fff" stroke="#8a97c0" stroke-width="3" stroke-dasharray="5 4"/>' + txt(34 + list.length * 46, 38, '?', 24, '#8a97c0');
    return svgWrap(list.length * 46 + 70, 62, s);
  }
  function pc(ks, cs, n, wrongs, byShape) {
    var list = [], i; for (i = 0; i < n; i++) list.push({ k: ks[i % ks.length], c: cs[i % cs.length] });
    var nx = ks[n % ks.length], nc = cs[n % cs.length];
    return Q('What comes next in the pattern?', patt(list), byShape ? nx : cn(nc), wrongs, EX);
  }
  def('ex-patterns', 'Patterns', EX, [
    pc(['circle'], ['red', 'blue'], 4, ['Green', 'Yellow'], false), pc(['circle'], ['green', 'yellow'], 5, ['Red', 'Blue'], false),
    pc(['square'], ['orange', 'purple'], 6, ['Red', 'Green'], false), pc(['star'], ['red', 'blue', 'blue'], 5, ['Red', 'Green'], false),
    pc(['circle'], ['red', 'red', 'blue'], 5, ['Red', 'Green'], false).constructor === Object ? pc(['circle'], ['red', 'red', 'blue'], 4, ['Blue', 'Green'], false) : null,
    pc(['triangle'], ['green', 'green', 'yellow'], 5, ['Green', 'Blue'], false),
    pc(['circle', 'square'], ['blue'], 4, ['circle', 'star', 'triangle'].filter(function (x) { return x !== 'circle'; }).concat([]), true),
    pc(['star', 'triangle'], ['purple'], 5, ['triangle', 'circle', 'square'], true),
    pc(['circle', 'square', 'triangle'], ['red'], 6, ['square', 'triangle', 'star'], true),
    pc(['square', 'circle', 'circle'], ['orange'], 4, ['circle', 'triangle', 'star'], true)
  ]);
  /* coins */
  var COIN = { penny: { v: '1', r: 28, f: '#c97a3a', n: 'penny' }, nickel: { v: '5', r: 31, f: '#b7bcc4', n: 'nickel' }, dime: { v: '10', r: 24, f: '#c9ced6', n: 'dime' }, quarter: { v: '25', r: 36, f: '#aab0ba', n: 'quarter' } };
  function coinSvg(names) {
    var s = '', w = names.length * 90 + 10;
    names.forEach(function (n, i) { var c = COIN[n], cx = 50 + i * 90; s += '<circle cx="' + cx + '" cy="50" r="' + c.r + '" fill="' + c.f + '" stroke="#6b5a45" stroke-width="3"/>' + txt(cx, 56, c.v + '¢', 18, '#333'); });
    return svgWrap(w, 100, s);
  }
  function coinName(n) { return Q('What is this coin called?', coinSvg([n]), n, Object.keys(COIN).filter(function (x) { return x !== n; }), EX); }
  function coinVal(n) { var v = COIN[n].v; return Q('How many cents is this coin worth?', coinSvg([n]), v, ['1', '5', '10', '25'].filter(function (x) { return x !== v; }), EX); }
  function coinCmp(a, b, most) { var A = COIN[a], B = COIN[b], win = (+A.v > +B.v) === most ? a : b; return Q('Which coin is worth the ' + (most ? 'MOST' : 'LEAST') + '?', coinSvg([a, b]), win, [win === a ? b : a], EX); }
  def('ex-coins', 'Coins', EX, [
    coinName('penny'), coinName('nickel'), coinName('dime'), coinName('quarter'),
    coinVal('penny'), coinVal('nickel'), coinVal('dime'), coinVal('quarter'),
    coinCmp('quarter', 'dime', true), coinCmp('penny', 'nickel', false)
  ]);
  /* clocks */
  function clockSvg(h, m) {
    var cx = 100, cy = 100, s = '<circle cx="100" cy="100" r="90" fill="#fff" stroke="#0f1e64" stroke-width="6"/>', i;
    for (i = 1; i <= 12; i++) { var a = i * Math.PI / 6; s += txt((cx + 68 * Math.sin(a)).toFixed(1), (cy - 68 * Math.cos(a) + 7).toFixed(1), i, 20, '#0f1e64'); }
    var ha = ((h % 12) * 30 + m * 0.5) * Math.PI / 180, ma = m * 6 * Math.PI / 180;
    s += '<line x1="100" y1="100" x2="' + (cx + 40 * Math.sin(ha)).toFixed(1) + '" y2="' + (cy - 40 * Math.cos(ha)).toFixed(1) + '" stroke="#e03a3a" stroke-width="9" stroke-linecap="round"/>';
    s += '<line x1="100" y1="100" x2="' + (cx + 58 * Math.sin(ma)).toFixed(1) + '" y2="' + (cy - 58 * Math.cos(ma)).toFixed(1) + '" stroke="#2f6fe0" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#0f1e64"/>';
    return svgWrap(200, 200, s);
  }
  function ck(h, m) {
    var c = m === 0 ? h + " o'clock" : 'half past ' + h, ws = [], k;
    [h % 12 + 1, (h + 10) % 12 + 1, (h + 4) % 12 + 1].forEach(function (x) { ws.push(m === 0 ? x + " o'clock" : 'half past ' + x); });
    return Q('What time does the clock show? The short red hand is the hour hand.', clockSvg(h, m), c, ws, EX);
  }
  def('ex-clocks', 'Telling Time: O’clock and Half Past', EX, [
    ck(3, 0), ck(7, 0), ck(12, 0), ck(5, 0), ck(9, 0), ck(1, 0), ck(4, 30), ck(8, 30), ck(11, 30),
    Q('Which hand is the SHORT hand? It tells the hour.', clockSvg(2, 0), 'red hand', ['blue hand'], EX)
  ]);

  /* ===== FINAL (post-test) banks, pilot units, 16 Dec 2026: same skill and difficulty order as the PRE quiz, different numbers/arrangements ===== */
  function fc(n, kind, col, per, lo, hi) { var nm = kind === 'star' ? 'stars' : kind === 'circle' ? 'circles' : kind === 'square' ? 'squares' : 'triangles'; return N('How many ' + nm + ' are there?', items(n, kind, col, per), n, lo, hi, 'K.CC.5'); }
  def('k-m-01-final', 'Count Objects to 10 (final)', 'K.CC.4-5', [
    fc(4, 'triangle', COL.green, 4, 1, 8), fc(2, 'star', COL.orange, 4, 1, 5), fc(6, 'circle', COL.purple, 3, 3, 9), fc(8, 'star', COL.blue, 4, 5, 10), fc(5, 'square', COL.red, 5, 2, 8),
    fc(9, 'triangle', COL.orange, 3, 6, 10), fc(3, 'circle', COL.green, 3, 1, 6), fc(10, 'square', COL.purple, 5, 6, 10), fc(7, 'circle', COL.red, 4, 4, 10),
    Q('You count a group. The last number you say is 9. How many are in the group?', items(9, 'circle', COL.blue, 3), 9, ['8', '10', '7'], 'K.CC.4')
  ]);
  def('k-m-07-final', 'More, Less, Equal (final)', 'K.CC.6', [
    cmpQ('Which group has MORE?', 5, 1, 'K.CC.6'), cmpQ('Which group has MORE?', 2, 6, 'K.CC.6'), cmpQ('Which group has MORE?', 8, 5, 'K.CC.6'),
    cmpLess('Which group has FEWER?', 4, 9, 'K.CC.6'), cmpLess('Which group has FEWER?', 7, 3, 'K.CC.6'), cmpLess('Which group has FEWER?', 10, 8, 'K.CC.6'),
    cmpQ('Which group has MORE? If both groups match, pick Same.', 3, 3, 'K.CC.6'), cmpQ('Which group has MORE?', 9, 7, 'K.CC.6'),
    cmpQ('Which group has MORE?', 6, 10, 'K.CC.6'), cmpLess('Which group has FEWER? If both groups match, pick Same.', 6, 6, 'K.CC.6')
  ]);
  def('k-m-10-final', 'Adding Within 5 and 10 (final)', 'K.OA.1-2', [
    add(1, 2, 'K.OA.2'), add(3, 1, 'K.OA.2'), add(2, 2, 'K.OA.2'), add(1, 1, 'K.OA.2'),
    add(4, 3, 'K.OA.2'), add(5, 2, 'K.OA.2'), add(3, 3, 'K.OA.2'), add(6, 3, 'K.OA.2'), add(8, 2, 'K.OA.2'), add(7, 2, 'K.OA.2')
  ]);
  def('k-m-17-final', 'Tens and Ones: Teen Numbers (final)', 'K.NBT.1', [
    tn(14), tn(16), tn(19), tn(17),
    Q('13 is 1 ten and how many ones?', null, 3, ['1', '10', '4'], 'K.NBT.1'),
    Q('18 is 1 ten and how many ones?', null, 8, ['1', '10', '7'], 'K.NBT.1'),
    Q('Which number is 1 ten and 5 ones?', null, 15, ['51', '14', '10'], 'K.NBT.1'),
    Q('Which number is 1 ten and 2 ones?', null, 12, ['21', '11', '10'], 'K.NBT.1'),
    Q('10 + 8 = ?  Which teen number is that?', eq('10 + 8 = ?'), 18, ['8', '80', '17'], 'K.NBT.1'),
    Q('10 + 6 = ?  Which teen number is that?', eq('10 + 6 = ?'), 16, ['6', '60', '15'], 'K.NBT.1')
  ]);
  def('k-m-23-final', 'Flat Shapes: Circle, Square, Triangle, Rectangle, Hexagon (final)', 'K.G.2', [
    sh('rectangle', 'Which shape is this?', 'rectangle', ['triangle', 'hexagon', 'circle']),
    Q('Which shape has 3 sides and 3 corners?', null, 'triangle', ['rectangle', 'circle', 'square'], 'K.G.2'),
    sh('hexagon', 'Which shape is this?', 'hexagon', ['square', 'triangle', 'rectangle']),
    Q('Which shape is round and has no corners?', null, 'circle', ['hexagon', 'rectangle', 'triangle'], 'K.G.2'),
    sh('square', 'Which shape is this?', 'square', ['circle', 'hexagon', 'triangle']),
    sh('triangle', 'How many corners does this shape have?', 3, ['2', '4', '6']),
    sh('rectangle', 'How many sides does this shape have?', 4, ['2', '3', '6']),
    sh('hexagon', 'How many corners does this shape have?', 6, ['5', '8', '4']),
    sh('square', 'How many sides does this shape have?', 4, ['3', '5', '6']),
    sh('circle', 'How many corners does this shape have?', 0, ['1', '2', '4'])
  ].map(function (x) { x.answers = x.answers.map(String); x.correct = String(x.correct); return x; }));

  /* ===== Final (post-test) banks, batch 2 (1 Jan 2027): every other topic used by the lesson pages. Different questions from the topic quiz. ===== */
  var FIX = function (arr) { return arr.map(function (x) { x.answers = x.answers.map(String); x.correct = String(x.correct); return x; }); };
  def('k-m-02-final', 'Numbers 0 to 10 (final)', 'K.CC.3', [
    N('How many are there? Pick the number that shows how many.', items(5, 'circle', COL.orange), 5, 2, 9, 'K.CC.3'),
    N('How many are there? Pick the number that shows how many.', items(7, 'triangle', COL.blue), 7, 3, 10, 'K.CC.3'),
    N('How many are there? Pick the number that shows how many.', items(1, 'square', COL.green), 1, 0, 5, 'K.CC.3'),
    N('How many are there? Pick the number that shows how many.', items(10, 'star', COL.red), 10, 6, 10, 'K.CC.3'),
    Q('Which number says "four"?', null, 4, ['14', '9', '2'], 'K.CC.3'),
    Q('Which number says "three"?', null, 3, ['8', '13', '5'], 'K.CC.3'),
    Q('Which word says 10?', null, 'ten', ['two', 'one', 'nine'], 'K.CC.3'),
    Q('Which word says 2?', null, 'two', ['ten', 'three', 'six'], 'K.CC.3'),
    N('Count the dots in the ten frame. Which number shows how many?', { type: 'tenframe', filled: 6, max: 10 }, 6, 2, 10, 'K.CC.3'),
    N('Count the dots in the ten frame. Which number shows how many?', { type: 'tenframe', filled: 10, max: 10 }, 10, 6, 10, 'K.CC.4')
  ]);
  def('k-m-03-final', 'Numbers 11 to 20 (final)', 'K.CC.1-3', [
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(12, COL.orange), 12, 10, 19, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(14, COL.green), 14, 11, 20, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(17, COL.red), 17, 11, 20, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(19, COL.blue), 19, 12, 20, 'K.CC.3'),
    N('How many dots are there? Count the first row of 10, then the rest.', teenPic(15, COL.purple), 15, 11, 20, 'K.CC.3'),
    Q('Which number says "eighteen"?', null, 18, ['8', '80', '17'], 'K.CC.3'),
    Q('Which number says "thirteen"?', null, 13, ['3', '30', '12'], 'K.CC.3'),
    Q('Which word says 20?', null, 'twenty', ['twelve', 'two', 'thirteen'], 'K.CC.3'),
    N('Count by ones. What comes next? 14, 15, 16, ?', null, 17, 13, 20, 'K.CC.1'),
    N('Count by ones. What comes next? 17, 18, 19, ?', null, 20, 15, 20, 'K.CC.1')
  ]);
  def('k-m-04-final', 'Count On and One More (final)', 'K.CC.2', [
    N('What is one more than 3?', { type: 'numberline', min: 0, max: 10, mark: 3 }, 4, 1, 8, 'K.CC.2'),
    N('What is one more than 8?', { type: 'numberline', min: 0, max: 10, mark: 8 }, 9, 5, 10, 'K.CC.2'),
    N('Start at 5. Count on: 5, 6, ?', null, 7, 4, 10, 'K.CC.2'),
    N('Start at 11. Count on: 11, 12, ?', null, 13, 10, 16, 'K.CC.2'),
    N('Start at 14. What is one more?', null, 15, 12, 19, 'K.CC.2'),
    N('Start at 17. What is one more?', null, 18, 15, 20, 'K.CC.2'),
    N('What is one more than 19?', null, 20, 16, 20, 'K.CC.2'),
    N('You have 4 circles. You get one more. How many now? Count on from 4.', items(4, 'circle', COL.green), 5, 2, 8, 'K.CC.2'),
    N('Count on from 4. Say 4, then 5, 6, 7. Where do you stop if you count on 3 more?', { type: 'numberline', min: 2, max: 10, mark: 4 }, 7, 5, 10, 'K.CC.2'),
    N('Count on from 9: 9, 10, 11, ?', null, 12, 10, 15, 'K.CC.2')
  ]);
  def('k-m-08-final', 'Compare and Order Numbers (final)', 'K.CC.6-7', [
    Q('Which number is GREATER? 15 or 11', null, 15, ['11', 'Same'], 'K.CC.7'),
    Q('Which number is LESS? 6 or 13', null, 6, ['13', 'Same'], 'K.CC.7'),
    Q('Which number is GREATER? 9 or 5', null, 9, ['5', 'Same'], 'K.CC.7'),
    Q('Which number is GREATEST? 3, 8, 5', null, 8, ['3', '5', '4'], 'K.CC.7'),
    Q('Which number is LEAST? 7, 2, 9', null, 2, ['7', '9', '3'], 'K.CC.7'),
    ord('Which shows the numbers in order from smallest to biggest?', '1, 4, 7', ['7, 4, 1', '4, 1, 7', '1, 7, 4']),
    ord('Which shows the numbers in order from smallest to biggest?', '3, 5, 10', ['10, 5, 3', '5, 3, 10', '3, 10, 5']),
    Q('Which symbol goes in the circle? 9 ○ 6', null, '>', ['<', '='], 'K.CC.7'),
    Q('Which symbol goes in the circle? 2 ○ 5', null, '<', ['>', '='], 'K.CC.7'),
    Q('Which number is bigger? Look at the number line.', { type: 'numberline_compare', min: 0, max: 10, a: 9, b: 4 }, 9, ['4', 'Same'], 'K.CC.7')
  ]);
  def('k-m-09-final', 'What Is Adding? (final)', 'K.OA.1', [
    N('Add the groups. How many in all?', twoGroups(1, 3, 'star', 'star'), 4, 1, 8, 'K.OA.1'),
    N('Add the groups. How many in all?', twoGroups(4, 2, 'circle', 'circle'), 6, 3, 9, 'K.OA.1'),
    N('3 and 3 together. How many in all?', twoGroups(3, 3, 'square', 'square'), 6, 3, 9, 'K.OA.1'),
    N('Count all the dots. How many in all?', { type: 'tenframe_add', a: 5, b: 2 }, 7, 4, 10, 'K.OA.1'),
    N('Count all the dots. How many in all?', { type: 'tenframe_add', a: 2, b: 4 }, 6, 3, 9, 'K.OA.1'),
    N('Hold up 3 fingers on one hand and 2 on the other. How many fingers in all?', eq('3 + 2'), 5, 2, 8, 'K.OA.1'),
    N('Which number completes it? 2 + 2 = ?', eq('2 + 2 = ?'), 4, 1, 7, 'K.OA.1'),
    N('Which number completes it? 4 + 1 = ?', eq('4 + 1 = ?'), 5, 2, 8, 'K.OA.1'),
    Q('Which words go with adding?', null, 'put together', ['take away', 'break apart', 'count back'], 'K.OA.1'),
    N('Which number completes it? 1 + 5 = ?', eq('1 + 5 = ?'), 6, 3, 9, 'K.OA.1')
  ]);
  def('k-m-11-final', 'Addition Stories (final)', 'K.OA.2', [
    story('There are 4 bees in a hive. 3 more bees fly in. How many bees in all?', 4, 3),
    story('Ben has 2 balls. He finds 2 more. How many balls now?', 2, 2),
    story('Rosa has 5 books. She gets 1 more. How many books now?', 5, 1),
    story('There are 3 cats on a wall. 5 more cats come. How many cats in all?', 3, 5),
    story('Jo has 6 pennies. Her sister gives her 3 more. How many pennies now?', 6, 3),
    story('A shelf has 1 red cup and 6 blue cups. How many cups in all?', 1, 6),
    story('There are 4 fish in a tank. 2 more fish are added. How many fish now?', 4, 2),
    story('Ana picks 7 berries. Then she picks 3 more. How many berries in all?', 7, 3),
    story('There are 2 girls and 6 boys at the door. How many children in all?', 2, 6),
    story('Max has 8 blocks. He gets 2 more. How many blocks now?', 8, 2)
  ].map(function (x) { x.standard = 'K.OA.2'; return x; }));
  def('k-m-12-final', 'Number Bonds (final)', 'K.OA.3-4', [
    N('How many more dots to make 5?', { type: 'tenframe', filled: 1, max: 5 }, 4, 1, 5, 'K.OA.3'),
    N('How many more dots to make 5?', { type: 'tenframe', filled: 4, max: 5 }, 1, 0, 4, 'K.OA.3'),
    Q('Which two numbers make 5 together?', null, '3 and 2', ['3 and 3', '4 and 2', '5 and 1'], 'K.OA.3'),
    N('How many more dots to make 10?', { type: 'tenframe', filled: 6, max: 10 }, 4, 1, 9, 'K.OA.4'),
    N('How many more dots to make 10?', { type: 'tenframe', filled: 2, max: 10 }, 8, 3, 10, 'K.OA.4'),
    N('How many more dots to make 10?', { type: 'tenframe', filled: 8, max: 10 }, 2, 0, 6, 'K.OA.4'),
    bond(10, 3, 'K.OA.4'), bond(10, 9, 'K.OA.4'), bond(10, 6, 'K.OA.4'),
    Q('Which two numbers make 10 together?', null, '7 and 3', ['7 and 2', '6 and 3', '8 and 3'], 'K.OA.4')
  ]);
  def('k-m-13-final', 'What Is Subtracting? (final)', 'K.OA.1', [
    cross(5, 3, 'triangle', COL.red), cross(7, 2, 'star', COL.blue), cross(4, 4, 'square', COL.green), cross(6, 1, 'circle', COL.purple),
    cross(8, 5, 'triangle', COL.orange), cross(3, 1, 'star', COL.red), cross(9, 4, 'circle', COL.blue),
    Q('Which words go with subtracting?', null, 'take away', ['put together', 'count on', 'add more'], 'K.OA.1'),
    N('You have 5 stars. Take away 3. How many are left?', items(5, 'star', COL.orange, 5, 3), 2, 0, 6, 'K.OA.1'),
    N('4 − 2 = ?', eq('4 − 2 = ?'), 2, 0, 5, 'K.OA.1')
  ]);
  def('k-m-14-final', 'Subtracting Within 5 and 10 (final)', 'K.OA.2', [
    sub(5, 1, 'K.OA.2'), sub(4, 2, 'K.OA.2'), sub(3, 3, 'K.OA.2'), sub(5, 4, 'K.OA.2'),
    sub(9, 3, 'K.OA.2'), sub(10, 5, 'K.OA.2'), sub(8, 6, 'K.OA.2'), sub(7, 2, 'K.OA.2'), sub(10, 9, 'K.OA.2'), sub(6, 4, 'K.OA.2')
  ]);
  def('k-m-15-final', 'Subtraction Stories (final)', 'K.OA.2', [
    sstory('Dad has 9 cookies. The kids eat 5. How many are left?', 9, 5),
    sstory('There are 7 carrots. A rabbit eats 3. How many are left?', 7, 3),
    sstory('Ana has 6 stickers. She gives 1 away. How many are left?', 6, 1),
    sstory('There are 10 birds on a wire. 4 fly away. How many stay?', 10, 4),
    sstory('A bag has 8 apples. Mom uses 2. How many are left?', 8, 2),
    sstory('There are 5 kites. 5 kites fly away. How many are left?', 5, 5),
    sstory('Ben has 4 toy cars. He loses 3. How many are left?', 4, 3),
    sstory('There are 9 frogs in the pond. 6 hop out. How many stay?', 9, 6),
    sstory('A plate has 7 pancakes. Kim eats 2. How many are left?', 7, 2),
    sstory('There are 6 ducks. 4 swim away. How many stay?', 6, 4)
  ]);
  def('k-m-18-final', 'Long, Short, Tall (final)', 'K.MD.1-2', [
    longer([{ c: 'blue', v: 8 }, { c: 'red', v: 3 }], 'longer'),
    longer([{ c: 'purple', v: 2 }, { c: 'orange', v: 6 }], 'longer'),
    longer([{ c: 'green', v: 7 }, { c: 'red', v: 4 }], 'shorter'),
    longer([{ c: 'blue', v: 5 }, { c: 'yellow', v: 9 }], 'shorter'),
    longer([{ c: 'orange', v: 9 }, { c: 'green', v: 6 }], 'taller'),
    longer([{ c: 'red', v: 3 }, { c: 'blue', v: 8 }], 'taller'),
    longer([{ c: 'purple', v: 6 }, { c: 'orange', v: 1 }], 'shorter'),
    longer([{ c: 'green', v: 5 }, { c: 'red', v: 8 }, { c: 'blue', v: 3 }], 'longest'),
    longer([{ c: 'orange', v: 2 }, { c: 'purple', v: 5 }, { c: 'red', v: 7 }], 'tallest'),
    longer([{ c: 'blue', v: 6 }, { c: 'green', v: 3 }, { c: 'yellow', v: 8 }], 'shortest')
  ]);
  def('k-m-19-final', 'Weight and Capacity (final)', 'K.MD.1-2', [
    Q('Which side is heavier? The lower side is heavier.', scale('blue', 'green', 'left'), 'Blue', ['Green', 'Same'], 'K.MD.2'),
    Q('Which side is heavier? The lower side is heavier.', scale('orange', 'purple', 'right'), 'Purple', ['Orange', 'Same'], 'K.MD.2'),
    Q('Which side is lighter? The higher side is lighter.', scale('red', 'green', 'left'), 'Green', ['Red', 'Same'], 'K.MD.2'),
    Q('Which side is lighter? The higher side is lighter.', scale('blue', 'orange', 'right'), 'Blue', ['Orange', 'Same'], 'K.MD.2'),
    Q('The scale is level. What does that tell you?', scale('green', 'purple', 'same'), 'They weigh the same', ['Green is heavier', 'Purple is heavier'], 'K.MD.1'),
    capQ('Which cup has MORE water?', [{ w: 80, h: 100, fill: 0.3, c: 'purple' }, { w: 80, h: 100, fill: 0.85, c: 'orange' }], 1),
    capQ('Which cup has LESS water?', [{ w: 80, h: 100, fill: 0.7, c: 'green' }, { w: 80, h: 100, fill: 0.15, c: 'blue' }], 1),
    capQ('Which container HOLDS MORE?', [{ w: 100, h: 120, fill: 0, c: 'purple' }, { w: 60, h: 60, fill: 0, c: 'orange' }], 0),
    capQ('Which container HOLDS LESS?', [{ w: 60, h: 80, fill: 0, c: 'blue' }, { w: 90, h: 120, fill: 0, c: 'red' }], 0),
    capQ('Which cup is almost FULL?', [{ w: 80, h: 100, fill: 0.95, c: 'red' }, { w: 80, h: 100, fill: 0.25, c: 'green' }], 0)
  ]);
  def('k-m-20-final', 'Measure It (final)', 'K.MD.2', [
    N('How many blocks long is the blue bar? Count the blocks under it.', measure(2, 'bar', 'blue'), 2, 1, 7, 'K.MD.2'),
    N('How many blocks long is the orange bar? Count the blocks under it.', measure(9, 'bar', 'orange'), 9, 5, 10, 'K.MD.2'),
    N('How many blocks long is the purple bar? Count the blocks under it.', measure(5, 'bar', 'purple'), 5, 2, 9, 'K.MD.2'),
    N('How many blocks long is the green bar? Count the blocks under it.', measure(7, 'bar', 'green'), 7, 3, 10, 'K.MD.2'),
    N('How many blocks long is the red bar? Count the blocks under it.', measure(3, 'bar', 'red'), 3, 1, 8, 'K.MD.2'),
    N('How many blocks long is the orange bar? Count the blocks under it.', measure(6, 'bar', 'orange'), 6, 3, 10, 'K.MD.2'),
    Q('You want to know how tall a plant is. Which tool helps?', null, 'a ruler', ['a cup', 'a clock', 'a scale'], 'K.MD.1'),
    Q('You want to know how much water a jug holds. Which tool helps?', null, 'a cup', ['a ruler', 'a clock', 'a scale'], 'K.MD.1'),
    Q('You measure a pencil with 6 blocks. How long is the pencil?', null, '6 blocks', ['5 blocks', '7 blocks', '6 pencils'], 'K.MD.2'),
    Q('Which way gives a good measure?', null, 'blocks touching, end to end', ['blocks with big gaps', 'blocks stacked up tall'], 'K.MD.2')
  ]);
  var sortC = [{ k: 'circle', c: 'blue' }, { k: 'square', c: 'red' }, { k: 'circle', c: 'blue' }, { k: 'circle', c: 'green' }, { k: 'square', c: 'red' }, { k: 'circle', c: 'blue' }, { k: 'square', c: 'green' }];
  var sortD = [{ k: 'star', c: 'orange' }, { k: 'triangle', c: 'purple' }, { k: 'star', c: 'orange' }, { k: 'star', c: 'orange' }, { k: 'triangle', c: 'purple' }, { k: 'star', c: 'yellow' }];
  def('k-m-21-final', 'Sorting and Counting Groups (final)', 'K.MD.3', [
    N('Sort by color. How many are blue?', mixed(sortC), cnt(sortC, function (o) { return o.c === 'blue'; }), 1, 7, 'K.MD.3'),
    N('Sort by color. How many are red?', mixed(sortC), cnt(sortC, function (o) { return o.c === 'red'; }), 1, 6, 'K.MD.3'),
    N('Sort by shape. How many are circles?', mixed(sortC), cnt(sortC, function (o) { return o.k === 'circle'; }), 2, 8, 'K.MD.3'),
    N('Sort by shape. How many are squares?', mixed(sortC), cnt(sortC, function (o) { return o.k === 'square'; }), 1, 6, 'K.MD.3'),
    Q('Which color has the MOST?', mixed(sortC), 'Blue', ['Red', 'Green'], 'K.MD.3'),
    N('Sort by color. How many are orange?', mixed(sortD), cnt(sortD, function (o) { return o.c === 'orange'; }), 1, 6, 'K.MD.3'),
    N('Sort by shape. How many are stars?', mixed(sortD), cnt(sortD, function (o) { return o.k === 'star'; }), 1, 7, 'K.MD.3'),
    Q('Which color has the FEWEST?', mixed(sortD), 'Yellow', ['Orange', 'Purple'], 'K.MD.3'),
    N('How many shapes are there in all?', mixed(sortD), sortD.length, 3, 9, 'K.MD.3'),
    N('Sort by shape. How many are triangles?', mixed(sortD), cnt(sortD, function (o) { return o.k === 'triangle'; }), 1, 6, 'K.MD.3')
  ]);
  var GR2 = { C: [{ c: 'green', v: 6 }, { c: 'red', v: 2 }, { c: 'blue', v: 4 }], D: [{ c: 'orange', v: 3 }, { c: 'yellow', v: 5 }, { c: 'purple', v: 1 }] };
  def('k-m-22-final', 'Graphs (final)', 'K.MD.3', [
    N('Picture graph: each square is 1. How many green?', pictureGraph(GR2.C), 6, 2, 8, 'K.MD.3'),
    N('Picture graph: each square is 1. How many red?', pictureGraph(GR2.C), 2, 1, 6, 'K.MD.3'),
    gq('Picture graph: which color has the MOST?', pictureGraph(GR2.C), 'Green', ['Red', 'Blue']),
    gq('Picture graph: which color has the FEWEST?', pictureGraph(GR2.D), 'Purple', ['Orange', 'Yellow']),
    N('Picture graph: how many orange?', pictureGraph(GR2.D, 'circle'), 3, 1, 7, 'K.MD.3'),
    N('Bar graph: how many blue?', barGraph(GR2.C), 4, 1, 7, 'K.MD.3'),
    N('Bar graph: how many green?', barGraph(GR2.C), 6, 2, 7, 'K.MD.3'),
    N('Bar graph: how many yellow?', barGraph(GR2.D), 5, 2, 7, 'K.MD.3'),
    gq('Bar graph: which bar is the TALLEST?', barGraph(GR2.D), 'Yellow', ['Orange', 'Purple']),
    gq('Bar graph: which bar is the SHORTEST?', barGraph(GR2.D), 'Purple', ['Orange', 'Yellow'])
  ]);
  def('k-m-24-final', 'Solid Shapes (final)', 'K.G.2', [
    sol('cylinder', 'Which solid shape do you see?', 'cylinder', ['cube', 'sphere', 'cone']), sol('cone', 'Which solid shape do you see?', 'cone', ['cube', 'sphere', 'cylinder']),
    sol('sphere', 'Which solid shape do you see?', 'sphere', ['cube', 'cone', 'cylinder']), sol('cube', 'Which solid shape do you see?', 'cube', ['sphere', 'cone', 'cylinder']),
    sol('sphere', 'Which solid shape looks like a ball?', 'sphere', ['cube', 'cone', 'cylinder']),
    sol('cone', 'Which solid shape looks like an ice cream cone?', 'cone', ['cube', 'sphere', 'cylinder']),
    sol('cube', 'Which solid shape is shaped like a box?', 'cube', ['sphere', 'cone', 'cylinder']),
    sol('cylinder', 'Which solid shape has a flat circle on the top and the bottom?', 'cylinder', ['cube', 'sphere', 'cone']),
    Q('Is this shape flat or solid?', solid('sphere'), 'solid', ['flat'], 'K.G.2'),
    Q('Is this shape flat or solid?', { type: 'shape', name: 'triangle' }, 'flat', ['solid'], 'K.G.2')
  ]);
  function posB(w, other) { return Q('Look at the picture. The star is ______ the blue box.', scene(posKey[w]), w, other, 'K.G.1'); }
  def('k-m-25-final', 'Where Is It? (final)', 'K.G.1', [
    pos('below', ['above', 'inside', 'behind']), pos('inside', ['below', 'beside', 'in front of']), pos('above', ['beside', 'behind', 'below']),
    pos('behind', ['inside', 'above', 'below']), pos('in front of', ['inside', 'above', 'behind']), pos('beside', ['below', 'behind', 'above']),
    posB('inside', ['above', 'in front of', 'behind']), posB('behind', ['beside', 'in front of', 'inside']),
    posB('above', ['in front of', 'inside', 'beside']), posB('below', ['beside', 'behind', 'in front of'])
  ]);
  def('k-m-26-final', 'Compare, Build and Join Shapes (final)', 'K.G.4-6', [
    Q('Which shape has 6 sides?', { type: 'shape', name: 'hexagon' }, 'hexagon', ['square', 'triangle', 'rectangle'], 'K.G.4'),
    Q('Which shape has no corners?', null, 'circle', ['square', 'triangle', 'hexagon'], 'K.G.4'),
    Q('Which shape has 2 long sides and 2 short sides?', null, 'rectangle', ['square', 'circle', 'triangle'], 'K.G.4'),
    Q('Two squares are joined side by side. What long shape do they make?', joinPic('rect2sq'), 'rectangle', ['triangle', 'circle', 'square'], 'K.G.6'),
    Q('Cut a square from corner to corner. What shapes do you get?', joinPic('sq2tri'), 'two triangles', ['two circles', 'two hexagons', 'two squares'], 'K.G.6'),
    Q('How many corners does a door shaped like a rectangle have?', { type: 'shape', name: 'rectangle' }, 4, ['3', '5', '6'], 'K.G.4'),
    Q('Which shape can you make with 3 sticks?', null, 'triangle', ['square', 'rectangle', 'hexagon'], 'K.G.5'),
    Q('Which shape needs 4 sticks that are all the same length?', null, 'square', ['triangle', 'circle', 'hexagon'], 'K.G.5'),
    Q('Are a triangle and a square the same shape?', null, 'no, they have different numbers of sides', ['yes, they are the same', 'yes, they both have 4 sides'], 'K.G.4'),
    Q('How many corners does a triangle have?', { type: 'shape', name: 'triangle' }, 3, ['2', '4', '6'], 'K.G.4')
  ].map(function (x) { x.answers = x.answers.map(String); x.correct = String(x.correct); return x; }));
  def('ex-100-final', 'Counting to 100 (final)', 'K.CC.1', [
    seq('Count by ones. What comes next? 37, 38, ?', 39, ['30', '40', '48']),
    seq('Count by ones. What comes next? 66, 67, ?', 68, ['60', '69', '77']),
    seq('What number comes after 79?', 80, ['70', '78', '89']),
    seq('Count by tens. What comes next? 20, 30, 40, ?', 50, ['41', '45', '60']),
    seq('Count by tens. What comes next? 60, 70, ?', 80, ['71', '75', '90']),
    seq('What number comes before 70?', 69, ['71', '60', '68']),
    seq('Count by tens. What comes after 80?', 90, ['81', '89', '100']),
    seq('Which number is 10 more than 30?', 40, ['31', '300', '20']),
    seq('What number comes after 89?', 90, ['80', '88', '91']),
    seq('Count by ones. What comes next? 94, 95, ?', 96, ['90', '99', '105'])
  ]);
  def('ex-skip-final', 'Counting Back and Skip Counting (final)', EX, [
    seq('Count back. What comes next? 9, 8, 7, ?', 6, ['5', '8', '10'], EX),
    seq('Count back. What comes next? 7, 6, 5, ?', 4, ['3', '5', '8'], EX),
    seq('Count back from 15. 15, 14, ?', 13, ['12', '16', '5'], EX),
    seq('Count back. What comes next? 12, 11, ?', 10, ['9', '12', '13'], EX),
    seq('Count by 2s. What comes next? 6, 8, 10, ?', 12, ['11', '13', '14'], EX),
    seq('Count by 2s. What comes next? 12, 14, ?', 16, ['15', '17', '18'], EX),
    seq('Count by 5s. What comes next? 15, 20, 25, ?', 30, ['26', '35', '40'], EX),
    seq('Count by 5s. What comes next? 35, 40, ?', 45, ['41', '50', '55'], EX),
    seq('Count by 5s. What comes next? 25, 30, ?', 35, ['31', '40', '45'], EX),
    seq('Count by 2s. What comes next? 10, 12, 14, ?', 16, ['15', '17', '18'], EX)
  ]);
  def('ex-fluency5-final', 'Add and Subtract Within 5 (final)', 'K.OA.5', [
    fact(2, '+', 3, 5), fact(1, '+', 3, 4), fact(4, '+', 0, 4), fact(1, '+', 2, 3), fact(3, '+', 1, 4),
    fact(4, '−', 2, 2), fact(5, '−', 1, 4), fact(3, '−', 3, 0), fact(2, '−', 1, 1), fact(5, '−', 3, 2)
  ]);


  /* ===== New topics for lessons M039 and M040 (1 Jan 2027): quiz + final bank each ===== */
  function reg(id, title, std, qs) { K[id] = { title: title, icon: '', difficulty: 1, standard: std, questions: qs }; }
  function bef(n, vis) { return N('What number comes just before ' + n + '?', vis || null, n - 1, Math.max(0, n - 4), n + 3, 'K.CC.2'); }
  function blank(a, b) { return N('Which number goes in the blank?  ___ , ' + a + ', ' + b, null, a - 1, Math.max(0, a - 4), a + 3, 'K.CC.2'); }
  function nl(a, b) { return { type: 'numberline_compare', min: 0, max: 10, a: a, b: b }; }
  function nbig(a, b) { return Q('Which number is bigger? Look at the number line.', nl(a, b), Math.max(a, b), [String(Math.min(a, b)), 'Same'], 'K.CC.7'); }
  function nsmall(a, b) { return Q('Which number is smaller? Look at the number line.', nl(a, b), Math.min(a, b), [String(Math.max(a, b)), 'Same'], 'K.CC.7'); }
  reg('ex-before', 'Which Number Comes Before?', 'K.CC.2', [
    bef(3), bef(5), bef(8), bef(10), bef(12), bef(15), bef(19),
    bef(7, { type: 'numberline', min: 0, max: 10, mark: 7 }), bef(4, { type: 'numberline', min: 0, max: 10, mark: 4 }),
    blank(6, 7)
  ]);
  reg('ex-before-final', 'Which Number Comes Before? (final)', 'K.CC.2', [
    bef(2), bef(6), bef(9), bef(11), bef(13), bef(16), bef(18),
    bef(9, { type: 'numberline', min: 0, max: 10, mark: 9 }), bef(5, { type: 'numberline', min: 0, max: 10, mark: 5 }),
    blank(13, 14)
  ]);
  reg('ex-numline', 'Comparing Numbers on a Number Line', 'K.CC.7', [
    nbig(3, 8), nbig(9, 5), nbig(2, 6), nsmall(7, 1), nsmall(4, 9), nsmall(8, 3),
    Q('On a number line, bigger numbers are farther to the ______.', null, 'right', ['left', 'down'], 'K.CC.7'),
    Q('On a number line, smaller numbers are farther to the ______.', null, 'left', ['right', 'up'], 'K.CC.7'),
    Q('On the number line, 7 is to the right of 4. Which number is greater?', nl(4, 7), 7, ['4', 'Same'], 'K.CC.7'),
    nbig(6, 10)
  ]);
  reg('ex-numline-final', 'Comparing Numbers on a Number Line (final)', 'K.CC.7', [
    nbig(4, 7), nbig(10, 6), nbig(1, 5), nsmall(6, 2), nsmall(3, 9), nsmall(8, 5),
    Q('Which number is farther to the right on the number line?', nl(5, 8), 8, ['5', 'Same'], 'K.CC.7'),
    Q('Which number is farther to the left on the number line?', nl(2, 9), 2, ['9', 'Same'], 'K.CC.7'),
    Q('On the number line, 3 is to the left of 6. Which number is less?', nl(3, 6), 3, ['6', 'Same'], 'K.CC.7'),
    nbig(2, 9)
  ]);

})();

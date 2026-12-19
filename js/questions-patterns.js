/* Patterns (k-m-27) unit-check banks: registers k-m-27 (pre) and k-m-27-final (post). 10 questions each, picture strips drawn here.
   Source: buddy-builder export k-m-27-questions.json, 19 Dec 2026. Patterns are not in the K Common Core, so no standard code. Load AFTER js/questions.js. */
(function () {
  var K = QUESTIONS.kindergarten;
  var COL = { R: '#e03a3a', B: '#2f6fe0', Y: '#f2b61f', G: '#2aa05a' };
  var DATA = [{"set":"pre","q":"What comes next in the pattern?","strip":["cR","cB","cR","cB","cR","?"],"a":["red circle","blue circle","green circle"],"c":1},{"set":"pre","q":"What comes next in the pattern?","strip":["cG","cY","cG","cY","cG","?"],"a":["green circle","yellow circle","blue circle"],"c":1},{"set":"pre","q":"What comes next in the pattern?","strip":["kY","tB","kY","tB","?"],"a":["triangle","star","square"],"c":0},{"set":"pre","q":"What comes next in the pattern?","strip":["cR","cR","cB","cR","cR","?"],"a":["red circle","blue circle","green circle"],"c":1},{"set":"pre","q":"What comes next in the pattern?","strip":["sG","cR","cR","sG","cR","?"],"a":["green square","red circle","yellow star"],"c":1},{"set":"pre","q":"Which one is a pattern?","strip":null,"a":["red, blue, green, yellow","red, blue, red, blue","red, red, blue, green"],"c":1},{"set":"pre","q":"What is the pattern called when it goes red, blue, red, blue?","strip":null,"a":["AAB pattern","ABB pattern","AB pattern"],"c":2},{"set":"pre","q":"Which part repeats over and over? Red, blue, red, blue, red, blue.","strip":null,"a":["blue, red, blue","red, blue","red, red"],"c":1},{"set":"pre","q":"Which pattern is an AAB pattern?","strip":null,"a":["red, blue, red, blue","red, red, blue, red, red, blue","red, blue, blue, red, blue, blue"],"c":1},{"set":"pre","q":"Which one continues the pattern? Star, circle, star, circle.","strip":["kY","cR","kY","cR"],"a":["circle","square","star"],"c":2},{"set":"post","q":"What comes next in the pattern?","strip":["cB","cG","cB","cG","cB","?"],"a":["blue circle","green circle","red circle"],"c":1},{"set":"post","q":"What comes next in the pattern?","strip":["cY","cR","cY","cR","cY","?"],"a":["yellow circle","blue circle","red circle"],"c":2},{"set":"post","q":"What comes next in the pattern?","strip":["tB","cR","tB","cR","?"],"a":["circle","triangle","star"],"c":1},{"set":"post","q":"What comes next in the pattern?","strip":["cB","cB","cR","cB","cB","?"],"a":["blue circle","green circle","red circle"],"c":2},{"set":"post","q":"What comes next in the pattern?","strip":["sG","tB","tB","sG","tB","?"],"a":["green square","blue triangle","red circle"],"c":1},{"set":"post","q":"Which one is a pattern?","strip":null,"a":["green, green, yellow, blue","green, yellow, blue, red","green, yellow, green, yellow"],"c":2},{"set":"post","q":"What is the pattern called when it goes red, red, blue, red, red, blue?","strip":null,"a":["AB pattern","AAB pattern","ABB pattern"],"c":1},{"set":"post","q":"Which part repeats over and over? Star, circle, star, circle, star, circle.","strip":null,"a":["star, star","star, circle","circle, star, circle"],"c":1},{"set":"post","q":"Which pattern is an ABB pattern?","strip":null,"a":["red, blue, red, blue","red, red, blue, red, red, blue","red, blue, blue, red, blue, blue"],"c":2},{"set":"post","q":"Which one continues the pattern? Square, triangle, square, triangle.","strip":["sG","tB","sG","tB"],"a":["triangle","circle","square"],"c":2}];
  function shape(k, c, x) {
    var f = COL[c], s = 'stroke="#16365D" stroke-width="3"';
    if (k === 'c') return '<circle cx="' + (x + 30) + '" cy="40" r="26" fill="' + f + '" ' + s + '/>';
    if (k === 's') return '<rect x="' + (x + 5) + '" y="15" width="50" height="50" rx="5" fill="' + f + '" ' + s + '/>';
    if (k === 't') return '<polygon points="' + (x + 30) + ',12 ' + (x + 57) + ',66 ' + (x + 3) + ',66" fill="' + f + '" ' + s + '/>';
    var p = [], i; for (i = 0; i < 10; i++) { var a = Math.PI * i / 5 - Math.PI / 2, r = i % 2 ? 12 : 28; p.push((x + 30 + r * Math.cos(a)).toFixed(1) + ',' + (40 + r * Math.sin(a)).toFixed(1)); }
    return '<polygon points="' + p.join(' ') + '" fill="' + f + '" ' + s + '/>';
  }
  function strip(items) {
    var inner = '', w = items.length * 66 + 6;
    items.forEach(function (it, i) {
      var x = 6 + i * 66;
      if (it === '?') inner += '<rect x="' + (x + 3) + '" y="12" width="54" height="56" rx="10" fill="#fff" stroke="#1f7a36" stroke-width="4" stroke-dasharray="8 5"/><text x="' + (x + 30) + '" y="54" text-anchor="middle" font-size="38" font-weight="700" fill="#1f7a36" font-family="Comic Sans MS,sans-serif">?</text>';
      else inner += shape(it.charAt(0), it.charAt(1), x);
    });
    return { type: 'svg', html: '<svg viewBox="0 0 ' + w + ' 80" width="' + w + '" height="80" style="max-width:100%;height:auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Picture of a pattern">' + inner + '</svg>' };
  }
  function build(set) {
    return DATA.filter(function (d) { return d.set === set; }).map(function (d) {
      return { q: d.q, visual: d.strip ? strip(d.strip) : null, answers: d.a.slice(), correct: d.a[d.c], standard: '' };
    });
  }
  K['k-m-27'] = { title: 'Patterns', icon: '', difficulty: 1, standard: '', questions: build('pre') };
  K['k-m-27-final'] = { title: 'Patterns', icon: '', difficulty: 1, standard: '', questions: build('post') };
})();

/* Unit check (Check what I know / Show what I learned). Results saved on this device only. 4-3-2-1 scale. */
(function () {
  var LEV = { 4: 'Exceeding Expectations', 3: 'Meeting Expectations', 2: 'Developing', 1: 'Beginning' };
  var NEXT = { 4: 'Great work. Play a game or try the next topic.', 3: 'On track. A little more practice will make it stick.', 2: 'Some support needed. Re-teach with the lesson, then practice.', 1: 'Needs teaching. Start with the lesson and the hands-on center.' };
  function level(pct) { return pct >= 90 ? 4 : pct >= 75 ? 3 : pct >= 50 ? 2 : 1; }
  function key(u, m) { return 'fsm-unit-' + u + '-' + m; }
  function get(u, m) { try { var v = localStorage.getItem(key(u, m)); return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function put(u, m, o) { try { localStorage.setItem(key(u, m), JSON.stringify(o)); } catch (e) {} }
  var st = document.createElement('style'); st.textContent = '#endScreen .end-card{max-width:calc(100vw - 24px);width:calc(100vw - 24px);box-sizing:border-box;overflow-wrap:anywhere;padding-left:14px;padding-right:14px}#endScreen .end-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#endScreen .end-card .btn{max-width:100%;white-space:normal}@media(min-width:700px){#endScreen .end-card{width:auto;max-width:560px}}'; document.head.appendChild(st);
  window.fsmUnitEnd = function (score, total) {
    var uc = window.FSM_UC, pct = Math.round(score / total * 100), lv = level(pct);
    put(uc.unit, uc.mode, { score: score, total: total, level: lv, date: new Date().toISOString().slice(0, 10) });
    var pre = get(uc.unit, 'pre'), post = get(uc.unit, 'post');
    var card = document.querySelector('#endScreen .end-card');
    var title = (document.getElementById('topicTitle') || {}).textContent || '';
    var growth = '';
    if (uc.mode === 'post' && pre) {
      var d = lv - pre.level;
      growth = '<p class="uc-growth">Before: ' + pre.level + ' ' + LEV[pre.level] + ' &rarr; After: ' + lv + ' ' + LEV[lv] + (d > 0 ? ' (+' + d + (d === 1 ? ' level)' : ' levels)') : d === 0 ? ' (same level)' : '') + '</p>' + (d < 0 ? '<p>Keep practicing this skill.</p>' : '');
    }
    var hasPost = !!(window.QUESTIONS && QUESTIONS.kindergarten && QUESTIONS.kindergarten[uc.unit + '-final']);
    var other = uc.mode === 'pre' ? (hasPost ? '<a class="btn btn-topics" href="quiz.html?grade=kindergarten&topic=' + uc.unit + '&test=post">Show what I learned (after teaching)</a>' : '') : '<a class="btn btn-topics" href="quiz.html?grade=kindergarten&topic=' + uc.unit + '&test=pre">Check what I know (before teaching)</a>';
    card.innerHTML = '<div class="end-stars">&#11088;&#11088;&#11088;</div><h2 class="end-title">You did it!</h2><p class="end-score">Great thinking. Thank you for trying every question.</p>' +
      '<button type="button" class="btn btn-topics" id="ucShow" aria-expanded="false">Grown-up results</button>' +
      '<div id="ucAdult" hidden style="text-align:left;margin-top:12px;background:#eef6ff;border-radius:14px;padding:12px 16px"><h3 style="margin:0 0 6px">' + title + '</h3>' +
      '<p style="margin:0 0 6px"><b>Level ' + lv + ': ' + LEV[lv] + '</b> (' + score + ' of ' + total + ' correct, ' + pct + '%)</p>' + growth + '<p style="margin:0 0 8px">' + NEXT[lv] + '</p>' +
      '<p style="margin:0;font-size:.9rem">Levels: 4 Exceeding Expectations, 3 Meeting Expectations, 2 Developing, 1 Beginning. Saved on this device only.</p>' +
      '<p style="margin:10px 0 0"><a href="lessons/">Find the lessons for this topic</a> &middot; <a href="worksheets/">Worksheets</a> &middot; <a href="games/">Games</a></p></div>' +
      '<div class="end-btns" style="margin-top:12px"><button class="btn btn-retry" id="ucAgain">Try Again</button>' + other + '</div>';
    document.getElementById('ucShow').addEventListener('click', function () { var a = document.getElementById('ucAdult'); a.hidden = !a.hidden; this.setAttribute('aria-expanded', !a.hidden); });
    document.getElementById('ucAgain').addEventListener('click', function () { location.reload(); });
    document.getElementById('endScreen').style.display = 'flex';
  };
})();

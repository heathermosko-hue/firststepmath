/* ============================================
   FirstStepMath – Quiz Logic
   ============================================ */

let currentGrade = '';
let currentTopic = '';
let allQuestions  = [];
let questions     = [];
let currentIndex  = 0;
let score         = 0;
let answered      = false;

const CORRECT_MSG = [
  ["Great job! 🎉","🎉"], ["You got it! 🌟","🌟"], ["Awesome! 🥳","🥳"],
  ["Correct! 🎊","🎊"],   ["Super star! ⭐","⭐"], ["Way to go! 🏆","🏆"],
];
const WRONG_MSG = [
  "Nice try! Keep going! 💪","Almost there! 😊","Don't give up! 🌈","Keep practicing! 📚",
];

/* ============================================================
   VISUAL RENDERERS
   ============================================================ */

function renderTenFrame(filled, max) {
  max = max || 10;
  const rows = max <= 5 ? 1 : 2;
  const cols = max <= 5 ? max : 5;
  let html = '<div class="tenframe-wrap"><div class="tenframe">';
  for (let r = 0; r < rows; r++) {
    html += '<div class="tf-row">';
    for (let c = 0; c < cols; c++) {
      const cls = (r * cols + c) < filled ? ' red' : '';
      html += `<div class="tf-cell${cls}"></div>`;
    }
    html += '</div>';
  }
  html += '</div></div>';
  return html;
}

function renderTenFrameAdd(a, b) {
  const total = a + b;
  if (total > 10) {
    let html = '<div class="tenframe-pair">';
    html += '<div class="tenframe-wrap"><div class="tenframe-label">First</div><div class="tenframe">';
    for (let r = 0; r < 2; r++) {
      html += '<div class="tf-row">';
      for (let c = 0; c < 5; c++) {
        const i = r * 5 + c;
        const cls = i < Math.min(a, 10) ? ' red' : (i < Math.min(total, 10) ? ' yellow' : '');
        html += `<div class="tf-cell${cls}"></div>`;
      }
      html += '</div>';
    }
    html += '</div></div>';
    const overflow = total - 10;
    html += '<div class="tenframe-wrap"><div class="tenframe-label">Second</div><div class="tenframe">';
    for (let r = 0; r < 2; r++) {
      html += '<div class="tf-row">';
      for (let c = 0; c < 5; c++) {
        const i = r * 5 + c;
        const cls = i < overflow ? ' yellow' : '';
        html += `<div class="tf-cell${cls}"></div>`;
      }
      html += '</div>';
    }
    html += '</div></div>';
    html += '</div>';
    return html;
  }
  let html = '<div class="tenframe-wrap"><div class="tenframe">';
  for (let r = 0; r < 2; r++) {
    html += '<div class="tf-row">';
    for (let c = 0; c < 5; c++) {
      const i = r * 5 + c;
      const cls = i < a ? ' red' : (i < a + b ? ' yellow' : '');
      html += `<div class="tf-cell${cls}"></div>`;
    }
    html += '</div>';
  }
  html += '</div></div>';
  return html;
}

function renderNumberLine(min, max, mark) {
  const steps = max - min;
  const W = 380, H = 72, mx = 28, lineY = 36;
  const stepW = (W - mx * 2) / steps;
  let svg = `<div class="numberline-wrap"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<line x1="${mx}" y1="${lineY}" x2="${W - mx + 8}" y2="${lineY}" stroke="#333" stroke-width="2.5"/>`;
  svg += `<polygon points="${W-mx+8},${lineY} ${W-mx},${lineY-5} ${W-mx},${lineY+5}" fill="#333"/>`;
  for (let i = 0; i <= steps; i++) {
    const x = mx + i * stepW;
    const n = min + i;
    const isMark = n === mark;
    svg += `<line x1="${x}" y1="${lineY-7}" x2="${x}" y2="${lineY+7}" stroke="${isMark?'#FF6B35':'#333'}" stroke-width="${isMark?3:1.5}"/>`;
    if (isMark) {
      svg += `<circle cx="${x}" cy="${lineY}" r="13" fill="#FF6B35"/>`;
      svg += `<text x="${x}" y="${lineY+5}" text-anchor="middle" font-size="12" fill="white" font-family="Comic Sans MS,Comic Neue,sans-serif">${n}</text>`;
    } else {
      svg += `<text x="${x}" y="${lineY+21}" text-anchor="middle" font-size="11" fill="#333" font-family="Comic Sans MS,Comic Neue,sans-serif">${n}</text>`;
    }
  }
  svg += '</svg></div>';
  return svg;
}

function renderNumberLineCompare(min, max, a, b) {
  const steps = max - min;
  const W = 380, H = 72, mx = 28, lineY = 36;
  const stepW = (W - mx * 2) / steps;
  let svg = `<div class="numberline-wrap"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<line x1="${mx}" y1="${lineY}" x2="${W-mx+8}" y2="${lineY}" stroke="#333" stroke-width="2.5"/>`;
  svg += `<polygon points="${W-mx+8},${lineY} ${W-mx},${lineY-5} ${W-mx},${lineY+5}" fill="#333"/>`;
  for (let i = 0; i <= steps; i++) {
    const x = mx + i * stepW;
    const n = min + i;
    svg += `<line x1="${x}" y1="${lineY-6}" x2="${x}" y2="${lineY+6}" stroke="#333" stroke-width="1.5"/>`;
    svg += `<text x="${x}" y="${lineY+21}" text-anchor="middle" font-size="11" fill="#333" font-family="Comic Sans MS,Comic Neue,sans-serif">${n}</text>`;
    if (n === a) svg += `<circle cx="${x}" cy="${lineY}" r="11" fill="#FF6B35" stroke="#fff" stroke-width="2"/>`;
    if (n === b) svg += `<circle cx="${x}" cy="${lineY}" r="11" fill="#4ECDC4" stroke="#fff" stroke-width="2"/>`;
  }
  svg += '</svg></div>';
  return svg;
}

function renderNumberLineAdd(min, max, start, jump) {
  const steps = max - min;
  const W = 380, H = 88, mx = 28, lineY = 58;
  const stepW = (W - mx * 2) / steps;
  let svg = `<div class="numberline-wrap"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<line x1="${mx}" y1="${lineY}" x2="${W-mx+8}" y2="${lineY}" stroke="#333" stroke-width="2.5"/>`;
  svg += `<polygon points="${W-mx+8},${lineY} ${W-mx},${lineY-5} ${W-mx},${lineY+5}" fill="#333"/>`;
  for (let i = 0; i <= steps; i++) {
    const x = mx + i * stepW;
    const n = min + i;
    const isStart = n === start, isEnd = n === start + jump;
    svg += `<line x1="${x}" y1="${lineY-6}" x2="${x}" y2="${lineY+6}" stroke="#333" stroke-width="1.5"/>`;
    svg += `<text x="${x}" y="${lineY+20}" text-anchor="middle" font-size="11" fill="#333" font-family="Comic Sans MS,Comic Neue,sans-serif">${n}</text>`;
    if (isStart) {
      svg += `<circle cx="${x}" cy="${lineY}" r="11" fill="#4ECDC4"/>`;
      svg += `<text x="${x}" y="${lineY+4}" text-anchor="middle" font-size="10" fill="white" font-family="Comic Sans MS,Comic Neue,sans-serif" font-weight="bold">${n}</text>`;
    }
    if (isEnd) {
      svg += `<circle cx="${x}" cy="${lineY}" r="11" fill="#FF6B35"/>`;
      svg += `<text x="${x}" y="${lineY+4}" text-anchor="middle" font-size="10" fill="white" font-family="Comic Sans MS,Comic Neue,sans-serif" font-weight="bold">${n}</text>`;
    }
  }
  const x1 = mx + (start - min) * stepW;
  const x2 = mx + (start + jump - min) * stepW;
  const midX = (x1 + x2) / 2;
  svg += `<path d="M${x1},${lineY-12} Q${midX},${lineY-50} ${x2},${lineY-12}" fill="none" stroke="#FF6B35" stroke-width="2.5" stroke-dasharray="5"/>`;
  svg += `<text x="${midX}" y="${lineY-52}" text-anchor="middle" font-size="12" fill="#FF6B35" font-family="Comic Sans MS,Comic Neue,sans-serif" font-weight="bold">+${jump}</text>`;
  svg += '</svg></div>';
  return svg;
}

function renderBase10(tens, ones) {
  if (!tens && !ones) return '';
  const safeTens = Math.min(tens || 0, 9);
  const safeOnes = Math.min(ones || 0, 9);
  let html = '<div class="base10-wrap">';
  for (let t = 0; t < safeTens; t++) {
    html += '<div class="b10-rod">';
    for (let u = 0; u < 10; u++) html += '<div class="b10-rod-cell"></div>';
    html += '</div>';
  }
  for (let o = 0; o < safeOnes; o++) html += '<div class="b10-unit"></div>';
  html += '</div>';
  return html;
}

function renderVisual(visual) {
  if (!visual) return null;
  if (typeof visual === 'string') return visual ? `<span class="visual-emoji">${visual}</span>` : null;
  switch (visual.type) {
    case 'tenframe':       return renderTenFrame(visual.filled, visual.max || 10);
    case 'tenframe_add':   return renderTenFrameAdd(visual.a, visual.b);
    case 'numberline':     return renderNumberLine(visual.min, visual.max, visual.mark);
    case 'numberline_compare': return renderNumberLineCompare(visual.min, visual.max, visual.a, visual.b);
    case 'numberline_add': return renderNumberLineAdd(visual.min, visual.max, visual.start, visual.jump);
    case 'base10':         return renderBase10(visual.tens, visual.ones);
    case 'equation':
    case 'text':           return `<div class="equation-display">${visual.text || visual.content}</div>`;
    case 'emoji':          return `<span class="visual-emoji">${visual.content}</span>`;
    case 'shape':          return renderShape(visual.name);
    case 'compare':        return renderCompare(visual.compare, visual.items);
    case 'emoji_row':      return renderEmojiRow(visual.items);
    case 'svg':            return '<div style="display:flex;justify-content:center">' + visual.html + '</div>';
    case 'img':            return '<img src="' + visual.src + '" style="max-width:100%;border-radius:12px;" alt="">';
    default: return null;
  }
}

function renderEmojiRow(items) {
  const emojis = items.map(function(e) {
    return '<span style="font-size:1.9rem;line-height:1">' + e + '</span>';
  }).join('');
  return '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:14px 10px;background:#f5f7ff;border-radius:14px;border:2px solid #dde3ff">' + emojis + '</div>';
}

function renderCompare(compType, items) {
  var cells = items.map(function(item) {
    var isLarge = item.size === 'large';
    var fs = isLarge ? '4.2rem' : '2rem';
    return '<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:6px;min-width:80px">'
         + '<span style="font-size:' + fs + ';line-height:1;display:block">' + item.emoji + '</span>'
         + '<span style="font-size:0.85rem;font-family:\'Comic Sans MS\',\'Comic Neue\',sans-serif;color:#333;text-align:center">' + item.label + '</span>'
         + '</div>';
  }).join('');
  return '<div style="display:flex;align-items:flex-end;justify-content:center;gap:32px;padding:18px 12px 10px;background:#f5f7ff;border-radius:16px;border:2px solid #dde3ff">' + cells + '</div>';
}

function renderShape(name) {
  const size = 160;
  const cx = size / 2, cy = size / 2, r = 68;
  function poly(n, rotate) {
    rotate = rotate || 0;
    let pts = [];
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i / n) - Math.PI / 2 + (rotate * Math.PI / 180);
      pts.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
    }
    return pts.join(' ');
  }
  const fill = '#a78bfa', stroke = '#6d28d9', sw = 4;
  let inner = '';
  switch (name) {
    case 'circle':    inner = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'triangle':  inner = `<polygon points="${poly(3)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'square':    inner = `<rect x="${cx-r}" y="${cy-r}" width="${r*2}" height="${r*2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'rectangle': inner = `<rect x="${cx-r}" y="${cy-r*0.6}" width="${r*2}" height="${r*1.2}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'hexagon':   inner = `<polygon points="${poly(6)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'octagon':   inner = `<polygon points="${poly(8)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'rhombus':   inner = `<polygon points="${cx},${cy-r} ${cx+r*0.65},${cy} ${cx},${cy+r} ${cx-r*0.65},${cy}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'oval':      inner = `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*0.6}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    case 'pentagon':  inner = `<polygon points="${poly(5)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`; break;
    default: return null;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

/* ============================================================
   INTERACTIVE ACTIVITY RENDERERS
   ============================================================ */

/* ── Cross-Off Subtraction ─────────────────────────────── */
function renderCrossOff(q) {
  const container = document.getElementById('activityContainer');
  container.style.display = 'flex';
  document.getElementById('answersGrid').style.display = 'none';

  const emoji = q.emoji || '🍎';
  let crossed = 0;

  function build() {
    crossed = 0;
    container.innerHTML = '';

    const grid = document.createElement('div');
    grid.className = 'co-grid';
    for (let i = 0; i < q.total; i++) {
      const item = document.createElement('div');
      item.className = 'co-item';
      item.textContent = emoji;
      item.addEventListener('click', () => {
        if (answered) return;
        const wasCrossed = item.classList.contains('crossed');
        item.classList.toggle('crossed');
        crossed += wasCrossed ? -1 : 1;
        const countEl  = document.getElementById('coCountEl');
        const checkBtn = document.getElementById('coCheckBtn');
        if (countEl)  countEl.textContent = crossed;
        if (checkBtn) checkBtn.disabled = (crossed === 0);
      });
      grid.appendChild(item);
    }
    container.appendChild(grid);

    const prog = document.createElement('div');
    prog.className = 'co-progress';
    prog.innerHTML = `Crossed off: <span class="co-count" id="coCountEl">0</span>`;
    container.appendChild(prog);

    const btnRow = document.createElement('div');
    btnRow.className = 'co-btn-row';

    const resetBtn = document.createElement('button');
    resetBtn.className = 'co-reset-btn';
    resetBtn.textContent = '↺ Reset';
    resetBtn.addEventListener('click', () => { if (!answered) build(); });

    const checkBtn = document.createElement('button');
    checkBtn.id = 'coCheckBtn';
    checkBtn.className = 'co-check-btn';
    checkBtn.textContent = '✓ Check Answer';
    checkBtn.disabled = true;
    checkBtn.addEventListener('click', () => {
      if (answered) return;
      const result = document.createElement('div');
      result.className = 'co-result';
      result.textContent = `${q.total} − ${crossed} = ${q.total - crossed}`;
      container.insertBefore(result, btnRow);
      setTimeout(() => onActivityAnswer(String(q.total - crossed), q.correct), 500);
    });

    btnRow.appendChild(resetBtn);
    btnRow.appendChild(checkBtn);
    container.appendChild(btnRow);
  }

  build();
}

/* ── Tap-to-Count ──────────────────────────────────────── */
function renderCountTap(q) {
  const container = document.getElementById('activityContainer');
  container.style.display = 'flex';
  document.getElementById('answersGrid').style.display = 'none';
  document.getElementById('visualDisplay').innerHTML = '';
  document.getElementById('visualDisplay').setAttribute('data-empty', 'true');

  const items = q.items || [];
  let tapped = new Set();

  container.innerHTML = '';

  const hint = document.createElement('div');
  hint.className = 'count-hint-text';
  hint.textContent = 'Tap each one to count!';

  const grid = document.createElement('div');
  grid.className = 'count-grid';

  items.forEach((emoji, i) => {
    const btn = document.createElement('button');
    btn.className = 'count-item';
    btn.innerHTML = `<span class="count-emoji">${emoji}</span>`;
    btn.addEventListener('click', () => {
      if (answered || tapped.has(i)) return;
      tapped.add(i);
      btn.classList.add('tapped');
      const badge = document.createElement('span');
      badge.className = 'count-badge';
      badge.textContent = tapped.size;
      btn.appendChild(badge);
      speakText(String(tapped.size));
      const numEl = document.getElementById('countNum');
      if (numEl) {
        numEl.textContent = tapped.size;
        numEl.classList.add('pop');
        setTimeout(() => numEl.classList.remove('pop'), 300);
      }
      if (tapped.size === items.length) {
        hint.textContent = `You counted ${items.length}! `;
        setTimeout(() => onActivityAnswer(String(items.length), q.correct), 800);
      }
    });
    grid.appendChild(btn);
  });

  const countDisplay = document.createElement('div');
  countDisplay.className = 'count-display';
  countDisplay.innerHTML = `<span id="countNum">0</span>`;

  container.appendChild(hint);
  container.appendChild(grid);
  container.appendChild(countDisplay);
}

/* ── Tap-to-Add ────────────────────────────────────────── */
function renderTapAdd(q) {
  const container = document.getElementById('activityContainer');
  container.style.display = 'flex';
  document.getElementById('answersGrid').style.display = 'none';

  const groupA   = q.groupA;    // number of static items
  const groupB   = q.groupB;    // number of items to tap over
  const emoji    = q.emoji || '⭐';
  let moved      = 0;

  container.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.className = 'tap-add-wrap';

  // Group A (destination)
  const groupAEl = document.createElement('div');
  groupAEl.className = 'tap-group group-a';
  groupAEl.innerHTML = `<div class="tap-group-label">Group A</div>
    <div class="tap-group-items" id="groupAItems">
      ${'<span class="tap-item">'+emoji+'</span>'.repeat(groupA)}
    </div>`;

  // Group B (source — tap to move)
  const groupBEl = document.createElement('div');
  groupBEl.className = 'tap-group group-b';
  groupBEl.innerHTML = `<div class="tap-group-label">Tap to add →</div>
    <div class="tap-group-items" id="groupBItems"></div>`;

  wrap.appendChild(groupAEl);
  wrap.appendChild(groupBEl);

  const eqDisplay = document.createElement('div');
  eqDisplay.className = 'tap-equation';
  eqDisplay.innerHTML = `<span class="tap-eq-a">${groupA}</span> <span class="tap-eq-plus">+</span> <span class="tap-eq-b" id="tapEqB">?</span> <span class="tap-eq-eq">=</span> <span class="tap-eq-ans" id="tapEqAns">?</span>`;

  const hint = document.createElement('div');
  hint.className = 'tap-hint';
  hint.textContent = `Tap each ${emoji} to move it over!`;

  const totalDisplay = document.createElement('div');
  totalDisplay.className = 'tap-total';
  totalDisplay.innerHTML = `Total: <span class="t-num" id="tapTotal">${groupA}</span>`;

  container.appendChild(eqDisplay);
  container.appendChild(wrap);
  container.appendChild(hint);
  container.appendChild(totalDisplay);

  // Build moveable items in group B
  const bItems = document.getElementById('groupBItems');
  for (let i = 0; i < groupB; i++) {
    const item = document.createElement('span');
    item.className = 'tap-item moveable';
    item.textContent = emoji;
    item.addEventListener('click', () => {
      if (answered || item.classList.contains('moved')) return;
      item.classList.remove('moveable');
      item.classList.add('moved');
      moved++;

      // Add to group A
      const newItem = document.createElement('span');
      newItem.className = 'tap-item bounce-in';
      newItem.textContent = emoji;
      document.getElementById('groupAItems').appendChild(newItem);

      // Update total
      const totalEl = document.getElementById('tapTotal');
      totalEl.textContent = groupA + moved;
      totalEl.classList.add('bounce');
      setTimeout(() => totalEl.classList.remove('bounce'), 350);

      // Update equation display
      const eqB   = document.getElementById('tapEqB');
      const eqAns = document.getElementById('tapEqAns');
      if (eqB)   { eqB.textContent   = moved; eqB.classList.add('eq-pop'); setTimeout(() => eqB.classList.remove('eq-pop'), 300); }
      if (eqAns) { eqAns.textContent = groupA + moved; eqAns.classList.add('eq-pop'); setTimeout(() => eqAns.classList.remove('eq-pop'), 300); }

      if (moved === groupB) {
        hint.textContent = `🎉 ${groupA} + ${groupB} = ${groupA + groupB}`;
        setTimeout(() => onActivityAnswer(String(groupA + groupB), q.correct), 700);
      }
    });
    bItems.appendChild(item);
  }
}

/* ── Pattern Completion ────────────────────────────────── */
function renderPattern(q) {
  const container = document.getElementById('activityContainer');
  container.style.display = 'flex';
  document.getElementById('answersGrid').style.display = 'none';

  const pattern = q.pattern;       // array like ["🔴","🔵","🔴","🔵","?"]
  const choices = q.choices;       // array of possible answers
  const blankIdx = pattern.indexOf('?');

  container.innerHTML = '';

  // Pattern display row
  const display = document.createElement('div');
  display.className = 'pattern-display';
  pattern.forEach((item, i) => {
    if (item === '?') {
      const blank = document.createElement('div');
      blank.className = 'pattern-blank';
      blank.id = 'patternBlank';
      display.appendChild(blank);
    } else {
      const span = document.createElement('span');
      span.className = 'pattern-item';
      span.textContent = item;
      display.appendChild(span);
    }
  });
  container.appendChild(display);

  // Choice buttons
  const choicesEl = document.createElement('div');
  choicesEl.className = 'pattern-choices';
  choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.className = 'pattern-choice';
    btn.textContent = choice;
    btn.addEventListener('click', () => {
      if (answered) return;
      choicesEl.querySelectorAll('.pattern-choice').forEach(b => b.disabled = true);

      const isCorrect = choice === q.correct;
      btn.classList.add(isCorrect ? 'correct' : 'wrong');

      const blank = document.getElementById('patternBlank');
      if (blank) {
        blank.textContent = choice;
        blank.classList.add('filled');
      }

      if (isCorrect) {
        setTimeout(() => onActivityAnswer(choice, q.correct), 500);
      } else {
        // Show correct answer
        choicesEl.querySelectorAll('.pattern-choice').forEach(b => {
          if (b.textContent === q.correct) b.classList.add('correct');
        });
        setTimeout(() => onActivityAnswer(choice, q.correct), 800);
      }
    });
    choicesEl.appendChild(btn);
  });
  container.appendChild(choicesEl);
}

/* ── Shared activity answer handler ───────────────────── */
function onActivityAnswer(selected, correct) {
  if (answered) return;
  answered = true;
  incrementQuestionCount();
  const isCorrect = selected === correct;
  if (isCorrect) { score++; document.getElementById('currentScore').textContent = score; }
  setTimeout(() => showFeedback(isCorrect, correct), 200);
}

/* ============================================================
   TTS
   ============================================================ */
/* ---- Clara voice clips (pre-recorded mp3s) with fallback to the browser voice ---- */
let claraIds = null, claraAudio = null, claraSeq = 0;
let soundOn = true;
try { soundOn = localStorage.getItem('fsmSound') !== 'off'; } catch (e) {}
fetch('audio/clara/manifest.json').then(r => r.ok ? r.json() : null).then(j => {
  if (j && j.ids) { claraIds = new Set(j.ids); }
}).catch(() => {});
function claraSay(t) {
  return String(t).replace(/\+/g, ' plus ').replace(/[−–]/g, ' minus ').replace(/=/g, ' equals ')
    .replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/\s+/g, ' ').trim();
}
function claraId(t) {
  const n = claraSay(t).replace(/['’]/g, '').toLowerCase().replace(/[^\w\s]/g, ' ').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
  const sl = n.replace(/ /g, '-');
  if (sl.length <= 60) return sl || 'blank';
  let h = 0x811c9dc5;
  for (let i = 0; i < n.length; i++) { h ^= n.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return sl.slice(0, 50) + '-' + h.toString(16).padStart(8, '0');
}
function stopSpeech() {
  claraSeq++;
  if (claraAudio) { try { claraAudio.pause(); } catch (e) {} claraAudio = null; }
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}
function browserSpeak(text) {
  if (!window.speechSynthesis) return;
  const utt = new SpeechSynthesisUtterance(text);
  utt.rate = 0.88;
  utt.pitch = 1.0;
  window.speechSynthesis.speak(utt);
}
/* parts: a string, or an array of strings spoken one after the other */
function speakText(parts) {
  if (!Array.isArray(parts)) parts = [parts];
  stopSpeech();
  if (!soundOn) return;
  const ids = parts.map(claraId);
  const joined = parts.join(' ');
  if (!claraIds || !ids.every(id => claraIds.has(id))) { browserSpeak(joined); return; }
  const my = claraSeq;
  let i = 0;
  const next = () => {
    if (my !== claraSeq || i >= ids.length) return;
    const a = new Audio('audio/clara/' + ids[i] + '.mp3');
    claraAudio = a;
    let failed = false;
    const fail = () => {
      if (failed || my !== claraSeq) return;
      failed = true;
      browserSpeak(parts.slice(i).join(' '));
    };
    a.addEventListener('error', fail);
    a.addEventListener('ended', () => { i++; next(); });
    const pr = a.play();
    if (pr && pr.catch) pr.catch(fail);
  };
  next();
}
function setSoundBtn() {
  const b = document.getElementById('soundBtn');
  if (!b) return;
  b.innerHTML = soundOn ? '<img src="img/ui/fsm/speaker-on.webp" alt="" width="20" height="20" style="vertical-align:middle"> Sound on' : '<img src="img/ui/fsm/speaker-off.webp" alt="" width="20" height="20" style="vertical-align:middle"> Sound off';
  b.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
}
(function () {
  const mk = () => {
    if (document.getElementById('soundBtn')) return;
    const b = document.createElement('button');
    b.type = 'button'; b.id = 'soundBtn';
    b.style.cssText = 'white-space:nowrap;min-height:44px;padding:0 10px;border-radius:50px;border:2px solid #0f1e64;background:#fff;color:#0f1e64;font:700 .78rem "Comic Sans MS","Comic Sans",Chalkboard SE,sans-serif;cursor:pointer;touch-action:manipulation;margin-right:4px';
    b.addEventListener('click', () => {
      soundOn = !soundOn;
      try { localStorage.setItem('fsmSound', soundOn ? 'on' : 'off'); } catch (e) {}
      if (!soundOn) stopSpeech();
      setSoundBtn();
    });
    const host = document.querySelector('.quiz-score-display');
    if (host) host.insertBefore(b, host.firstChild); else document.body.appendChild(b);
    setSoundBtn();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mk); else mk();
})();

function speakQuestion() {
  const q = questions[currentIndex];
  if (!q) return;
  speakText(q.q);
}

/* ============================================================
   SHUFFLE
   ============================================================ */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* No-repeat rule: questions come from a shuffle-without-replacement bag (reshuffled only when every question has been used),
   a round never holds the same question twice, and the same correct answer never appears twice in a row (also across Play Again). */
var _bag = [], _lastCorrect = null;
function drawRound() {
  const n = Math.min(10, allQuestions.length), out = [];
  while (out.length < n) {
    let k = _bag.findIndex(q => out.indexOf(q) < 0);
    if (k < 0) { _bag = shuffle(allQuestions); k = _bag.findIndex(q => out.indexOf(q) < 0); }
    out.push(_bag.splice(k, 1)[0]);
  }
  /* order the round so no correct answer follows itself (also across Play Again); backtracking, best effort if impossible */
  const used = new Array(n).fill(false), seq = [];
  function place(last) {
    if (seq.length === n) return true;
    for (let i = 0; i < n; i++) {
      if (used[i] || String(out[i].correct) === last) continue;
      used[i] = true; seq.push(out[i]);
      if (place(String(out[i].correct))) return true;
      seq.pop(); used[i] = false;
    }
    return false;
  }
  if (!place(_lastCorrect)) { seq.length = 0; used.fill(false); if (!place(null)) { out.forEach(q => seq.push(q)); } }
  _lastCorrect = String(seq[seq.length - 1].correct);
  return seq;
}

/* ============================================================
   INIT & QUESTION DISPLAY
   ============================================================ */
function init() {
  const params = new URLSearchParams(window.location.search);
  currentGrade = params.get('grade') || 'prek';
  currentTopic = params.get('topic') || 'counting5';
  const _test = params.get('test'); window.FSM_UC = (_test === 'pre' || _test === 'post') ? { mode: _test, unit: currentTopic } : null;
  if (window.FSM_UC && _test === 'post') currentTopic = currentTopic + '-final';
  const topicData = QUESTIONS[currentGrade] && QUESTIONS[currentGrade][currentTopic];
  if (!topicData) { window.location.href = 'index.html'; return; }
  document.getElementById('topicTitle').textContent = window.FSM_UC ? (window.FSM_UC.mode === 'pre' ? 'Check what I know: ' : 'Show what I learned: ') + topicData.title : topicData.title;
  allQuestions = topicData.questions;
  questions    = drawRound();
  showQuestion();
}

function showQuestion() {
  if (currentIndex >= questions.length) { showEndScreen(); return; }
  if (checkQuestionGate()) return;
  answered = false;
  const q     = questions[currentIndex];
  const total = questions.length;

  document.getElementById('questionCounter').textContent = `Question ${currentIndex + 1} of ${total}`;
  document.getElementById('progressBar').style.width     = `${((currentIndex + 1) / total) * 100}%`;
  document.getElementById('questionText').textContent    = q.q;
  document.getElementById('currentScore').textContent   = score;

  const stdBadge = document.getElementById('standardBadge');
  const STD_PLAIN = {"K.CC.1": "Count to 100", "K.CC.2": "Count forward", "K.CC.3": "Write numbers 0 to 20", "K.CC.4": "Count objects", "K.CC.5": "How many?", "K.CC.6": "Compare groups", "K.CC.7": "Compare numbers", "K.OA.1": "Add and take away", "K.OA.2": "Number stories", "K.OA.3": "Break numbers apart", "K.OA.4": "Make 10", "K.OA.5": "Add and take away to 5", "K.NBT.1": "Teen numbers", "K.MD.1": "Things we measure", "K.MD.2": "Compare objects", "K.MD.3": "Sort and count", "K.G.1": "Position words", "K.G.2": "Name shapes", "K.G.3": "Flat and solid shapes", "K.G.4": "Describe shapes", "K.G.5": "Build shapes", "K.G.6": "Join shapes"};
  if (stdBadge) { const codes = (q.standard || '').split(/[,;]\s*/); const first = (q.standard || '').match(/K\.[A-Z]+\.\d/); stdBadge.textContent = first && STD_PLAIN[first[0]] ? STD_PLAIN[first[0]] : (q.standard && !/^K\./.test(q.standard) && !/^Enrichment/i.test(q.standard) ? q.standard : ''); stdBadge.setAttribute('data-code', q.standard || ''); }

  // Hide submit row (shown only for MC questions)
  const submitRowEl = document.getElementById('submitRow');
  if (submitRowEl) submitRowEl.style.display = 'none';

  // Reset activity container
  const actEl = document.getElementById('activityContainer');
  actEl.style.display = 'none';
  actEl.innerHTML = '';

  // Reset answers grid
  const grid = document.getElementById('answersGrid');
  grid.style.display = '';
  grid.innerHTML = '';

  // Visual
  const visualEl = document.getElementById('visualDisplay');
  const html = renderVisual(q.visual);
  if (html) {
    visualEl.innerHTML = html;
    visualEl.removeAttribute('data-empty');
  } else {
    visualEl.innerHTML = '';
    visualEl.setAttribute('data-empty', 'true');
  }

  // Dispatch by question type
  const qType = q.type || 'mc';

  if (qType === 'cross_off') {
    renderCrossOff(q);
  } else if (qType === 'tap_add') {
    renderTapAdd(q);
  } else if (qType === 'pattern_complete') {
    renderPattern(q);
  } else if (qType === 'count_tap') {
    renderCountTap(q);
  } else {
    // Default: multiple choice with submit button
    const isWide = q.answers && q.answers.length === 2;
    grid.className = isWide ? 'answers-grid wide' : 'answers-grid';
    const submitRow = document.getElementById('submitRow');
    const submitBtn = document.getElementById('submitBtn');
    submitRow.style.display = 'block';
    submitBtn.style.opacity = '0.4';
    submitBtn.style.pointerEvents = 'none';
    let selectedBtn = null, selectedVal = null;
    submitBtn.onclick = null;

    shuffle(q.answers).forEach(answer => {
      const btn = document.createElement('button');
      btn.className   = 'answer-btn';
      btn.dataset.val = answer;
      const hasWords = /[a-zA-Z]/.test(answer);
      btn.innerHTML   = `<span class="ans-text">${answer}</span>${hasWords ? '<span class="ans-speak" role="button" title="Hear this answer" aria-label="Listen"><img src="img/ui/fsm/speaker-on.webp" alt="" width="22" height="22" style="vertical-align:middle"></span>' : ''}`;
      if (hasWords) {
        btn.querySelector('.ans-speak').addEventListener('click', e => {
          e.stopPropagation();
          speakText(String(answer).replace(/<[^>]*>/g, ' '));
        });
      }
      btn.addEventListener('click', () => {
        if (answered) return;
        document.querySelectorAll('.answer-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedBtn = btn; selectedVal = answer;
        submitBtn.style.opacity = '1';
        submitBtn.style.pointerEvents = 'auto';
      });
      grid.appendChild(btn);
    });

    submitBtn.onclick = () => {
      if (!selectedBtn || answered) return;
      submitRow.style.display = 'none';
      onAnswer(selectedBtn, selectedVal, q.correct);
    };
  }

}

function onAnswer(btn, selected, correct) {
  if (answered) return;
  answered = true;
  incrementQuestionCount();
  const isCorrect = selected === correct;
  document.querySelectorAll('.answer-btn').forEach(b => {
    b.disabled = true;
    if (b.dataset.val === correct) b.classList.add('correct');
  });
  if (!isCorrect) btn.classList.add('wrong');
  else { score++; document.getElementById('currentScore').textContent = score; }
  setTimeout(() => showFeedback(isCorrect, correct), 450);
}

function showFeedback(isCorrect, correct) {
  const overlay = document.getElementById('feedbackOverlay');
  const emoji   = document.getElementById('feedbackEmoji');
  const msg     = document.getElementById('feedbackMsg');
  const nextBtn = document.getElementById('nextBtn');

  if (isCorrect) {
    const pick = CORRECT_MSG[Math.floor(Math.random() * CORRECT_MSG.length)];
    emoji.textContent = pick[1];
    msg.textContent   = pick[0];
    overlay.style.background = 'rgba(0,80,0,0.35)';
    speakText(pick[0].replace(/[^\w\s!]/g, ''));
  } else {
    emoji.textContent = '🤔';
    msg.innerHTML = `${WRONG_MSG[Math.floor(Math.random() * WRONG_MSG.length)]}<br><span style="font-size:0.9rem;color:#555;font-family:'Comic Sans MS','Comic Neue',sans-serif">The answer is <strong>${correct}</strong></span>`;
    overlay.style.background = 'rgba(100,0,0,0.25)';
    speakText(['The answer is', String(correct)]);
  }

  nextBtn.textContent = currentIndex + 1 >= questions.length ? 'See Results! 🎊' : 'Next →';
  overlay.classList.add('show');
}

function nextQuestion() {
  stopSpeech();
  document.getElementById('feedbackOverlay').classList.remove('show');
  currentIndex++;
  showQuestion();
}

function saveMoney(earned) {
  const prev = parseFloat(localStorage.getItem('fsm_dollars') || '0');
  localStorage.setItem('fsm_dollars', (prev + earned * 0.05).toFixed(2));
}

function checkQuestionGate() {
  return false; // free, unlimited, no login (25 Nov 2026)
  const count = parseInt(localStorage.getItem('fsm_q_count') || '0');
  const loggedIn = localStorage.getItem('fsm_session');
  if (count >= 30 && !loggedIn) {
    document.getElementById('loginGate').style.display = 'flex';
    return true;
  }
  return false;
}

function incrementQuestionCount() {
  const count = parseInt(localStorage.getItem('fsm_q_count') || '0');
  localStorage.setItem('fsm_q_count', count + 1);
}

function showEndScreen() {
  if (window.FSM_UC && window.fsmUnitEnd) { document.getElementById('feedbackOverlay').classList.remove('show'); window.fsmUnitEnd(score, questions.length); return; }
  document.getElementById('feedbackOverlay').classList.remove('show');
  const total = questions.length;
  const pct   = Math.round((score / total) * 100);
  let stars, title;
  if (pct >= 90)      { stars = '⭐⭐⭐'; title = "Amazing! You're a Math Star! 🌟"; }
  else if (pct >= 70) { stars = '⭐⭐';   title = 'Great Job! Keep It Up! 👏'; }
  else                { stars = '⭐';     title = 'Good Try! Practice Makes Perfect! 💪'; }
  document.getElementById('endStars').textContent = stars;
  document.getElementById('endTitle').textContent  = title;
  document.getElementById('endScore').textContent  = `You got ${score} out of ${total} correct! (${pct}%)`;
  document.getElementById('endScreen').style.display = 'flex';
  speakText(title.replace(/[^\w\s!]/g, ''));
}

function showStorePrompt() {
  var raw = localStorage.getItem('fsm_purchases');
  var purchases = {};
  try {
    var parsed = JSON.parse(raw || '{}');
    if (Array.isArray(parsed)) { parsed.forEach(function(id) { purchases[id] = 1; }); }
    else { purchases = parsed; }
  } catch(e) {}
  function owns(id) { return (purchases[id] || 0) > 0; }

  var PET_INFO = {
    'fishpet':  { emoji:'🐟', name:'Goldfish',  food:'fish-food',     bed:'fish-tank'  },
    'turtle':   { emoji:'🐢', name:'Turtle',    food:'turtle-food',   bed:'duck-pond'        },
    'duck':     { emoji:'🐥', name:'Ducky',     food:'duck-food',     bed:'duck-pond'        },
    'hamster':  { emoji:'🐹', name:'Hamster',   food:'hamster-food',  bed:'hamster-habitat'  },
    'owl':      { emoji:'🦉', name:'Owl',       food:'owl-food',      bed:'bird-perch'       },
    'hedgehog': { emoji:'🦔', name:'Hedgehog',  food:'hedgehog-food', bed:'cozy-burrow'      },
    'lamb':     { emoji:'🐑', name:'Lamb',      food:'lamb-food',     bed:'farm-barn'        },
    'bunny':    { emoji:'🐰', name:'Bunny',     food:'bunny-food',    bed:'bunny-house'      },
    'ferret':   { emoji:'🐾', name:'Ferret',    food:'ferret-food',   bed:'cozy-burrow'      },
    'monkey':   { emoji:'🐵', name:'Monkey',    food:'monkey-food',   bed:'jungle-treehouse' },
    'piggy':    { emoji:'🐷', name:'Piggy',     food:'piggy-food',    bed:'farm-barn'        },
    'robo-dog': { emoji:'🤖', name:'Robo Dog',  food:'robo-dog-fuel', bed:'robo-doghouse'     },
    'robo-cat': { emoji:'🐱', name:'Robo Cat',  food:'robo-cat-fuel', bed:'robo-cat-pod'      },
    'puppy-pet':{ emoji:'🐶', name:'Puppy',     food:'dog-food',      bed:'doghouse'          },
    'kitty-pet':{ emoji:'🐱', name:'Kitty',     food:'cat-food',      bed:'cat-castle'        },
    'pony':     { emoji:'🐴', name:'Pony',      food:'pony-food',     bed:'pastel-stable'     },
    'parrot':   { emoji:'🦜', name:'Parrot',    food:'parrot-food',   bed:'bird-perch'        },
    'alien':    { emoji:'👽', name:'Alien',     food:'alien-food',    bed:'alien-pod'         },
    'dino':     { emoji:'🦕', name:'Dino',      food:'dino-food',     bed:'dino-hideout'      },
    'chicken':  { emoji:'🐔', name:'Chicken',   food:'chicken-food',  bed:'chicken-coop'      },
    'snake':    { emoji:'🐍', name:'Snake',     food:'snake-food',    bed:'swamp-terrarium'   },
    'lizard':   { emoji:'🦎', name:'Lizard',    food:'lizard-food',   bed:'swamp-terrarium'   },
    'cow':      { emoji:'🐮', name:'Cow',       food:'cow-food',      bed:'farm-barn'         },
    'goat':     { emoji:'🐐', name:'Goat',      food:'goat-food',     bed:'farm-barn'         },
    'gator':    { emoji:'🐊', name:'Gator',     food:'gator-food',    bed:'swamp-terrarium'   },
    'frog':     { emoji:'🐸', name:'Froggy',    food:'frog-food',     bed:'swamp-terrarium'   },
  };
  var ownedPetIds = Object.keys(PET_INFO).filter(owns);
  var hasBed    = ['pet-bed','pet-carrier','doghouse','cat-tree','fish-tank','space-pod'].some(owns);
  var hasAccess = ['collar-leash','squeaky-toy','blue-bow','party-hat','sunglasses','star-tag','pet-ball','robo-charger'].some(owns);

  var emoji, title, body, href;

  if (ownedPetIds.length > 0) {
    var hungryId = ownedPetIds.find(function(id) {
      return PET_INFO[id].food && !owns(PET_INFO[id].food);
    });
    if (hungryId) {
      var p = PET_INFO[hungryId];
      emoji = p.emoji; title = p.name + ' is hungry! 🍖';
      body  = 'Keep playing to earn money and buy ' + p.name + ' some food!';
      href  = 'store.html';
    } else if (!hasBed) {
      var p2 = PET_INFO[ownedPetIds[0]];
      emoji = p2.emoji; title = p2.name + ' needs a home! 🏠';
      body  = 'Keep playing to earn money and get ' + p2.name + ' a cozy place!';
      href  = 'store.html';
    } else if (!hasAccess) {
      var p3 = PET_INFO[ownedPetIds[0]];
      emoji = p3.emoji; title = p3.name + ' wants accessories! 🎀';
      body  = 'Keep playing to earn money for collars, bows, and more!';
      href  = 'store.html';
    } else {
      // Fully cared-for — nudge toward adopting another pet
      var allPetIds = Object.keys(PET_INFO);
      var unadopted = allPetIds.find(function(id) { return !owns(id); });
      if (!unadopted) return;
      var up = PET_INFO[unadopted];
      emoji = up.emoji; title = up.name + ' wants to be adopted! 🐾';
      body  = 'Keep playing to earn money and give ' + up.name + ' a home!';
      href  = 'store.html';
    }
  } else {
    emoji = '🐾'; title = 'Adopt your first pet! 🐾';
    body  = 'Answer questions, earn money, and visit the Pet Shop!';
    href  = 'store.html';
  }

  var prompt = document.getElementById('storePrompt');
  if (!prompt) return;
  document.getElementById('storePromptEmoji').textContent = emoji;
  document.getElementById('storePromptTitle').textContent = title;
  document.getElementById('storePromptBody').textContent  = body;
  document.getElementById('storePromptBtn').href = href;

  prompt.style.display = 'flex';
  setTimeout(function() {
    document.getElementById('storePromptCard').style.transform = 'translateY(0)';
  }, 30);
}

function retry() {
  currentIndex = 0; score = 0;
  document.getElementById('endScreen').style.display = 'none';
  document.getElementById('currentScore').textContent = '0';
  questions = drawRound();
  showQuestion();
}

/* ============================================================
   EVENT LISTENERS
   ============================================================ */
document.getElementById('nextBtn').addEventListener('click', nextQuestion);
document.getElementById('retryBtn').addEventListener('click', retry);

const speakBtn = document.getElementById('speakBtn');
if (speakBtn) speakBtn.addEventListener('click', speakQuestion);

init();

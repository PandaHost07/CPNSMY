(function () {
  'use strict';

  var DATA = window.CPNS_DATA || { subtests: [], strategy: [] };
  var SUBTESTS = DATA.subtests || [];
  var STRATEGY = DATA.strategy || [];
  var STORAGE_KEY = 'cpns-speedlab-v1';
  var COMFORT_KEY = 'cpns-speedlab-comfort-v1';
  var LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  var app = document.getElementById('app');
  var session = null;
  var store = loadStore();
  var comfort = loadComfort();
  var rest = { enabled: false, eyeAt: 0, breakAt: 0, overlay: null, overlayUntil: 0, overlayStartedAt: 0, pausedQuiz: false };
  var toastTimer = null;

  /* ============================== Util ============================== */

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function qsa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function fmtClock(sec) {
    var s = Math.max(0, Math.floor(sec));
    return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
  }

  function fmt1(n) {
    return (Math.round(n * 10) / 10).toFixed(1).replace('.', ',');
  }

  function fmtPct(part, whole) {
    return whole ? Math.round((part / whole) * 100) + '%' : '—';
  }

  function fmtAvgTime(sec) {
    if (!isFinite(sec)) return '—';
    var s = Math.max(0, Math.round(sec));
    if (s < 60) return s + ' dtk';
    return Math.floor(s / 60) + ' mnt ' + (s % 60) + ' dtk';
  }

  function shorten(text, max) {
    var s = String(text || '');
    return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
  }

  function showToast(message) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  /* ========================= Persiapkan data ========================= */

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededRandom(seed) {
    var t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Mengacak urutan opsi secara deterministik (sama setiap kali halaman dibuka) agar jawaban tidak selalu di posisi yang sama. */
  function shuffledQuestion(q, seedText) {
    var rand = seededRandom(hashString(seedText));
    var order = q.options.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    var next = Object.assign({}, q);
    next.options = order.map(function (i) { return q.options[i]; });
    if (q.answer !== undefined) next.answer = order.indexOf(q.answer);
    if (q.scores) next.scores = order.map(function (i) { return q.scores[i]; });
    return next;
  }

  function prepareData() {
    SUBTESTS.forEach(function (sub) {
      (sub.categories || []).forEach(function (cat) {
        cat.questions = (cat.questions || []).map(function (q, i) {
          var withId = Object.assign({}, q, { id: cat.id + '-q' + (i + 1) });
          return shuffledQuestion(withId, withId.id);
        });
      });
    });
  }

  /* ======================== Penyimpanan progres ======================== */

  function defaultStore() {
    return { stats: { byCat: {} }, updatedAt: null };
  }

  function loadStore() {
    var base = defaultStore();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.stats && parsed.stats.byCat && typeof parsed.stats.byCat === 'object') {
        Object.keys(parsed.stats.byCat).forEach(function (key) {
          var c = parsed.stats.byCat[key] || {};
          base.stats.byCat[key] = {
            answered: Number(c.answered) || 0,
            correct: Number(c.correct) || 0,
            time: Number(c.time) || 0,
            points: Number(c.points) || 0,
            maxPoints: Number(c.maxPoints) || 0,
            seen: (c.seen && typeof c.seen === 'object') ? c.seen : {}
          };
        });
        base.updatedAt = parsed.updatedAt || null;
      }
    } catch (e) {
      /* localStorage tidak tersedia: tetap jalan tanpa simpan progres */
    }
    return base;
  }

  function saveStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      /* abaikan */
    }
  }

  function getCatStat(catId) {
    var byCat = store.stats.byCat;
    if (!byCat[catId]) byCat[catId] = { answered: 0, correct: 0, time: 0, points: 0, maxPoints: 0, seen: {} };
    if (!byCat[catId].seen) byCat[catId].seen = {};
    return byCat[catId];
  }

  function recordAnswer(catId, q, isCorrect, elapsed, score) {
    var cs = getCatStat(catId);
    cs.answered += 1;
    cs.time += elapsed;
    if (q.scores) {
      cs.points += score;
      cs.maxPoints += 5;
    } else if (isCorrect) {
      cs.correct += 1;
    }
    cs.seen[q.id] = true;
    store.updatedAt = Date.now();
    saveStore();
  }

  /* ======================== Nyaman mata ======================== */

  function defaultComfort() {
    return { theme: 'light', fontScale: 100, reduceMotion: false, focusMode: false, breakReminder: false };
  }

  function loadComfort() {
    var c = defaultComfort();
    try {
      var raw = window.localStorage.getItem(COMFORT_KEY);
      if (!raw) return c;
      var p = JSON.parse(raw);
      if (!p || typeof p !== 'object') return c;
      if (p.theme === 'light' || p.theme === 'warm' || p.theme === 'dark') c.theme = p.theme;
      var fs = Number(p.fontScale);
      if (isFinite(fs)) c.fontScale = Math.min(130, Math.max(90, Math.round(fs / 5) * 5));
      c.reduceMotion = !!p.reduceMotion;
      c.focusMode = !!p.focusMode;
      c.breakReminder = !!p.breakReminder;
    } catch (e) {
      /* localStorage tidak tersedia: pakai default */
    }
    return c;
  }

  function saveComfort() {
    try {
      window.localStorage.setItem(COMFORT_KEY, JSON.stringify(comfort));
    } catch (e) {
      /* abaikan */
    }
  }

  function applyComfort() {
    var root = document.documentElement;
    if (comfort.theme === 'light') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', comfort.theme);
    root.style.setProperty('--text-scale', String(comfort.fontScale / 100));
    root.classList.toggle('reduce-motion', !!comfort.reduceMotion);
    document.body.classList.toggle('focus-mode', !!comfort.focusMode);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', comfort.theme === 'dark' ? '#0f131a' : (comfort.theme === 'warm' ? '#f2e8d5' : '#f6f4ef'));
    }
    var exit = document.getElementById('focusExit');
    if (exit) exit.hidden = !comfort.focusMode;
    syncComfortUI();
  }

  function syncComfortUI() {
    var panel = document.getElementById('comfortPanel');
    var btn = document.getElementById('comfortBtn');
    if (btn) btn.setAttribute('aria-expanded', panel && panel.classList.contains('open') ? 'true' : 'false');
    qsa('.theme-chip').forEach(function (chip) {
      var on = chip.getAttribute('data-theme-option') === comfort.theme;
      chip.classList.toggle('active', on);
      chip.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var range = document.getElementById('fontScaleRange');
    if (range) range.value = String(comfort.fontScale);
    var label = document.getElementById('fontScaleValue');
    if (label) label.textContent = comfort.fontScale + '%';
    var reduce = document.getElementById('reduceMotionToggle');
    if (reduce) reduce.checked = !!comfort.reduceMotion;
    var focus = document.getElementById('focusModeToggle');
    if (focus) focus.checked = !!comfort.focusMode;
    var brk = document.getElementById('breakToggle');
    if (brk) brk.checked = !!comfort.breakReminder;
    updateBreakStatus();
  }

  function closeComfortPanel() {
    var panel = document.getElementById('comfortPanel');
    if (panel) panel.classList.remove('open');
    syncComfortUI();
  }

  function toggleComfortPanel(force) {
    var panel = document.getElementById('comfortPanel');
    if (!panel) return;
    var open = (typeof force === 'boolean') ? force : !panel.classList.contains('open');
    panel.classList.toggle('open', open);
    syncComfortUI();
    if (open) updateBreakStatus();
  }

  function updateBreakStatus() {
    var el = document.getElementById('breakStatus');
    if (!el) return;
    if (!comfort.breakReminder) {
      el.textContent = 'Pengingat istirahat nonaktif.';
      return;
    }
    if (!rest.enabled) {
      el.textContent = 'Menyiapkan pengingat...';
      return;
    }
    var now = Date.now();
    el.textContent = 'Mata ' + fmtClock(Math.max(0, rest.eyeAt - now) / 1000) + ' lagi · Istirahat ' + fmtClock(Math.max(0, rest.breakAt - now) / 1000) + ' lagi';
  }

  function startBreakClock() {
    rest.enabled = true;
    var now = Date.now();
    rest.eyeAt = now + 20 * 60 * 1000;
    rest.breakAt = now + 25 * 60 * 1000;
    updateBreakStatus();
  }

  function stopBreakClock() {
    rest.enabled = false;
    rest.eyeAt = 0;
    rest.breakAt = 0;
    closeBreakOverlay();
    updateBreakStatus();
  }

  function syncBreakClock() {
    if (comfort.breakReminder && !rest.enabled) startBreakClock();
    else if (!comfort.breakReminder && rest.enabled) stopBreakClock();
    updateBreakStatus();
  }

  function showBreakOverlay(kind) {
    if (rest.overlay) return;
    var overlay = document.getElementById('breakOverlay');
    if (!overlay) return;
    var isEye = kind === 'eye';
    rest.overlay = kind;
    rest.overlayStartedAt = Date.now();
    rest.overlayUntil = rest.overlayStartedAt + (isEye ? 20000 : 5 * 60 * 1000);
    rest.pausedQuiz = !!(session && !session.finished && !session.answers[session.index]);

    var title = document.getElementById('breakTitle');
    var text = document.getElementById('breakText');
    var emoji = document.getElementById('breakEmoji');
    var skip = document.getElementById('breakSkip');
    if (title) title.textContent = isEye ? 'Istirahat mata 20-20-20' : 'Waktunya istirahat 5 menit';
    if (text) {
      text.textContent = isEye
        ? 'Alihkan pandangan ke objek yang jauh (±6 meter) selama 20 detik. Berkedip pelan dan longgarkan bahu.'
        : 'Jauhkan mata dari layar. Berdiri, minum air, dan lakukan peregangan ringan.';
    }
    if (emoji) emoji.textContent = isEye ? '👀' : '🌿';
    if (skip) skip.textContent = isEye ? 'Lewati' : 'Lewati istirahat';
    var count = document.getElementById('breakCount');
    if (count) count.textContent = isEye ? '20' : '05:00';
    overlay.hidden = false;
    if (skip) {
      try { skip.focus({ preventScroll: true }); } catch (e) { skip.focus(); }
    }
    tickBreakOverlay();
  }

  function tickBreakOverlay() {
    if (!rest.overlay) return;
    var left = Math.max(0, rest.overlayUntil - Date.now());
    var count = document.getElementById('breakCount');
    if (count) {
      count.textContent = rest.overlay === 'eye' ? String(Math.ceil(left / 1000)) : fmtClock(left / 1000);
    }
    if (left <= 0) closeBreakOverlay();
  }

  function closeBreakOverlay() {
    if (!rest.overlay) return;
    var kind = rest.overlay;
    var started = rest.overlayStartedAt;
    rest.overlay = null;
    rest.overlayUntil = 0;
    var overlay = document.getElementById('breakOverlay');
    if (overlay) overlay.hidden = true;
    if (rest.pausedQuiz && session && !session.finished && !session.answers[session.index]) {
      session.qStart += Math.max(0, Date.now() - started);
    }
    rest.pausedQuiz = false;
    if (comfort.breakReminder) {
      var now = Date.now();
      rest.eyeAt = now + 20 * 60 * 1000;
      if (kind === 'break') rest.breakAt = now + 25 * 60 * 1000;
    }
    updateBreakStatus();
    var firstOption = document.querySelector('.option:not(:disabled)');
    if (firstOption) {
      try { firstOption.focus({ preventScroll: true }); } catch (e) { /* abaikan */ }
    }
  }

  function tickComfort() {
    if (!comfort.breakReminder || !rest.enabled) return;
    if (document.visibilityState === 'hidden') return;
    if (rest.overlay) {
      tickBreakOverlay();
      updateBreakStatus();
      return;
    }
    var now = Date.now();
    if (now >= rest.breakAt) showBreakOverlay('break');
    else if (now >= rest.eyeAt) showBreakOverlay('eye');
    updateBreakStatus();
  }

  function initComfortControls() {
    var range = document.getElementById('fontScaleRange');
    if (range) {
      range.addEventListener('input', function () {
        comfort.fontScale = Math.min(130, Math.max(90, Number(range.value) || 100));
        applyComfort();
        saveComfort();
      });
    }
    var reduce = document.getElementById('reduceMotionToggle');
    if (reduce) {
      reduce.addEventListener('change', function () {
        comfort.reduceMotion = reduce.checked;
        applyComfort();
        saveComfort();
      });
    }
    var focus = document.getElementById('focusModeToggle');
    if (focus) {
      focus.addEventListener('change', function () {
        comfort.focusMode = focus.checked;
        applyComfort();
        saveComfort();
        if (focus.checked) {
          closeComfortPanel();
          var exit = document.getElementById('focusExit');
          if (exit) {
            try { exit.focus({ preventScroll: true }); } catch (e) { exit.focus(); }
          }
        }
      });
    }
    var brk = document.getElementById('breakToggle');
    if (brk) {
      brk.addEventListener('change', function () {
        comfort.breakReminder = brk.checked;
        saveComfort();
        syncBreakClock();
      });
    }
  }

  /* ========================= Pencarian & agregat ========================= */

  function findSubtest(id) {
    return SUBTESTS.find(function (sub) { return sub.id === id; }) || null;
  }

  function findCategory(catId) {
    for (var i = 0; i < SUBTESTS.length; i++) {
      var sub = SUBTESTS[i];
      for (var j = 0; j < (sub.categories || []).length; j++) {
        var cat = sub.categories[j];
        if (cat.id === catId) return { sub: sub, cat: cat };
      }
    }
    return null;
  }

  function countSeen(cat) {
    var cs = store.stats.byCat[cat.id];
    if (!cs || !cs.seen) return 0;
    return cat.questions.filter(function (q) { return !!cs.seen[q.id]; }).length;
  }

  function categoryStats(cat) {
    var cs = store.stats.byCat[cat.id] || {};
    return {
      seen: countSeen(cat),
      answered: cs.answered || 0,
      correct: cs.correct || 0,
      time: cs.time || 0,
      points: cs.points || 0,
      maxPoints: cs.maxPoints || 0
    };
  }

  function subStats(sub) {
    var acc = { total: 0, seen: 0, answered: 0, correct: 0, time: 0, points: 0, maxPoints: 0 };
    (sub.categories || []).forEach(function (cat) {
      var cs = categoryStats(cat);
      acc.total += cat.questions.length;
      acc.seen += cs.seen;
      acc.answered += cs.answered;
      acc.correct += cs.correct;
      acc.time += cs.time;
      acc.points += cs.points;
      acc.maxPoints += cs.maxPoints;
    });
    return acc;
  }

  function overview() {
    var acc = {
      total: 0, seen: 0, answered: 0, correct: 0, time: 0, points: 0, maxPoints: 0,
      nonTkpAnswered: 0, categories: 0, subtests: SUBTESTS.length
    };
    SUBTESTS.forEach(function (sub) {
      var t = subStats(sub);
      acc.total += t.total;
      acc.seen += t.seen;
      acc.answered += t.answered;
      acc.correct += t.correct;
      acc.time += t.time;
      acc.points += t.points;
      acc.maxPoints += t.maxPoints;
      acc.categories += (sub.categories || []).length;
      if (sub.id !== 'tkp') acc.nonTkpAnswered += t.answered;
    });
    return acc;
  }

  /* ============================== Routing ============================== */

  function parseHash() {
    var raw = (window.location.hash || '#/').replace(/^#\/?/, '');
    var parts;
    try {
      parts = raw.split('/').filter(Boolean).map(decodeURIComponent);
    } catch (e) {
      parts = raw.split('/').filter(Boolean);
    }
    if (!parts.length) return { view: 'dashboard' };
    if (parts[0] === 'latih' && parts[1]) return { view: 'practice', catId: parts[1] };
    if (parts[0] === 'trik') return { view: 'trik' };
    if (parts[0] === 'statistik') return { view: 'stats' };
    if (parts[0] === 'hots') return { view: 'hots' };
    if (parts.length === 1 && findSubtest(parts[0])) return { view: 'subject', subtestId: parts[0] };
    return { view: 'dashboard' };
  }

  function setActiveNav(route) {
    var active = '';
    if (route.view === 'dashboard') active = 'dashboard';
    else if (route.view === 'subject') active = route.subtestId;
    else if (route.view === 'practice') {
      var f = findCategory(route.catId);
      if (f) active = f.sub.id;
    } else if (route.view === 'trik') active = 'trik';
    else if (route.view === 'stats') active = 'statistik';
    else if (route.view === 'hots') active = 'hots';

    qsa('#nav a').forEach(function (a) {
      var on = a.getAttribute('data-nav') === active;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function decodeBase64Utf8(b64) {
    var bin = atob(b64);
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function renderHots() {
    document.body.classList.add('hots-mode');
    var app = document.getElementById('app');
    var html = '';
    try {
      html = decodeBase64Utf8(window.__CPNS_HOTS_B64__ || '');
    } catch (e) {
      app.innerHTML = '<div class="hots-fallback"><strong>HOTS Lab belum bisa dimuat.</strong><p>Data HOTS Lab tidak ditemukan di file ini.</p><a class="hots-back" href="#/">← Kembali ke Speed Lab</a></div>';
      return;
    }
    app.innerHTML = '<div class="hots-view">' +
      '<iframe class="hots-frame" title="CPNS HOTS Lab 2026" loading="eager"></iframe>' +
      '<a class="hots-back" href="#/"><span aria-hidden="true">←</span> Speed Lab</a>' +
    '</div>';
    var frame = app.querySelector('.hots-frame');
    frame.srcdoc = html;
  }

  function renderRoute() {
    document.body.classList.remove('hots-mode');
    var route = parseHash();
    setActiveNav(route);

    if (route.view === 'dashboard') {
      renderDashboard();
      document.title = 'CPNS Speed Lab — Latihan SKD + Trik Kilat';
    } else if (route.view === 'subject') {
      if (!renderSubject(route.subtestId)) {
        window.location.hash = '#/';
        return;
      }
    } else if (route.view === 'trik') {
      renderTrik();
      document.title = 'Trik Kilat · CPNS Speed Lab';
    } else if (route.view === 'stats') {
      renderStats();
      document.title = 'Statistik · CPNS Speed Lab';
    } else if (route.view === 'hots') {
      renderHots();
      document.title = 'HOTS Lab 2026 · CPNS Speed Lab';
    } else if (route.view === 'practice') {
      var found = findCategory(route.catId);
      if (!found) {
        window.location.hash = '#/';
        return;
      }
      if (!session || session.catId !== route.catId || session.finished) {
        startSession(route.catId, null, true);
      } else {
        if (!session.answers[session.index]) session.qStart = Date.now();
        renderPractice();
      }
    }
    window.scrollTo(0, 0);
  }

  /* ============================== Sesi latihan ============================== */

  function startSession(catId, list, fromRoute) {
    var found = findCategory(catId);
    if (!found) return;
    var questions = (list && list.length) ? list.slice() : found.cat.questions.slice();
    session = {
      catId: catId,
      sub: found.sub,
      cat: found.cat,
      questions: questions,
      index: 0,
      answers: [],
      finished: false,
      startedAt: Date.now(),
      qStart: Date.now(),
      retry: !!(list && list.length)
    };
    if (fromRoute) {
      renderPractice();
    } else {
      var target = '#/latih/' + catId;
      if (window.location.hash === target) renderPractice();
      else window.location.hash = target;
    }
  }

  function handleAnswer(index) {
    if (!session || session.finished) return;
    if (rest.overlay) return;
    if (session.answers[session.index]) return;
    var q = session.questions[session.index];
    if (!q.options[index]) return;

    var elapsed = Math.max(1, Math.round((Date.now() - session.qStart) / 1000));
    var rec;
    if (q.scores) {
      var maxScore = Math.max.apply(null, q.scores);
      var best = q.scores.indexOf(maxScore);
      var score = q.scores[index];
      rec = { chosen: index, elapsed: elapsed, score: score, best: best, correct: score === maxScore };
      recordAnswer(session.catId, q, rec.correct, elapsed, score);
    } else {
      rec = { chosen: index, elapsed: elapsed, correct: index === q.answer };
      recordAnswer(session.catId, q, rec.correct, elapsed);
    }
    session.answers[session.index] = rec;
    renderPractice();

    window.requestAnimationFrame(function () {
      var fb = document.getElementById('feedback');
      if (!fb) return;
      var rect = fb.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.75) {
        fb.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  function nextQuestion() {
    if (!session || session.finished) return;
    if (!session.answers[session.index]) return;
    if (session.index >= session.questions.length - 1) {
      session.finished = true;
      renderPractice();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    session.index += 1;
    session.qStart = Date.now();
    renderPractice();
    var top = document.getElementById('quizTop');
    if (top) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function retryWrong() {
    if (!session) return;
    var wrong = session.questions.filter(function (q, i) {
      var a = session.answers[i];
      return a && !a.correct;
    });
    if (!wrong.length) return;
    startSession(session.catId, wrong, true);
  }

  /* ============================== Komponen HTML ============================== */

  function statCardsHTML(ov) {
    var accuracy = ov.nonTkpAnswered ? Math.round((ov.correct / ov.nonTkpAnswered) * 100) : null;
    var tkpAvg = ov.maxPoints ? (ov.points / ov.maxPoints) * 5 : null;
    var avgTime = ov.answered ? ov.time / ov.answered : null;
    return '' +
      '<section class="stat-grid" aria-label="Ringkasan progres">' +
        '<div class="stat-card"><span class="stat-label">Soal dikerjakan</span><strong class="stat-value">' + ov.seen + '<small>/' + ov.total + '</small></strong><span class="stat-sub">soal unik</span></div>' +
        '<div class="stat-card"><span class="stat-label">Akurasi TWK + TIU</span><strong class="stat-value">' + (accuracy === null ? '—' : accuracy + '%') + '</strong><span class="stat-sub">' + (ov.nonTkpAnswered ? ov.nonTkpAnswered + ' jawaban' : 'belum ada jawaban') + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">Rata-rata skor TKP</span><strong class="stat-value">' + (tkpAvg === null ? '—' : fmt1(tkpAvg) + '<small>/5</small>') + '</strong><span class="stat-sub">' + (ov.maxPoints ? (ov.maxPoints / 5) + ' soal TKP' : 'belum ada jawaban') + '</span></div>' +
        '<div class="stat-card"><span class="stat-label">Rata-rata waktu</span><strong class="stat-value">' + (avgTime === null ? '—' : fmtAvgTime(avgTime)) + '</strong><span class="stat-sub">per soal</span></div>' +
      '</section>';
  }

  function renderDashboard() {
    var ov = overview();

    var subjectsHTML = SUBTESTS.map(function (sub) {
      var t = subStats(sub);
      var pct = t.total ? Math.round((t.seen / t.total) * 100) : 0;
      return '' +
        '<a class="subject-card" href="#/' + sub.id + '" style="--accent:' + sub.color + ';--soft:' + sub.soft + '">' +
          '<div class="subject-top"><span class="subject-emoji" aria-hidden="true">' + sub.emoji + '</span><span class="subject-code">' + esc(sub.code) + '</span></div>' +
          '<h3>' + esc(sub.name) + '</h3>' +
          '<p>' + esc(sub.blurb) + '</p>' +
          '<div class="bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
          '<div class="subject-foot"><span>' + sub.categories.length + ' kategori · ' + t.total + ' soal</span><span>' + t.seen + '/' + t.total + ' selesai</span></div>' +
        '</a>';
    }).join('');

    var previewDefs = [
      { catId: 'tiu-deret-angka', label: 'Deret angka' },
      { catId: 'tiu-hitung-cepat', label: 'Hitungan cepat' },
      { catId: 'tkp-pelayanan', label: 'TKP pelayanan publik' }
    ];
    var previewsHTML = previewDefs.map(function (p) {
      var f = findCategory(p.catId);
      if (!f) return '';
      var tip = (f.cat.tips && f.cat.tips[0]) || '';
      return '<a class="preview-card" href="#/trik" style="--accent:' + f.sub.color + ';--soft:' + f.sub.soft + '"><span class="pill pill-accent">' + esc(p.label) + '</span><p>' + esc(tip) + '</p><span class="preview-link">Buka trik lengkap →</span></a>';
    }).join('');

    app.innerHTML = '' +
      '<section class="hero">' +
        '<div class="hero-content">' +
          '<span class="eyebrow">SKD CPNS · Latihan + Trik Kilat</span>' +
          '<h1>Latihan SKD CPNS dengan <em>trik</em> yang beneran kepakai di ujian.</h1>' +
          '<p>Kerjakan soal per kategori, langsung lihat cara cepat dan pembahasannya. Lengkap untuk TWK, TIU, dan TKP.</p>' +
          '<div class="hero-cta">' +
            '<button type="button" class="btn btn-light" data-action="start" data-cat="tiu-deret-angka">Mulai dari Deret Angka</button>' +
            '<a class="btn btn-hero-ghost" href="#/trik">Lihat Trik Kilat</a>' +
          '</div>' +
          '<div class="hero-facts"><span>📚 ' + ov.total + ' soal</span><span>🧩 ' + ov.categories + ' kategori</span><span>📶 Jalan tanpa internet</span></div>' +
        '</div>' +
      '</section>' +
      statCardsHTML(ov) +
      '<div class="section-head"><h2>Materi latihan</h2><span class="muted">Pilih subtes, lalu pilih kategori</span></div>' +
      '<div class="subject-grid">' + subjectsHTML + '</div>' +
      '<section class="card howto">' +
        '<div class="howto-head"><h2>Cara pakai biar cepat berkembang</h2><span class="pill">Rutin 20–30 menit lebih baik daripada semalam</span></div>' +
        '<ol class="howto-list">' +
          '<li><strong>Baca triknya dulu</strong>Buka catatan trik di tiap kategori sebelum mulai menjawab.</li>' +
          '<li><strong>Kerjakan tanpa kalkulator</strong>Target awal: tepat. Kecepatan akan menyusul setelah polanya hafal.</li>' +
          '<li><strong>Ulangi yang belum tepat</strong>Setelah selesai, baca pembahasan lalu tekan "Ulangi yang belum tepat".</li>' +
        '</ol>' +
      '</section>' +
      '<div class="section-head"><h2>Trik yang paling sering kepakai</h2><a class="text-link" href="#/trik">Semua trik →</a></div>' +
      '<div class="preview-grid">' + previewsHTML + '</div>';
  }

  function renderSubject(subtestId) {
    var sub = findSubtest(subtestId);
    if (!sub) return false;

    var t = subStats(sub);
    var pct = t.total ? Math.round((t.seen / t.total) * 100) : 0;
    var headlineStat;
    if (sub.id === 'tkp') {
      headlineStat = t.maxPoints
        ? 'Rata-rata skor TKP: <strong>' + fmt1((t.points / t.maxPoints) * 5) + '/5</strong>'
        : 'Latihan TKP menilai pilihanmu dengan skor 1–5. Cari respons yang paling profesional.';
    } else {
      headlineStat = t.answered
        ? 'Akurasi: <strong>' + fmtPct(t.correct, t.answered) + '</strong> dari ' + t.answered + ' jawaban'
        : 'Belum ada jawaban. Mulai dari kategori pertama; tidak harus urut.';
    }

    var cards = sub.categories.map(function (cat, i) {
      var cs = categoryStats(cat);
      var p = cat.questions.length ? Math.round((cs.seen / cat.questions.length) * 100) : 0;
      var catStat = 'Belum dikerjakan';
      if (cs.answered) {
        catStat = sub.id === 'tkp'
          ? 'Rata-rata ' + fmt1((cs.points / Math.max(1, cs.maxPoints)) * 5) + '/5 · ' + fmtAvgTime(cs.time / cs.answered)
          : fmtPct(cs.correct, cs.answered) + ' benar · ' + fmtAvgTime(cs.time / cs.answered);
      }
      return '' +
        '<article class="cat-card">' +
          '<div class="cat-top"><span class="cat-index">' + pad2(i + 1) + '</span><span class="cat-count">' + cat.questions.length + ' soal</span></div>' +
          '<h3>' + esc(cat.name) + '</h3>' +
          '<p class="cat-desc">' + esc(cat.desc) + '</p>' +
          '<div class="cat-progress"><div class="bar" aria-hidden="true"><span style="width:' + p + '%"></span></div><span class="cat-seen">' + cs.seen + '/' + cat.questions.length + '</span></div>' +
          '<div class="cat-foot"><span class="cat-stat">' + esc(catStat) + '</span><button type="button" class="btn btn-primary btn-sm" data-action="start" data-cat="' + cat.id + '">' + (cs.seen ? 'Latihan lagi' : 'Mulai') + '</button></div>' +
        '</article>';
    }).join('');

    app.innerHTML = '' +
      '<div class="subject-page" style="--accent:' + sub.color + ';--soft:' + sub.soft + '">' +
        '<a class="back-link" href="#/">← Dashboard</a>' +
        '<header class="page-head">' +
          '<span class="pill pill-accent">' + esc(sub.code) + ' · ' + sub.categories.length + ' kategori · ' + t.total + ' soal</span>' +
          '<h1>' + esc(sub.name) + '</h1>' +
          '<p>' + esc(sub.blurb) + '</p>' +
        '</header>' +
        '<section class="card summary-card">' +
          '<div class="summary-info"><span class="stat-label">Progres materi</span><strong>' + t.seen + '<small>/' + t.total + ' soal</small></strong></div>' +
          '<div class="summary-mid"><div class="bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div><p>' + headlineStat + '</p></div>' +
        '</section>' +
        '<div class="section-head"><h2>Pilih kategori</h2><span class="muted">Tiap kategori punya catatan trik + pembahasan</span></div>' +
        '<div class="cat-grid">' + cards + '</div>' +
      '</div>';
    document.title = sub.code + ' · CPNS Speed Lab';
    return true;
  }

  function optionHTML(q, i, opt, rec) {
    var classes = ['option'];
    var tail = '';
    var aria = '';
    var body;

    if (q.figural) {
      classes.push('option-fig');
      body = '<span class="opt-body">' + opt + '</span>';
      aria = ' aria-label="Pilihan ' + LETTERS[i] + '"';
    } else {
      body = '<span class="opt-text">' + esc(opt) + '</span>';
    }

    if (rec) {
      var isChosen = i === rec.chosen;
      if (q.scores) {
        var isBest = i === rec.best;
        if (isBest) classes.push('is-correct');
        if (isChosen) classes.push('is-chosen');
        if (isChosen && !isBest) classes.push('is-wrong');
        if (!q.figural) {
          tail += '<span class="score-tag' + (isBest ? ' is-best' : '') + '">' + q.scores[i] + ' poin' + (isBest ? ' · terbaik' : '') + '</span>';
        }
      } else {
        var isCorrect = i === q.answer;
        if (isCorrect) classes.push('is-correct');
        if (isChosen) classes.push('is-chosen');
        if (isChosen && !isCorrect) classes.push('is-wrong');
        if (!q.figural) {
          if (isCorrect) tail += '<span class="opt-mark good" aria-hidden="true">✓</span>';
          else if (isChosen) tail += '<span class="opt-mark bad" aria-hidden="true">✕</span>';
        }
      }
    }

    return '<button type="button" class="' + classes.join(' ') + '" data-action="answer" data-index="' + i + '"' + aria + (rec ? ' disabled' : '') + '>' +
      '<span class="opt-letter">' + LETTERS[i] + '</span>' + body + tail +
    '</button>';
  }

  /* Teks opsi (di-escape) atau gambar SVG (dirender apa adanya) untuk ditampilkan di pembahasan. */
  function optionDisplay(q, index) {
    var opt = q.options[index];
    if (q.figural) return '<span class="inline-fig">' + opt + '</span>';
    return esc(opt);
  }

  function feedbackHTML(q, rec) {
    var next = session.index >= session.questions.length - 1;

    if (q.scores) {
      var maxScore = Math.max.apply(null, q.scores);
      var isBest = rec.score === maxScore;
      var cls = isBest ? 'good' : (rec.score >= 3 ? 'okay' : 'bad');
      var title = isBest ? 'Skor maksimal! 🎉' : 'Skor jawabanmu ' + rec.score + ' dari 5';
      var bestChip = isBest ? '' : '<span class="feedback-best">Terbaik: ' + optionDisplay(q, rec.best) + '</span>';
      return '' +
        '<div class="feedback ' + cls + '" id="feedback" aria-live="polite">' +
          '<div class="feedback-head"><strong>' + title + '</strong>' + bestChip + '</div>' +
          '<p class="feedback-explain">' + esc(q.explain) + '</p>' +
          '<div class="trick-box"><span class="trick-label">⚡ Trik kilat</span><p>' + esc(q.trick) + '</p></div>' +
          '<div class="feedback-actions"><button type="button" class="btn btn-primary" data-action="next">' + (next ? 'Lihat hasil' : 'Soal berikutnya') + ' →</button></div>' +
        '</div>';
    }

    var title2 = rec.correct ? 'Benar! 🎉' : 'Belum tepat';
    return '' +
      '<div class="feedback ' + (rec.correct ? 'good' : 'bad') + '" id="feedback" aria-live="polite">' +
        '<div class="feedback-head"><strong>' + title2 + '</strong><span class="feedback-best">Jawaban benar: ' + optionDisplay(q, q.answer) + '</span></div>' +
        '<p class="feedback-explain">' + esc(q.explain) + '</p>' +
        '<div class="trick-box"><span class="trick-label">⚡ Trik kilat</span><p>' + esc(q.trick) + '</p></div>' +
        '<div class="feedback-actions"><button type="button" class="btn btn-primary" data-action="next">' + (next ? 'Lihat hasil' : 'Soal berikutnya') + ' →</button></div>' +
      '</div>';
  }

  function renderPractice() {
    if (!session) return;
    if (session.finished) {
      renderResult();
      return;
    }

    var sub = session.sub;
    var cat = session.cat;
    var q = session.questions[session.index];
    var rec = session.answers[session.index];
    var total = session.questions.length;
    var doneCount = session.index + (rec ? 1 : 0);
    var pct = total ? Math.round((doneCount / total) * 100) : 0;
    var initialSec = rec ? rec.elapsed : (Date.now() - session.qStart) / 1000;
    var isTkp = !!q.scores;

    var hint = isTkp
      ? 'Pilih respons yang menurutmu paling tepat. Setelah dijawab, kamu akan melihat skor tiap opsi (1–5).'
      : 'Pilih satu jawaban. Timer berjalan sejak soal muncul. Tekan tombol 1–5 di keyboard untuk menjawab lebih cepat.';

    app.innerHTML = '' +
      '<div class="practice-page" style="--accent:' + sub.color + ';--soft:' + sub.soft + '">' +
        '<a class="back-link" href="#/' + sub.id + '">← ' + esc(sub.code) + ' · ' + esc(cat.name) + '</a>' +
        '<div class="quiz-top" id="quizTop">' +
          '<div class="quiz-title"><span class="pill pill-accent">' + esc(sub.code) + '</span><h1>' + esc(cat.name) + '</h1></div>' +
          '<div class="quiz-progress">' +
            '<div class="quiz-progress-row"><span>Soal <strong>' + (session.index + 1) + '</strong> dari ' + total + '</span><span class="timer-wrap" title="Waktu mengerjakan soal ini">⏱ <span id="qTimer">' + fmtClock(initialSec) + '</span></span></div>' +
            '<div class="bar" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
          '</div>' +
        '</div>' +
        '<details class="tips-details">' +
          '<summary><span>📌 Trik kategori ini</span><span class="summary-hint">buka sebelum menjawab</span></summary>' +
          '<ul>' + (cat.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '</details>' +
        '<section class="card quiz-card">' +
          '<p class="q-label">Soal ' + (session.index + 1) + (isTkp ? ' · TKP (skor 1–5)' : '') + '</p>' +
          '<h2 class="q-text">' + esc(q.q) + '</h2>' +
          (q.figure ? '<div class="q-figure">' + q.figure + '</div>' : '') +
          '<div class="options' + (q.figural ? ' options-fig' : '') + '">' +
            q.options.map(function (opt, i) { return optionHTML(q, i, opt, rec); }).join('') +
          '</div>' +
          (rec ? feedbackHTML(q, rec) : '<p class="hint">' + esc(hint) + '</p>') +
        '</section>' +
      '</div>';
    document.title = cat.name + ' · Latihan · CPNS Speed Lab';
  }

  function renderResult() {
    var sub = session.sub;
    var cat = session.cat;
    var total = session.questions.length;
    var isTkp = !!session.questions[0].scores;
    var answered = session.answers.filter(Boolean);
    var ideal = answered.filter(function (a) { return a.correct; }).length;
    var totalTime = session.answers.reduce(function (sum, a) { return sum + (a ? a.elapsed : 0); }, 0);
    var avgTime = total ? totalTime / total : 0;

    var scoreBlock, message, gridCells;
    if (isTkp) {
      var sum = answered.reduce(function (s, a) { return s + (a.score || 0); }, 0);
      var avg = total ? sum / total : 0;
      scoreBlock = '<div class="result-score"><strong>' + fmt1(avg) + '</strong><span>/ 5</span></div>';
      message = avg >= 4.5
        ? 'Insting TKP-mu sudah tajam. Pertahankan!'
        : (avg >= 3.5 ? 'Sudah di jalur yang benar. Perhatikan opsi yang belum mendapat skor 5.' : 'Belum apa-apa. Baca ulang alasan opsi terbaik, lalu ulangi yang belum tepat.');
      gridCells = '' +
        '<div class="result-cell"><span>Skor maksimal</span><strong>' + ideal + '/' + total + ' soal</strong></div>' +
        '<div class="result-cell"><span>Rata-rata waktu</span><strong>' + fmtAvgTime(avgTime) + '</strong></div>' +
        '<div class="result-cell"><span>Total waktu</span><strong>' + fmtAvgTime(totalTime) + '</strong></div>';
    } else {
      var pct = total ? Math.round((ideal / total) * 100) : 0;
      scoreBlock = '<div class="result-score"><strong>' + ideal + '</strong><span>/ ' + total + '</span></div>';
      message = pct >= 80
        ? 'Mantap! Polanya sudah mulai kelihatan. Sekarang latih kecepatan.'
        : (pct >= 60 ? 'Bagus, tinggal dirapikan. Baca pembahasan soal yang salah lalu ulangi.' : 'Belum apa-apa—ini titik awal. Fokus ke triknya dulu, lalu ulangi yang belum tepat.');
      gridCells = '' +
        '<div class="result-cell"><span>Akurasi</span><strong>' + pct + '%</strong></div>' +
        '<div class="result-cell"><span>Rata-rata waktu</span><strong>' + fmtAvgTime(avgTime) + '</strong></div>' +
        '<div class="result-cell"><span>Total waktu</span><strong>' + fmtAvgTime(totalTime) + '</strong></div>';
    }

    var wrongItems = session.questions.map(function (q, i) {
      return { q: q, a: session.answers[i], no: i + 1 };
    }).filter(function (x) { return x.a && !x.a.correct; });

    var reviewHTML;
    if (wrongItems.length) {
      reviewHTML = '<div class="review"><h3>Yang perlu diulang (' + wrongItems.length + ')</h3>' +
        wrongItems.map(function (x) {
          var answerLine;
          var bestIdx = x.q.scores ? x.a.best : x.q.answer;
          var thumb = x.q.figural
            ? '<span class="review-thumb" aria-hidden="true">' + x.q.options[bestIdx] + '</span>'
            : '';
          var reviewFigure = (x.q.figural && x.q.figure)
            ? '<div class="review-figure">' + x.q.figure + '</div>'
            : '';
          if (x.q.scores) {
            answerLine = '<p><strong>Skormu:</strong> ' + x.a.score + '/5 · <strong>Terbaik:</strong> ' + esc(x.q.options[x.a.best]) + ' (5 poin)</p>';
          } else {
            answerLine = '<p><strong>Jawabanmu:</strong> ' + optionDisplay(x.q, x.a.chosen) + ' · <strong>Benar:</strong> ' + optionDisplay(x.q, x.q.answer) + '</p>';
          }
          return '' +
            '<details class="review-item">' +
              '<summary>' + thumb + '<span class="review-summary-text">Soal ' + x.no + ' · ' + esc(shorten(x.q.q, 92)) + '</span></summary>' +
              '<div class="review-body">' + reviewFigure + answerLine + '<p>' + esc(x.q.explain) + '</p><p class="trick-line">⚡ ' + esc(x.q.trick) + '</p></div>' +
            '</details>';
        }).join('') + '</div>';
    } else {
      reviewHTML = '<p class="perfection">Semua jawaban tepat. Coba naikkan level: kejar waktu lebih cepat di sesi berikutnya.</p>';
    }

    var retryLabel = isTkp ? 'Ulangi yang belum skor 5' : 'Ulangi yang belum tepat';

    app.innerHTML = '' +
      '<div class="practice-page" style="--accent:' + sub.color + ';--soft:' + sub.soft + '">' +
        '<a class="back-link" href="#/' + sub.id + '">← ' + esc(sub.code) + ' · ' + esc(cat.name) + '</a>' +
        '<section class="card result-card">' +
          '<div class="result-emoji" aria-hidden="true">🎯</div>' +
          '<h2>Latihan selesai!</h2>' +
          '<p class="result-sub">' + esc(sub.code) + ' · ' + esc(cat.name) + (session.retry ? ' · sesi ulang' : '') + '</p>' +
          scoreBlock +
          '<p class="result-msg">' + message + '</p>' +
          '<div class="result-grid">' + gridCells + '</div>' +
          '<div class="result-actions">' +
            (wrongItems.length ? '<button type="button" class="btn btn-primary" data-action="retry-wrong">' + retryLabel + ' (' + wrongItems.length + ')</button>' : '') +
            '<button type="button" class="btn btn-ghost" data-action="restart">Ulangi semua (' + total + ' soal)</button>' +
            '<a class="btn btn-quiet" href="#/' + sub.id + '">Kembali ke ' + esc(sub.code) + '</a>' +
          '</div>' +
          reviewHTML +
        '</section>' +
      '</div>';
    document.title = 'Hasil latihan · ' + cat.name;
  }

  function renderTrik() {
    var strategyHTML = STRATEGY.length
      ? '<section class="card strategy-card"><div class="section-head section-head-tight"><h2>Strategi umum saat ujian</h2></div><div class="strategy-grid">' +
          STRATEGY.map(function (s, i) {
            return '<div class="strategy-item"><span class="num">' + (i + 1) + '</span><div><strong>' + esc(s.title) + '</strong><p>' + esc(s.text) + '</p></div></div>';
          }).join('') +
        '</div></section>'
      : '';

    var sections = SUBTESTS.map(function (sub) {
      return '' +
        '<section class="trik-sub" style="--accent:' + sub.color + ';--soft:' + sub.soft + '">' +
          '<div class="section-head"><div class="trik-title"><span class="pill pill-accent">' + esc(sub.code) + '</span><h2>' + esc(sub.name) + '</h2></div><span class="muted">' + sub.categories.length + ' kategori</span></div>' +
          '<div class="trik-grid">' +
            sub.categories.map(function (cat) {
              return '<article class="trik-card" id="trik-' + cat.id + '"><h3>' + esc(cat.name) + '</h3><ul>' +
                (cat.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
                '</ul></article>';
            }).join('') +
          '</div>' +
        '</section>';
    }).join('');

    app.innerHTML = '' +
      '<header class="page-head">' +
        '<span class="pill">Trik Kilat</span>' +
        '<h1>Jalan pintas yang menekan waktu, bukan menggantikan pemahaman.</h1>' +
        '<p>Semua trik di bawah ini bisa dipakai di soal yang belum pernah kamu lihat. Baca triknya, kerjakan soalnya, lalu bandingkan saat membaca pembahasan.</p>' +
      '</header>' +
      strategyHTML +
      sections;
  }

  function renderStats() {
    var ov = overview();
    var rows = '';

    SUBTESTS.forEach(function (sub) {
      rows += '<tr class="sub-group" style="--accent:' + sub.color + ';--soft:' + sub.soft + '"><td colspan="4"><span class="pill pill-accent">' + esc(sub.code) + '</span> ' + esc(sub.name) + '</td></tr>';
      sub.categories.forEach(function (cat) {
        var cs = categoryStats(cat);
        var detail = cs.answered
          ? (sub.id === 'tkp' ? fmt1((cs.points / Math.max(1, cs.maxPoints)) * 5) + '/5 rata-rata' : cs.correct + '/' + cs.answered + ' benar')
          : '—';
        var time = cs.answered ? fmtAvgTime(cs.time / cs.answered) : '—';
        var pctSeen = cat.questions.length ? Math.round((cs.seen / cat.questions.length) * 100) : 0;
        rows += '' +
          '<tr>' +
            '<td><strong>' + esc(cat.name) + '</strong><span class="table-sub">' + cs.seen + '/' + cat.questions.length + ' soal dikerjakan</span></td>' +
            '<td>' + detail + '</td>' +
            '<td>' + time + '</td>' +
            '<td><div class="table-bar"><div class="bar" aria-hidden="true"><span style="width:' + pctSeen + '%"></span></div><span>' + fmtPct(cs.seen, cat.questions.length) + '</span></div></td>' +
          '</tr>';
      });
    });

    app.innerHTML = '' +
      '<header class="page-head">' +
        '<span class="pill">Statistik</span>' +
        '<h1>Lihat pola kelemahanmu.</h1>' +
        '<p>Data ini tersimpan hanya di browser yang kamu pakai. Kategori dengan akurasi rendah atau waktu lama adalah prioritas latihan berikutnya.</p>' +
      '</header>' +
      statCardsHTML(ov) +
      '<section class="card stats-card">' +
        '<div class="section-head section-head-tight"><h2>Rincian per kategori</h2><button type="button" class="btn btn-ghost btn-sm" data-action="reset-stats">Reset progres</button></div>' +
        '<div class="table-wrap">' +
          '<table class="stats-table">' +
            '<thead><tr><th>Kategori</th><th>Benar / skor</th><th>Waktu</th><th>Progres</th></tr></thead>' +
            '<tbody>' + rows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>';
  }

  /* ============================== Event ============================== */

  function onClick(event) {
    var target = event.target && event.target.closest ? event.target.closest('[data-action]') : null;

    var panel = document.getElementById('comfortPanel');
    if (panel && panel.classList.contains('open') && event.target && event.target.closest &&
        !event.target.closest('#comfortPanel') && !event.target.closest('#comfortBtn')) {
      closeComfortPanel();
    }

    if (!target) return;
    var action = target.getAttribute('data-action');

    if (action === 'start') {
      startSession(target.getAttribute('data-cat'));
    } else if (action === 'answer') {
      handleAnswer(Number(target.getAttribute('data-index')));
    } else if (action === 'next') {
      nextQuestion();
    } else if (action === 'retry-wrong') {
      retryWrong();
    } else if (action === 'restart') {
      if (session) startSession(session.catId);
    } else if (action === 'reset-stats') {
      if (window.confirm('Reset semua progres latihan? Tindakan ini tidak bisa dibatalkan.')) {
        store = defaultStore();
        saveStore();
        renderRoute();
        showToast('Progres latihan sudah direset.');
      }
    } else if (action === 'toggle-comfort') {
      toggleComfortPanel();
    } else if (action === 'close-comfort') {
      closeComfortPanel();
    } else if (action === 'set-theme') {
      var nextTheme = target.getAttribute('data-theme-option');
      if (nextTheme === 'light' || nextTheme === 'warm' || nextTheme === 'dark') {
        comfort.theme = nextTheme;
        saveComfort();
        applyComfort();
      }
    } else if (action === 'reset-comfort') {
      comfort = defaultComfort();
      saveComfort();
      applyComfort();
      syncBreakClock();
      closeComfortPanel();
      showToast('Pengaturan nyaman mata dikembalikan ke default.');
    } else if (action === 'exit-focus') {
      comfort.focusMode = false;
      saveComfort();
      applyComfort();
      var comfortBtn = document.getElementById('comfortBtn');
      if (comfortBtn) comfortBtn.focus();
    } else if (action === 'break-skip') {
      closeBreakOverlay();
    }
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      var panel = document.getElementById('comfortPanel');
      if (panel && panel.classList.contains('open')) {
        closeComfortPanel();
        return;
      }
    }
    if (rest.overlay) return;
    if (!session || session.finished) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    var rec = session.answers[session.index];
    if (!rec && /^[1-5]$/.test(event.key)) {
      var idx = Number(event.key) - 1;
      if (session.questions[session.index].options[idx] !== undefined) {
        event.preventDefault();
        handleAnswer(idx);
      }
    } else if (rec && event.key === 'Enter') {
      var tag = document.activeElement ? document.activeElement.tagName : '';
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      nextQuestion();
    }
  }

  function tickTimer() {
    var timerEl = document.getElementById('qTimer');
    if (!timerEl || !session || session.finished) return;
    if (rest.overlay) return;
    var rec = session.answers[session.index];
    if (rec) {
      timerEl.textContent = fmtClock(rec.elapsed);
      return;
    }
    timerEl.textContent = fmtClock((Date.now() - session.qStart) / 1000);
  }

  function init() {
    prepareData();
    initComfortControls();
    applyComfort();
    syncBreakClock();
    window.addEventListener('hashchange', renderRoute);
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') tickComfort();
    });
    window.setInterval(tickTimer, 500);
    window.setInterval(tickComfort, 500);
    renderRoute();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

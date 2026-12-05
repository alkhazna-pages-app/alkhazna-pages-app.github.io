/* لساني — محرّك التطبيق (مشترك بين تطبيقات اللغات) */
(function () {
  "use strict";

  var APP = window.APP || {};
  var LANG = window.LUGHA_DATA[APP.dataKey];
  var STORE = "lsani-" + APP.id + "-v1";

  /* ---------- state ---------- */
  var state = load();

  function load() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(STORE) || "null"); } catch (e) { s = null; }
    if (!s || typeof s !== "object") s = {};
    s.words = s.words || {};
    s.units = s.units || {};
    s.quizzes = s.quizzes || {};
    s.streak = s.streak || { last: "", count: 0 };
    s.settings = s.settings || { rate: 1 };
    s.placement = s.placement || null;
    s.last = s.last || null;
    return s;
  }
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function touchStreak() {
    var t = today();
    if (state.streak.last === t) return;
    var y = new Date(Date.now() - 86400000);
    var ys = y.getFullYear() + "-" + ("0" + (y.getMonth() + 1)).slice(-2) + "-" + ("0" + y.getDate()).slice(-2);
    state.streak.count = state.streak.last === ys ? (state.streak.count || 0) + 1 : 1;
    state.streak.last = t;
    save();
  }

  /* ---------- audio ---------- */
  var voices = [];
  function refreshVoices() {
    try { voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : []; } catch (e) { voices = []; }
  }
  if (window.speechSynthesis) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }
  var audioToastShown = false;
  function pickVoice() {
    if (!voices.length) refreshVoices();
    var want = (LANG.voice || "en-US").toLowerCase();
    var base = want.split("-")[0];
    var best = null;
    for (var i = 0; i < voices.length; i++) {
      var v = voices[i];
      var vl = (v.lang || "").toLowerCase().replace("_", "-");
      if (vl === want) return v;
      if (!best && vl.indexOf(base) === 0) best = v;
    }
    return best;
  }
  var AUDIO_BASE = "audio/";
  var currentAudio = null;
  function playAudio(id, slow, fallbackText, onend) {
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
    if (!id) { ttsSpeak(fallbackText, slow, onend); return; }
    var a = new Audio(AUDIO_BASE + id + (slow ? "-slow" : "") + ".mp3");
    a.preservesPitch = true;
    a.mozPreservesPitch = true;
    a.webkitPreservesPitch = true;
    var done = false;
    function fallback() {
      if (done) return; done = true;
      ttsSpeak(fallbackText || "", slow, onend);
    }
    a.onerror = fallback;
    a.onended = function () { done = true; if (onend) onend(); };
    currentAudio = a;
    var pr = a.play();
    if (pr && pr.catch) pr.catch(fallback);
  }
  function stopAudio() {
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) {}
  }
  function ttsSpeak(text, slow, onend) {
    if (!window.speechSynthesis) { toast("الموبايل ده مش بيدعم النطق."); return; }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var u = new SpeechSynthesisUtterance(text);
    var v = pickVoice();
    if (v) u.voice = v;
    u.lang = LANG.voice;
    u.rate = slow ? 0.62 : 0.95;
    u.pitch = 1;
    if (onend) { u.onend = onend; u.onerror = onend; }
    window.speechSynthesis.speak(u);
    if (!v && !audioToastShown) {
      audioToastShown = true;
      toast("مفيش صوت " + LANG.title + " متسطّب على الموبايل. من الإعدادات: اللغة والإدخال ← إخراج النص لكلام ← نزّل صوت اللغة.");
    }
  }
  var seqTimer = null;
  function speakSeq(list, idx) {
    idx = idx || 0;
    if (idx >= list.length) { highlightLine(-1); return; }
    highlightLine(idx);
    playAudio(list[idx].a, false, list[idx].w, function () {
      seqTimer = setTimeout(function () { speakSeq(list, idx + 1); }, 420);
    });
  }
  var hlTimer = null;
  function highlightLine(i) {
    var nodes = document.querySelectorAll("[data-line]");
    for (var k = 0; k < nodes.length; k++) nodes[k].classList.remove("playing");
    if (i >= 0 && nodes[i]) {
      nodes[i].classList.add("playing");
      if (nodes[i].scrollIntoView) nodes[i].scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }

  /* ---------- icons ---------- */
  var ICONS = {
    book: '<path d="M12 6.6C10.4 5 7.8 4.4 4.6 4.4v13.2c3.2 0 5.8.6 7.4 2.2 1.6-1.6 4.2-2.2 7.4-2.2V4.4c-3.2 0-5.8.6-7.4 2.2z"/><path d="M12 6.6v13.2"/>',
    review: '<path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1"/><path d="M20.5 4.5V9H16"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20.5 20.5-4.6-4.6"/>',
    grammar: '<path d="M3 15.5 15.5 3l5.5 5.5L8.5 21z"/><path d="M7.5 11l2 2M10.5 8l2 2M13.5 5l2 2"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    download: '<path d="M12 4v10"/><path d="m8 11 4 4 4-4"/><path d="M5 19h14"/>',
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    speaker: '<path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.8a4.5 4.5 0 0 1 0 6.4"/>',
    flame: '<path d="M12 3c3.2 4 6 5.6 6 9.2A6 6 0 0 1 6 12.2C6 10 7 8.4 8.6 6.8"/><path d="M12 20a2.6 2.6 0 0 0 2.6-2.6c0-1.6-1.3-2.4-2.6-4.4-1.3 2-2.6 2.8-2.6 4.4A2.6 2.6 0 0 0 12 20z"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || "") + "</svg>";
  }

  /* ---------- helpers ---------- */
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 4200);
  }
  function allUnits() {
    var out = [];
    LANG.levels.forEach(function (lv) {
      lv.units.forEach(function (u) { out.push({ level: lv, unit: u }); });
    });
    return out;
  }
  function wordKey(unitId, w) { return unitId + "|" + w; }
  function wordState(unitId, w) {
    var k = wordKey(unitId, w);
    if (!state.words[k]) state.words[k] = { box: 0, due: 0, seen: 0, right: 0, wrong: 0 };
    return state.words[k];
  }
  var BOX_DAYS = [0, 1, 2, 4, 8, 16];
  function gradeKey(key, ok) {
    var ws = state.words[key] || (state.words[key] = { box: 0, due: 0, seen: 0, right: 0, wrong: 0 });
    ws.seen = (ws.seen || 0) + 1;
    if (ok) {
      ws.right = (ws.right || 0) + 1;
      ws.box = Math.min(5, (ws.box || 0) + 1);
    } else {
      ws.wrong = (ws.wrong || 0) + 1;
      ws.box = 1;
    }
    var days = BOX_DAYS[ws.box] || 1;
    ws.due = Date.now() + (ws.box <= 1 ? 10 * 60 * 1000 : days * 86400000);
    save();
  }
  function gradeWord(unitId, w, ok) { gradeKey(wordKey(unitId, w), ok); }
  function unitProgress(u) {
    var total = u.vocab.length, seen = 0, known = 0;
    u.vocab.forEach(function (v) {
      var k = wordKey(u.id, v.w);
      var ws = state.words[k];
      if (ws && ws.seen) { seen++; if (ws.box >= 3) known++; }
    });
    return { total: total, seen: seen, known: known, pct: total ? Math.round((known / total) * 100) : 0 };
  }
  function unitDone(u) {
    var st = state.units[u.id];
    return !!(st && st.done);
  }
  function langPct() {
    var all = allUnits(), sum = 0;
    all.forEach(function (x) { sum += unitProgress(x.unit).pct; });
    return all.length ? Math.round(sum / all.length) : 0;
  }
  function totalWords() {
    var n = 0; allUnits().forEach(function (x) { n += x.unit.vocab.length; }); return n;
  }
  function knownWords() {
    var n = 0;
    allUnits().forEach(function (x) {
      x.unit.vocab.forEach(function (v) {
        var ws = state.words[wordKey(x.unit.id, v.w)];
        if (ws && ws.box >= 3) n++;
      });
    });
    return n;
  }
  function dueWords() {
    var out = [];
    allUnits().forEach(function (x) {
      x.unit.vocab.forEach(function (v) {
        var ws = state.words[wordKey(x.unit.id, v.w)];
        if (!ws || !ws.seen) return;
        if (ws.due <= Date.now()) out.push({ kind: "w", key: wordKey(x.unit.id, v.w), unit: x.unit, level: x.level, v: v, ws: ws });
        if (v.ae && ws.box >= 1) {
          var ss = state.words["s:" + v.ae];
          if (ss && ss.due <= Date.now()) out.push({ kind: "s", key: "s:" + v.ae, unit: x.unit, level: x.level, v: v, ws: ss });
        }
      });
    });
    out.sort(function (a, b) { return a.ws.due - b.ws.due; });
    return out;
  }
  function resumeTarget() {
    if (state.last) {
      var t = allUnits().filter(function (x) { return x.unit.id === state.last; })[0];
      if (t) return t;
    }
    var all = allUnits();
    for (var i = 0; i < all.length; i++) if (!unitDone(all[i].unit)) return all[i];
    return all[0];
  }
  function prefetchAudio(btn, label) {
    var ids = [];
    allUnits().forEach(function (x) {
      x.unit.vocab.forEach(function (v) { if (v.a) ids.push(v.a); if (v.ae) ids.push(v.ae); });
      x.unit.dialogue.lines.forEach(function (d) { if (d.a) ids.push(d.a); });
    });
    var files = [];
    ids.forEach(function (i) { files.push("audio/" + i + ".mp3"); files.push("audio/" + i + "-slow.mp3"); });
    var done = 0, failed = 0, i = 0;
    btn.disabled = true;
    function step() {
      if (i >= files.length) {
        btn.disabled = false;
        state.audioDone = true;
        save();
        label.textContent = "خلصنا. " + done + " ملف صوت متخزن على الموبايل.";
        btn.textContent = "متخزن ✓";
        btn.classList.add("ghost");
        return;
      }
      var batch = files.slice(i, i + 6);
      i += batch.length;
      Promise.all(batch.map(function (f) {
        return fetch(f).then(function (r) { if (r.ok) done++; else failed++; }).catch(function () { failed++; });
      })).then(function () {
        label.textContent = "بننزّل الصوت… " + done + " من " + files.length;
        setTimeout(step, 30);
      });
    }
    label.textContent = "بننزّل الصوت… 0 من " + files.length;
    step();
  }

  function isStandalone() {
    return !!(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || !!navigator.standalone;
  }
  function installApp() {
    if (window.__deferredPrompt) { window.__deferredPrompt.prompt(); window.__deferredPrompt = null; return; }
    toast("من ⋮ في كروم اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».");
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- quiz generation ---------- */
  function buildQuiz(u) {
    var pool = [];
    u.vocab.forEach(function (v, i) {
      pool.push({ v: v, i: i });
    });
    var qs = [];
    var picks = shuffle(pool).slice(0, Math.min(8, pool.length));
    picks.forEach(function (p, n) {
      var type = n % 3;
      var others = shuffle(pool.filter(function (x) { return x.v.w !== p.v.w; })).slice(0, 3);
      if (type === 0) {
        qs.push({
          kind: "معنى الكلمة",
          q: p.v.w,
          sub: p.v.tr ? "(" + p.v.tr + ")" : "",
          audio: p.v.w,
          options: shuffle([p.v.ar].concat(others.map(function (o) { return o.v.ar; }))),
          answer: p.v.ar
        });
      } else if (type === 1) {
        qs.push({
          kind: "اختار الكلمة الصح",
          q: p.v.ar,
          sub: "",
          audio: null,
          options: shuffle([p.v.w].concat(others.map(function (o) { return o.v.w; }))),
          answer: p.v.w
        });
      } else {
        var blank = p.v.ex.split(p.v.w).join("______");
        qs.push({
          kind: "كمّل الجملة",
          q: blank,
          sub: p.v.exAr || "",
          audio: null,
          options: shuffle([p.v.w].concat(others.map(function (o) { return o.v.w; }))),
          answer: p.v.w
        });
      }
    });
    return qs;
  }

  /* ---------- router ---------- */
  var route = { name: "home" };
  function go(r) {
    route = r;
    window.scrollTo(0, 0);
    render();
  }
  function back() {
    if (route.name === "unit") go({ name: "level", level: route.level });
    else if (route.name === "level") go({ name: "home" });
    else go({ name: "home" });
  }

  /* ---------- render ---------- */
  function render() {
    var root = document.getElementById("app");
    root.innerHTML = "";
    var nav = document.getElementById("nav");
    if (nav) nav.style.display = route.name === "unit" || route.name === "review" || route.name === "quiz" || route.name === "placement" ? "none" : "flex";
    if (route.name === "home") root.appendChild(viewHome());
    else if (route.name === "level") root.appendChild(viewLevel(route.level));
    else if (route.name === "unit") root.appendChild(viewUnit(route.unit, route.tab || "words"));
    else if (route.name === "quiz") root.appendChild(viewQuiz());
    else if (route.name === "review") root.appendChild(viewReview());
    else if (route.name === "dict") root.appendChild(viewDict());
    else if (route.name === "progress") root.appendChild(viewProgress());
    else if (route.name === "placement") root.appendChild(viewPlacement());
    else if (route.name === "grammar") root.appendChild(viewGrammar());
  }

  function topBar(title, sub, showBack) {
    var h = el("div", "topbar");
    if (showBack) {
      var b = el("button", "backbtn", "‹");
      b.setAttribute("aria-label", "رجوع");
      b.onclick = back;
      h.appendChild(b);
    }
    var t = el("div", "tbtext");
    t.appendChild(el("div", "tbtitle", esc(title)));
    if (sub) t.appendChild(el("div", "tbsub", esc(sub)));
    h.appendChild(t);
    return h;
  }

  function viewHome() {
    var w = el("div", "view");
    var head = el("div", "hero");
    head.innerHTML =
      '<div class="heroTop"><div class="appName">' + esc(APP.name) + "</div>" +
      '<div class="streak" title="أيام متتابعة">' + icon("flame") + (state.streak.count || 0) + "</div></div>" +
      '<div class="heroSub">' + esc(LANG.tagline) + "</div>";
    var ring = el("div", "ringwrap");
    ring.innerHTML =
      '<div class="ring"><svg viewBox="0 0 120 120"><circle class="bgc" cx="60" cy="60" r="52"/>' +
      '<circle class="fgc" cx="60" cy="60" r="52" style="stroke-dasharray:' +
      (2 * Math.PI * 52).toFixed(0) + ";stroke-dashoffset:" + (2 * Math.PI * 52 * (1 - langPct() / 100)).toFixed(0) +
      '"/></svg><div class="ringlabel"><b>' + langPct() + "%</b><span>من المسار</span></div></div>" +
      '<div class="ringside"><div class="stat"><b>' + knownWords() + "</b><span>كلمة متحفظة</span></div>" +
      '<div class="stat"><b>' + totalWords() + "</b><span>كلمة في التطبيق</span></div></div>";
    head.appendChild(ring);
    w.appendChild(head);

    var due = dueWords().length;
    var res = resumeTarget();
    var cta = el("button", "cta");
    cta.innerHTML = '<span class="ctaBig">كمّل من حيث وقفت</span><span class="ctaSmall">' +
      esc(res.unit.title) + " · " + esc(res.level.title) + "</span>";
    cta.onclick = function () { state.last = res.unit.id; save(); go({ name: "unit", unit: res.unit, level: res.level, tab: "words" }); };
    w.appendChild(cta);

    var grid = el("div", "tiles");
    function tile(icon, title, sub, cls, fn) {
      var t = el("button", "tile " + (cls || ""));
      t.innerHTML = '<span class="ticon">' + icon + '</span><span class="ttitle">' + title + '</span><span class="tsub">' + sub + "</span>";
      t.onclick = fn;
      return t;
    }
    grid.appendChild(tile(icon("review"), "المراجعة", due ? due + " كلمة مستنية" : "مفيش حاجة مستنية", due ? "warm" : "", function () { go({ name: "review" }); }));
    grid.appendChild(tile(icon("book"), "المستويات", LANG.levels.length + " مستويات · " + allUnits().length + " درس", "", function () { go({ name: "level", level: LANG.levels[0] }); }));
    grid.appendChild(tile(icon("target"), "اختبار تحديد المستوى", state.placement ? "نتيجتك: " + state.placement.score + "/" + LANG.placement.length : "9 أسئلة سريعة", "", function () { go({ name: "placement" }); }));
    grid.appendChild(tile(icon("search"), "قاموسي", totalWords() + " كلمة بالصوت", "", function () { go({ name: "dict" }); }));
    grid.appendChild(tile(icon("grammar"), "القواعد", grammarCount() + " قاعدة مشروحة بالمصري", "", function () { go({ name: "grammar" }); }));
    grid.appendChild(tile(icon("chart"), "تقدمي", "إحصائياتك ونتايج الاختبارات", "", function () { go({ name: "progress" }); }));
    if (!isStandalone()) grid.appendChild(tile(icon("download"), "ثبّت التطبيق", "خليه أيقونة على الشاشة", "warm", function () { installApp(); }));
    w.appendChild(grid);

    var sec = el("div", "sectionTitle", "المستويات");
    w.appendChild(sec);
    LANG.levels.forEach(function (lv) {
      w.appendChild(levelCard(lv));
    });
    var foot = el("div", "footnote", "الصوت بيشتغل من صوت الموبايل نفسه. أول مرة بيحتاج نت، وبعد كده التطبيق بيفتح أوفلاين.");
    w.appendChild(foot);
    return w;
  }

  function grammarCount() {
    var n = 0; allUnits().forEach(function (x) { n += x.unit.grammar.length; }); return n;
  }

  function levelCard(lv) {
    var c = el("button", "levelCard");
    var sum = 0;
    lv.units.forEach(function (u) { sum += unitProgress(u).pct; });
    var pct = Math.round(sum / lv.units.length);
    c.innerHTML = '<div class="lcTop"><b>' + esc(lv.title) + '</b><span class="pct">' + pct + "%</span></div>" +
      '<div class="lcSub">' + esc(lv.sub) + "</div>" +
      '<div class="bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="lcUnits">' + lv.units.length + " دروس</div>";
    c.onclick = function () { go({ name: "level", level: lv }); };
    return c;
  }

  function viewLevel(lv) {
    var w = el("div", "view");
    w.appendChild(topBar(lv.title, lv.sub, true));
    var list = el("div", "unitList");
    lv.units.forEach(function (u, i) {
      var p = unitProgress(u);
      var b = el("button", "unitRow");
      var status = unitDone(u) ? '<span class="badge done">خلصت ✓</span>' : (p.seen ? '<span class="badge prog">جاري</span>' : '<span class="badge">جديد</span>');
      b.innerHTML = '<span class="uicon">' + (i + 1) + "</span>" +
        '<span class="utext"><span class="utitle">' + (i + 1) + ". " + esc(u.title) + "</span>" +
        '<span class="ugoal">' + esc(u.goal) + "</span>" +
        '<span class="ubar"><i style="width:' + p.pct + '%"></i></span></span>' + status;
      b.onclick = function () { state.last = u.id; save(); go({ name: "unit", unit: u, level: lv, tab: "words" }); };
      list.appendChild(b);
    });
    w.appendChild(list);
    return w;
  }

  function viewUnit(u, tab) {
    var w = el("div", "view");
    w.appendChild(topBar(u.title, u.goal, true));
    var tabs = el("div", "tabs");
    var defs = [["words", "كلمات"], ["grammar", "قاعدة"], ["dialogue", "حوار"], ["listen", "استماع"], ["quiz", "تمرين"]];
    defs.forEach(function (d) {
      var b = el("button", "tab" + (tab === d[0] ? " on" : ""), d[1]);
      b.onclick = function () { go({ name: "unit", unit: u, level: route.level, tab: d[0] }); };
      tabs.appendChild(b);
    });
    w.appendChild(tabs);

    if (tab === "words") w.appendChild(tabWords(u));
    else if (tab === "grammar") w.appendChild(tabGrammar(u));
    else if (tab === "dialogue") w.appendChild(tabDialogue(u));
    else if (tab === "listen") w.appendChild(tabListen(u));
    else w.appendChild(tabQuizStart(u));
    return w;
  }

  function audioBtns(text, id) {
    var box = el("div", "audiobtns");
    var b1 = el("button", "abtn", icon("speaker"));
    b1.setAttribute("aria-label", "اسمع");
    b1.onclick = function (e) { e.stopPropagation(); playAudio(id, false, text); };
    var b2 = el("button", "abtn slow", "0.6×");
    b2.setAttribute("aria-label", "اسمع بالراحة");
    b2.onclick = function (e) { e.stopPropagation(); playAudio(id, true, text); };
    box.appendChild(b1); box.appendChild(b2);
    return box;
  }

  function tabWords(u) {
    var box = el("div", "wordList");
    u.vocab.forEach(function (v) {
      var ws = wordState(u.id, v.w);
      if (!ws.seen) { ws.seen = 1; ws.due = Date.now(); }
      var card = el("div", "wcard");
      var head = el("div", "whead");
      var txt = el("div", "wtext");
      txt.innerHTML = '<div class="wword">' + esc(v.w) + '</div>' +
        (v.tr ? '<div class="wtr">' + esc(v.tr) + "</div>" : "") +
        '<div class="war">' + esc(v.ar) + "</div>";
      head.appendChild(txt);
      head.appendChild(audioBtns(v.w, v.a));
      card.appendChild(head);
      if (v.ex) {
        var ex = el("div", "wex");
        ex.innerHTML = '<div class="exline">' + esc(v.ex) + "</div>" +
          '<div class="exar">' + esc(v.exAr || "") + "</div>";
        ex.appendChild(audioBtns(v.ex, v.ae));
        card.appendChild(ex);
      }
      box.appendChild(card);
    });
    save();
    var note = el("div", "hintBox", "دوس 🔊 تسمع الكلمة عادي، و🐢 تسمعها بالراحة. الكلمات دي هتدخل المراجعة لوحدها.");
    box.appendChild(note);
    var next = el("button", "cta small", "خلاص، شوف القاعدة ›");
    next.onclick = function () { go({ name: "unit", unit: u, level: route.level, tab: "grammar" }); };
    box.appendChild(next);
    return box;
  }

  function tabGrammar(u) {
    var box = el("div", "grammarList");
    u.grammar.forEach(function (g) {
      var c = el("div", "gcard");
      c.innerHTML = '<div class="gtitle">' + esc(g.t) + '</div><div class="gbody">' + esc(g.b) + "</div>";
      box.appendChild(c);
    });
    var next = el("button", "cta small", "فهمتها، افتح الحوار ›");
    next.onclick = function () { go({ name: "unit", unit: u, level: route.level, tab: "dialogue" }); };
    box.appendChild(next);
    return box;
  }

  function tabDialogue(u) {
    var box = el("div", "dlgList");
    var d = u.dialogue;
    var head = el("div", "dlgHead");
    head.innerHTML = '<div class="dlgTitle">' + esc(d.title) + "</div>";
    var play = el("button", "playAll", "▶ اسمع الحوار كله");
    play.onclick = function () { speakSeq(d.lines, 0); };
    var stop = el("button", "playAll ghost", "■ وقف");
    stop.onclick = function () { clearTimeout(seqTimer); stopAudio(); highlightLine(-1); };
    head.appendChild(play); head.appendChild(stop);
    box.appendChild(head);
    d.lines.forEach(function (l, i) {
      var row = el("div", "dline");
      row.setAttribute("data-line", i);
      var who = el("div", "dwho", esc(l.who));
      var body = el("div", "dbody");
      body.innerHTML = '<div class="dtext">' + esc(l.w) + "</div>" + '<div class="dar">' + esc(l.ar) + "</div>";
      body.appendChild(audioBtns(l.w, l.a));
      row.appendChild(who); row.appendChild(body);
      box.appendChild(row);
    });
    var next = el("button", "cta small", "يلا نتمرن ›");
    next.onclick = function () { go({ name: "unit", unit: u, level: route.level, tab: "quiz" }); };
    box.appendChild(next);
    return box;
  }


  function tabListen(u) {
    var box = el("div", "listenBox");
    var pool = u.vocab.filter(function (v) { return v.ex; });
    var qs = shuffle(pool).slice(0, Math.min(4, pool.length));
    var idx = 0, score = 0;
    var host = el("div", "listenHost");
    box.appendChild(host);

    function draw() {
      host.innerHTML = "";
      if (idx >= qs.length) {
        var done = el("div", "resultCard good");
        done.innerHTML = '<div class="rbig">' + score + "/" + qs.length + '</div><div class="rtext">سمعت وفهمت ' + score + " من " + qs.length + "</div>";
        host.appendChild(done);
        var nx = el("button", "cta", "روح للتمرين الكتابي ›");
        nx.onclick = function () { go({ name: "unit", unit: u, level: route.level, tab: "quiz" }); };
        host.appendChild(nx);
        return;
      }
      var v = qs[idx];
      var head = el("div", "listenHead");
      head.innerHTML = '<div class="qkind">اسمع واختار</div><div class="lcount">' + (idx + 1) + " من " + qs.length + "</div>";
      host.appendChild(head);
      var card = el("div", "qcard");
      card.innerHTML = '<div class="qsub">دوس على الزر واسمع الجملة، وبعدين اختار معناها الصح</div>';
      var big = el("button", "listenPlay", icon("speaker") + "<span>اسمع الجملة</span>");
      big.onclick = function () { playAudio(v.ae, false, v.ex); };
      var row = el("div", "listenRow");
      row.appendChild(big);
      var slow = el("button", "listenPlay ghost", "بالراحة");
      slow.onclick = function () { playAudio(v.ae, true, v.ex); };
      row.appendChild(slow);
      card.appendChild(row);
      host.appendChild(card);
      var others = shuffle(pool.filter(function (x) { return x.ae !== v.ae; })).slice(0, 3);
      var opts = shuffle([v].concat(others));
      var wrap = el("div", "qopts");
      var locked = false;
      opts.forEach(function (o) {
        var b = el("button", "qopt", esc(o.exAr));
        b.onclick = function () {
          if (locked) return;
          locked = true;
          var ok = o.ae === v.ae;
          b.classList.add(ok ? "right" : "wrong");
          if (!ok) {
            var all = wrap.querySelectorAll(".qopt");
            for (var i = 0; i < all.length; i++) if (all[i].textContent === v.exAr) all[i].classList.add("right");
          } else { score++; }
          var nextB = el("button", "cta small", "التالي ›");
          nextB.onclick = function () { idx++; draw(); };
          wrap.appendChild(nextB);
        };
        wrap.appendChild(b);
      });
      host.appendChild(wrap);
      playAudio(v.ae, false, v.ex);
    }
    draw();
    return box;
  }

  function tabQuizStart(u) {
    var box = el("div", "quizStart");
    var best = state.quizzes[u.id];
    box.innerHTML = '<div class="qscard"><div class="qstitle">تمرين الدرس</div>' +
      '<div class="qstext">8 أسئلة على كلمات الدرس: معنى الكلمة، الكلمة الصح، وكمّل الجملة. النتيجة بتتسجل وتفتح لك الدرس كمكتمل لو جبت 70% أو أكتر.</div>' +
      (best ? '<div class="qsbest">أحسن نتيجة: <b>' + best + "%</b></div>" : "") +
      (unitDone(u) ? '<div class="qsbest done">الدرس ده مكتمل ✓</div>' : "") + "</div>";
    var b = el("button", "cta", "ابدأ التمرين");
    b.onclick = function () { go({ name: "quiz", unit: u, level: route.level, qs: buildQuiz(u), i: 0, score: 0, wrong: [] }); };
    box.appendChild(b);
    return box;
  }

  /* quiz view */
  function viewQuiz() {
    var u = route.unit, qs = route.qs;
    if (route.i >= qs.length) return viewQuizDone(u, route.score, qs.length, route.wrong);
    var q = qs[route.i];
    var w = el("div", "view quizView");
    var exitRow = el("div", "exitRow");
    var ex = el("button", "exitBtn", "✕ خروج");
    ex.onclick = function () { go({ name: "unit", unit: u, level: route.level, tab: "quiz" }); };
    exitRow.appendChild(ex);
    w.appendChild(exitRow);
    var top = el("div", "qtop");
    top.innerHTML = '<div class="qcount">سؤال ' + (route.i + 1) + " من " + qs.length + "</div>" +
      '<div class="qbar"><i style="width:' + Math.round((route.i / qs.length) * 100) + '%"></i></div>';
    w.appendChild(top);
    var card = el("div", "qcard");
    card.innerHTML = '<div class="qkind">' + esc(q.kind) + "</div>" +
      '<div class="qq">' + esc(q.q) + "</div>" +
      (q.sub ? '<div class="qsub">' + esc(q.sub) + "</div>" : "");
    if (q.audio) card.appendChild(audioBtns(q.audio));
    w.appendChild(card);
    var opts = el("div", "qopts");
    var answered = false;
    q.options.forEach(function (o) {
      var b = el("button", "qopt", esc(o));
      b.onclick = function () {
        if (answered) return;
        answered = true;
        var ok = o === q.answer;
        b.classList.add(ok ? "right" : "wrong");
        if (!ok) {
          var all = opts.querySelectorAll(".qopt");
          for (var i = 0; i < all.length; i++) if (all[i].textContent === q.answer) all[i].classList.add("right");
          route.wrong.push({ q: q.q, answer: q.answer });
          if (q.audio) speak(q.audio, false);
        }
        var ws = null;
        u.vocab.forEach(function (v) { if (v.w === q.answer) ws = v; });
        if (ws) gradeWord(u.id, ws.w, ok);
        if (ok) route.score++;
        setTimeout(function () {
          route.i++;
          render();
        }, ok ? 550 : 1500);
      };
      opts.appendChild(b);
    });
    w.appendChild(opts);
    return w;
  }

  function viewQuizDone(u, score, total, wrong) {
    var pct = Math.round((score / total) * 100);
    var w = el("div", "view");
    w.appendChild(topBar("نتيجة التمرين", u.title, false));
    var c = el("div", "resultCard " + (pct >= 70 ? "good" : "mid"));
    c.innerHTML = '<div class="rbig">' + pct + "%</div><div class=\"rtext\">" + score + " من " + total + " صح</div>";
    w.appendChild(c);
    var prev = state.quizzes[u.id] || 0;
    if (pct > prev) state.quizzes[u.id] = pct;
    if (pct >= 70) {
      state.units[u.id] = state.units[u.id] || {};
      state.units[u.id].done = true;
    }
    save();
    if (wrong && wrong.length) {
      var box = el("div", "wrongList");
      box.appendChild(el("div", "sectionTitle", "راجع دول"));
      wrong.forEach(function (x) {
        box.appendChild(el("div", "wrongRow", '<span class="wq">' + esc(x.q) + '</span><span class="wa">' + esc(x.answer) + "</span>"));
      });
      w.appendChild(box);
    }
    var row = el("div", "btnrow");
    var again = el("button", "cta small ghost", "أعد التمرين");
    again.onclick = function () { go({ name: "quiz", unit: u, level: route.level, qs: buildQuiz(u), i: 0, score: 0, wrong: [] }); };
    var nextU = nextUnit(u);
    if (nextU) {
      var nx = el("button", "cta small", "الدرس اللي بعده ›");
      nx.onclick = function () { state.last = nextU.unit.id; save(); go({ name: "unit", unit: nextU.unit, level: nextU.level, tab: "words" }); };
      row.appendChild(nx);
    }
    var hm = el("button", "cta small ghost", "للرئيسية");
    hm.onclick = function () { go({ name: "home" }); };
    row.appendChild(again); row.appendChild(hm);
    w.appendChild(row);
    return w;
  }

  function nextUnit(u) {
    var all = allUnits();
    for (var i = 0; i < all.length; i++) if (all[i].unit.id === u.id) return all[i + 1] || null;
    return null;
  }

  /* review */
  function viewReview() {
    var w = el("div", "view");
    var q = dueWords();
    w.appendChild(topBar("المراجعة", q.length ? q.length + " كلمة مستنية" : "مفيش حاجة مستنية دلوقتي", true));
    if (!q.length) {
      var e = el("div", "emptyBox", "المراجعة بتبني على اللي فتحته من دروس. افتح درس الأول، وبعدها الكلمات بترجعلك هنا في ميعادها.");
      w.appendChild(e);
      var b = el("button", "cta", "افتح أقرب درس");
      b.onclick = function () { go({ name: "home" }); };
      w.appendChild(b);
      return w;
    }
    route.rq = route.rq && route.rq.length ? route.rq : q.slice(0, 20);
    route.ri = route.ri || 0;
    if (route.ri >= route.rq.length) {
      var done = el("div", "resultCard good");
      done.innerHTML = '<div class="rbig">✓</div><div class="rtext">خلصت مراجعة النهارده</div>';
      w.appendChild(done);
      var b2 = el("button", "cta", "تمام");
      b2.onclick = function () { route.rq = null; route.ri = 0; go({ name: "home" }); };
      w.appendChild(b2);
      return w;
    }
    var item = route.rq[route.ri];
    var exitRow2 = el("div", "exitRow");
    var ex2 = el("button", "exitBtn", "✕ خروج");
    ex2.onclick = function () { route.rq = null; route.ri = 0; go({ name: "home" }); };
    exitRow2.appendChild(ex2);
    w.appendChild(exitRow2);
    var prog = el("div", "qtop");
    prog.innerHTML = '<div class="qcount">كلمة ' + (route.ri + 1) + " من " + route.rq.length + "</div>" +
      '<div class="qbar"><i style="width:' + Math.round((route.ri / route.rq.length) * 100) + '%"></i></div>';
    w.appendChild(prog);
    var card = el("div", "flashCard");
    var front = item.kind === "s" ? item.v.ex : item.v.w;
    var frontId = item.kind === "s" ? item.v.ae : item.v.a;
    var back = item.kind === "s" ? item.v.exAr : item.v.ar;
    var backEx = item.kind === "s" ? item.v.w + " — " + item.v.ar : (item.v.ex || "");
    card.innerHTML = '<div class="fckind">' + (item.kind === "s" ? "جملة" : "كلمة") + "</div>" +
      '<div class="fcword' + (item.kind === "s" ? " sent" : "") + '">' + esc(front) + "</div>" +
      (item.kind === "w" && item.v.tr ? '<div class="fctr">' + esc(item.v.tr) + "</div>" : "") +
      '<div class="fcanswer" id="fcans" hidden><div class="fcar">' + esc(back) + "</div>" +
      (backEx ? '<div class="fcex">' + esc(backEx) + "</div>" : "") + "</div>";
    card.appendChild(audioBtns(front, frontId));
    w.appendChild(card);
    var show = el("button", "cta", "إظهر المعنى");
    show.onclick = function () {
      document.getElementById("fcans").hidden = false;
      show.style.display = "none";
      actions.style.display = "flex";
    };
    w.appendChild(show);
    var actions = el("div", "btnrow hidden");
    actions.id = "reviewActions";
    var no = el("button", "cta small ghost", "مش فاكرها");
    no.onclick = function () {
      gradeKey(item.key, false);
      route.rq.push(item);
      route.ri++;
      render();
    };
    var yes = el("button", "cta small", "فاكرها");
    yes.onclick = function () {
      gradeKey(item.key, true);
      route.ri++;
      render();
    };
    actions.appendChild(no); actions.appendChild(yes);
    w.appendChild(actions);
    return w;
  }

  /* dictionary */
  function viewDict() {
    var w = el("div", "view");
    w.appendChild(topBar("قاموسي", totalWords() + " كلمة", true));
    var input = el("input", "search");
    input.type = "search";
    input.placeholder = "دوّر بالعربي أو بالكلمة نفسها…";
    w.appendChild(input);
    var list = el("div", "wordList");
    w.appendChild(list);
    var all = [];
    allUnits().forEach(function (x) { x.unit.vocab.forEach(function (v) { all.push({ v: v, unit: x.unit, level: x.level }); }); });
    function draw(txt) {
      list.innerHTML = "";
      var t = (txt || "").trim().toLowerCase();
      var rows = all.filter(function (x) {
        if (!t) return true;
        return (x.v.w + " " + x.v.ar + " " + (x.v.tr || "") + " " + (x.v.ex || "")).toLowerCase().indexOf(t) >= 0;
      }).slice(0, 120);
      if (!rows.length) { list.appendChild(el("div", "emptyBox", "مفيش نتيجة. جرّب كلمة تانية.")); return; }
      rows.forEach(function (x) {
        var c = el("div", "wcard");
        var head = el("div", "whead");
        var txt2 = el("div", "wtext");
        txt2.innerHTML = '<div class="wword">' + esc(x.v.w) + '</div><div class="wtr">' + esc(x.v.tr || "") + "</div>" +
          '<div class="war">' + esc(x.v.ar) + '</div><div class="wfrom">' + esc(x.unit.title) + "</div>";
        head.appendChild(txt2); head.appendChild(audioBtns(x.v.w));
        c.appendChild(head);
        list.appendChild(c);
      });
    }
    input.oninput = function () { draw(input.value); };
    draw("");
    return w;
  }

  function viewGrammar() {
    var w = el("div", "view");
    w.appendChild(topBar("القواعد", grammarCount() + " قاعدة بالمصري", true));
    allUnits().forEach(function (x) {
      w.appendChild(el("div", "sectionTitle", esc(x.level.title) + " · " + esc(x.unit.title)));
      x.unit.grammar.forEach(function (g) {
        var c = el("div", "gcard");
        c.innerHTML = '<div class="gtitle">' + esc(g.t) + '</div><div class="gbody">' + esc(g.b) + "</div>";
        w.appendChild(c);
      });
    });
    return w;
  }

  function viewProgress() {
    var w = el("div", "view");
    w.appendChild(topBar("تقدمي", "كل حاجة محفوظة على الموبايل", true));
    var grid = el("div", "pgrid");
    function st(v, l) { return '<div class="pstat"><b>' + v + "</b><span>" + l + "</span></div>"; }
    grid.innerHTML = st(langPct() + "%", "المسار") + st(knownWords(), "كلمة متحفظة") +
      st(Object.keys(state.units).filter(function (k) { return state.units[k].done; }).length, "درس مكتمل") +
      st(state.streak.count || 0, "يوم متتابع");
    w.appendChild(grid);
    var lvBox = el("div", "grammarList");
    lvBox.appendChild(el("div", "sectionTitle", "تفصيل المستويات"));
    LANG.levels.forEach(function (lv) {
      var sum = 0; lv.units.forEach(function (u) { sum += unitProgress(u).pct; });
      var pct = Math.round(sum / lv.units.length);
      lvBox.appendChild(el("div", "gcard", '<div class="gtitle">' + esc(lv.title) + '</div><div class="bar"><i style="width:' + pct + '%"></i></div><div class="gbody">' + pct + "%</div>"));
    });
    w.appendChild(lvBox);
    var audioBox = el("div", "grammarList");
    audioBox.appendChild(el("div", "sectionTitle", "الصوت أوفلاين"));
    var acard = el("div", "gcard");
    var atext = el("div", "gbody", state.audioDone ? "كل الصوت متخزن على الموبايل. التطبيق شغال من غير نت." : "نزّل كل صوت التطبيق مرة واحدة، وبعدها كل حاجة بتشتغل من غير نت خالص.");
    acard.appendChild(atext);
    var abtn = el("button", "cta small" + (state.audioDone ? " ghost" : ""), state.audioDone ? "متخزن ✓ (تحديث)" : "نزّل كل الصوت");
    abtn.onclick = function () { prefetchAudio(abtn, atext); };
    acard.appendChild(abtn);
    audioBox.appendChild(acard);
    w.appendChild(audioBox);
    var qs = el("div", "grammarList");
    qs.appendChild(el("div", "sectionTitle", "نتايج التمارين"));
    var keys = Object.keys(state.quizzes);
    if (!keys.length) qs.appendChild(el("div", "emptyBox", "لسه مفيش تمارين متسجلة."));
    allUnits().forEach(function (x) {
      if (state.quizzes[x.unit.id] != null) {
        qs.appendChild(el("div", "qrow", '<span>' + esc(x.unit.title) + '</span><b>' + state.quizzes[x.unit.id] + "%</b>"));
      }
    });
    w.appendChild(qs);
    return w;
  }

  /* placement */
  function viewPlacement() {
    var w = el("div", "view");
    var qs = LANG.placement;
    if (route.i == null) route.i = 0;
    if (route.score == null) route.score = 0;
    if (route.i >= qs.length) {
      var level = route.score <= 2 ? 0 : route.score <= 5 ? 1 : 2;
      state.placement = { score: route.score, level: LANG.levels[level].id };
      save();
      w.appendChild(topBar("نتيجة تحديد المستوى", "", false));
      var c = el("div", "resultCard good");
      c.innerHTML = '<div class="rbig">' + route.score + "/" + qs.length + '</div><div class="rtext">نبدأ من: ' + esc(LANG.levels[level].title) + "</div>";
      w.appendChild(c);
      var b = el("button", "cta", "ابدأ من المستوى ده");
      b.onclick = function () { route.i = null; route.score = null; go({ name: "level", level: LANG.levels[level] }); };
      w.appendChild(b);
      var again = el("button", "cta small ghost", "أعد الاختبار");
      again.onclick = function () { route.i = 0; route.score = 0; render(); };
      w.appendChild(again);
      return w;
    }
    var q = qs[route.i];
    w.appendChild(topBar("تحديد المستوى", (route.i + 1) + " من " + qs.length, true));
    var card = el("div", "qcard");
    card.innerHTML = '<div class="qq">' + esc(q.q) + "</div>";
    w.appendChild(card);
    var opts = el("div", "qopts");
    var locked = false;
    q.o.forEach(function (o, idx) {
      var b = el("button", "qopt", esc(o));
      b.onclick = function () {
        if (locked) return;
        locked = true;
        if (idx === q.a) { b.classList.add("right"); route.score++; }
        else {
          b.classList.add("wrong");
          var all = opts.querySelectorAll(".qopt");
          if (all[q.a]) all[q.a].classList.add("right");
        }
        setTimeout(function () { route.i++; render(); }, 700);
      };
      opts.appendChild(b);
    });
    w.appendChild(opts);
    return w;
  }

  /* ---------- boot ---------- */
  function boot() {
    touchStreak();
    document.body.style.setProperty("--accent", LANG.accent || "#2f6f4e");
    var nav = document.getElementById("nav");
    if (nav) {
      var items = [["home", icon("home"), "الرئيسية"], ["review", icon("review"), "مراجعة"], ["dict", icon("search"), "قاموس"], ["progress", icon("chart"), "تقدمي"]];
      nav.innerHTML = "";
      items.forEach(function (it) {
        var b = el("button", "navbtn" + (route.name === it[0] ? " on" : ""), '<span>' + it[1] + "</span><em>" + it[2] + "</em>");
        b.onclick = function () {
          if (it[0] === "review") { route.rq = null; route.ri = 0; }
          route = { name: it[0] };
          render();
          var nav2 = document.getElementById("nav");
          if (nav2) for (var k = 0; k < nav2.children.length; k++) nav2.children[k].classList.toggle("on", nav2.children[k] === b);
        };
        nav.appendChild(b);
      });
    }
    render();
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {});
      });
    }
    var installBtn = document.getElementById("installBtn");
    var deferred = null;
    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferred = e;
      window.__deferredPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });
    if (installBtn) {
      installBtn.onclick = function () {
        if (deferred) { deferred.prompt(); deferred = null; installBtn.hidden = true; }
        else toast("من ⋮ في كروم اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».");
      };
    }
    if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) {
      if (installBtn) installBtn.hidden = true;
    }
  }

  document.addEventListener("DOMContentLoaded", boot);
  window.addEventListener("beforeunload", save);
})();

/* The Ethical Hacker's Field Manual — application logic */
(function () {
  "use strict";

  var STORE_KEY = "eh-field-manual-v1";
  var DATA = (typeof CURRICULUM !== "undefined") ? CURRICULUM : [];

  /* ---------- flat lesson index for pager / lookups ---------- */
  var FLAT = [];
  DATA.forEach(function (course) {
    (course.lessons || []).forEach(function (lesson) {
      FLAT.push({ course: course, lesson: lesson });
    });
  });
  function lessonByCode(code) {
    for (var i = 0; i < FLAT.length; i++) if (FLAT[i].lesson.code === code) return FLAT[i];
    return null;
  }

  /* ---------- state ---------- */
  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { done: {}, quiz: {} };
  }
  function saveState(s) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {}
  }
  var state = loadState();

  /* ---------- helpers ---------- */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function mdInline(str) {
    var s = esc(str);
    s = s.replace(/`([^`]+)`/g, function (_, c) { return "<code>" + c + "</code>"; });
    s = s.replace(/\*\*([^*]+)\*\*/g, function (_, c) { return "<strong>" + c + "</strong>"; });
    return s;
  }
  function el(id) { return document.getElementById(id); }

  /* ---------- progress ---------- */
  function totalLessons() { return FLAT.length; }
  function doneCount() {
    var n = 0;
    for (var k in state.done) if (state.done[k]) n++;
    return n;
  }
  function courseProgress(course) {
    var t = (course.lessons || []).length, d = 0;
    (course.lessons || []).forEach(function (l) { if (state.done[l.code]) d++; });
    return { done: d, total: t };
  }
  function updateClearance() {
    var pct = totalLessons() ? Math.round((doneCount() / totalLessons()) * 100) : 0;
    el("clr-bar").style.width = pct + "%";
    el("clr-pct").textContent = pct + "%";
  }

  /* ================= NAV ================= */
  function buildNav(filter) {
    var list = el("navList");
    filter = (filter || "").trim().toLowerCase();
    var html = "";
    var activeCode = currentCode();

    html += '<button class="home-btn' + (activeCode === null ? " active" : "") +
            '" data-route="home">◆ &nbsp;Command Dashboard</button>';

    DATA.forEach(function (course) {
      var matches = (course.lessons || []).filter(function (l) {
        if (!filter) return true;
        return (l.title + " " + l.code + " " + (l.summary || "") + " " + course.title)
          .toLowerCase().indexOf(filter) !== -1;
      });
      if (!matches.length) return;

      html += '<div class="course-group">';
      html += '<div class="course-head"><span class="cnum">' + esc(course.code) +
              '</span>' + esc(course.title) +
              '<span class="course-time">' + esc(course.time) + '</span></div>';
      matches.forEach(function (l) {
        var done = !!state.done[l.code];
        var active = l.code === activeCode;
        html += '<button class="lesson-btn' + (active ? " active" : "") + '" data-code="' + esc(l.code) + '">';
        html += '<span class="lb-code">' + esc(l.code) + '</span>';
        html += '<span><span class="lb-title">' + esc(l.title) + '</span>';
        if (l.kind === "project") html += '<br><span class="lb-kind project">Project</span>';
        else if (l.kind === "orientation") html += '<br><span class="lb-kind">Brief</span>';
        html += '</span>';
        html += '<span class="status-dot' + (done ? " done" : "") + '"></span>';
        html += '</button>';
      });
      html += '</div>';
    });

    if (filter && html.indexOf("lesson-btn") === -1) {
      html += '<div class="course-head" style="color:#5b635d">No modules match "' + esc(filter) + '"</div>';
    }
    list.innerHTML = html;
  }

  /* ================= DASHBOARD ================= */
  function renderDashboard() {
    var d = doneCount(), t = totalLessons();
    var pct = t ? Math.round((d / t) * 100) : 0;

    var totalQ = 0;
    FLAT.forEach(function (f) { totalQ += (f.lesson.quiz || []).length; });

    var totalHours = 0;
    DATA.forEach(function (c) {
      var m = /([\d.]+)/.exec(c.time || "");
      if (m) totalHours += parseFloat(m[1]);
    });

    var h = "";
    h += '<div class="dash-crest">Classification · Training Manual</div>';
    h += '<h1 class="dash-title">Command Dashboard</h1>';
    h += '<p class="dash-sub">A complete self-study track in ethical hacking and penetration testing — from the legal foundations through the full engagement lifecycle. Work top to bottom; every technique is for authorized use only.</p>';

    h += '<div class="stat-row">';
    h += '<div class="stat hl"><b>' + d + '/' + t + '</b><span>Modules cleared</span></div>';
    h += '<div class="stat"><b>' + DATA.length + '</b><span>Courses</span></div>';
    h += '<div class="stat"><b>' + totalQ + '</b><span>Knowledge checks</span></div>';
    h += '</div>';

    h += '<div class="dash-meter"><div class="clearance-label"><span>Overall clearance</span><b>' + pct + '%</b></div>';
    h += '<div class="meter"><i style="width:' + pct + '%"></i></div></div>';

    DATA.forEach(function (course) {
      var cp = courseProgress(course);
      h += '<div class="course-card"><header>';
      h += '<span class="cc-num">' + esc(course.code) + '</span>';
      h += '<div><div class="cc-title">' + esc(course.title) + '</div>';
      h += '<div class="cc-blurb">' + esc(course.blurb) + '</div></div>';
      h += '<span class="cc-time">' + cp.done + '/' + cp.total + ' · ' + esc(course.time) + '</span>';
      h += '</header><div class="cc-lessons">';
      (course.lessons || []).forEach(function (l) {
        var done = !!state.done[l.code];
        h += '<button class="cc-lesson" data-code="' + esc(l.code) + '">';
        h += '<span class="d' + (done ? " done" : "") + '"></span>';
        h += '<span class="code">' + esc(l.code) + '</span>';
        h += '<span class="t">' + esc(l.title) + '</span>';
        h += '<span class="k' + (l.kind === "project" ? " project" : "") + '">' +
             (l.kind === "project" ? "Project" : l.kind === "orientation" ? "Brief" : "Lesson") + '</span>';
        h += '</button>';
      });
      h += '</div></div>';
    });

    el("view").innerHTML = h;
    el("view").scrollTop = 0;
    window.scrollTo(0, 0);
  }

  /* ================= BLOCK RENDERING ================= */
  function renderTermLines(lines) {
    return lines.map(function (line) {
      var e = esc(line);
      if (line.indexOf("#") === 0) return '<span class="cmt">' + e + '</span>';
      // color leading prompt token and trailing comment
      var out = e;
      out = out.replace(/^(\$|#|&gt;)\s/, function (m) { return '<span class="prompt">' + m.trim() + '</span> '; });
      out = out.replace(/(\s#\s.*)$/, function (m) { return '<span class="cmt">' + m + '</span>'; });
      return out;
    }).join("\n");
  }

  function renderBlock(b) {
    switch (b.t) {
      case "p": return '<p>' + mdInline(b.x) + '</p>';
      case "h": return '<h3>' + esc(b.x) + '</h3>';
      case "ul": return '<ul>' + b.x.map(function (i) { return '<li>' + mdInline(i) + '</li>'; }).join("") + '</ul>';
      case "ol": return '<ol>' + b.x.map(function (i) { return '<li>' + mdInline(i) + '</li>'; }).join("") + '</ol>';
      case "kv":
        return '<div class="kv">' + b.x.map(function (pair) {
          return '<div class="row"><div class="k">' + mdInline(pair[0]) + '</div><div class="v">' + mdInline(pair[1]) + '</div></div>';
        }).join("") + '</div>';
      case "term":
        return '<div class="term"><header><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>' +
               '<span class="lbl">' + esc(b.title || "shell") + '</span></header>' +
               '<pre>' + renderTermLines(b.x) + '</pre></div>';
      case "note":
        return '<div class="note ' + esc(b.k || "info") + '"><div class="nt">' + esc(b.title || "") + '</div>' +
               '<p>' + mdInline(b.x) + '</p></div>';
      case "tools":
        return '<div class="tools">' + b.x.map(function (tool) {
          var cmd = esc(tool.cmd || "").replace(/(#.*)$/, function (m) { return '<span class="cmt">' + m + '</span>'; });
          return '<div class="tool"><div class="tn">' + esc(tool.name) + '</div><div class="tb">' +
                 '<div class="tp">' + mdInline(tool.purpose) + '</div>' +
                 (tool.cmd ? '<div class="tc">' + cmd + '</div>' : '') + '</div></div>';
        }).join("") + '</div>';
      default: return "";
    }
  }

  /* ================= LESSON VIEW ================= */
  function renderLesson(code) {
    var entry = lessonByCode(code);
    if (!entry) { renderDashboard(); return; }
    var course = entry.course, l = entry.lesson;
    var idx = FLAT.indexOf(entry);
    var prev = idx > 0 ? FLAT[idx - 1] : null;
    var next = idx < FLAT.length - 1 ? FLAT[idx + 1] : null;
    var done = !!state.done[l.code];
    var kindClass = l.kind === "project" ? "project" : l.kind === "orientation" ? "orientation" : "";
    var kindLabel = l.kind === "project" ? "Capstone Project" : l.kind === "orientation" ? "Briefing" : "Lesson";

    var h = "";
    /* header */
    h += '<div class="lesson-top">';
    h += '<div class="crumb"><span>Course ' + esc(course.code) + '</span><span class="sep">/</span><span>' +
         esc(course.title) + '</span>';
    h += '<span class="badge ' + kindClass + '" style="margin-left:auto">' + esc(kindLabel) + '</span></div>';
    h += '<div class="lesson-code">MODULE ' + esc(l.code) + '</div>';
    h += '<h1 class="lesson-h">' + esc(l.title) + '</h1>';
    h += '<p class="lesson-summary">' + mdInline(l.summary || "") + '</p>';
    h += '<div class="lesson-meta"><span>Est. time <i>' + esc(l.time || "—") + '</i></span>' +
         '<span>Knowledge checks <i>' + ((l.quiz || []).length) + '</i></span>' +
         '<span>Status <i>' + (done ? "Cleared ✓" : "In progress") + '</i></span></div>';
    h += '</div>';

    /* objectives */
    if (l.objectives && l.objectives.length) {
      h += '<div class="section-label">Learning objectives</div>';
      h += '<div class="obj"><ul>' + l.objectives.map(function (o) { return '<li>' + mdInline(o) + '</li>'; }).join("") + '</ul></div>';
    }

    /* content */
    if (l.blocks && l.blocks.length) {
      h += '<div class="section-label">Briefing</div>';
      h += '<div class="content">' + l.blocks.map(renderBlock).join("") + '</div>';
    }

    /* lab */
    if (l.lab) {
      h += '<div class="section-label">Hands-on lab</div>';
      h += '<div class="lab"><header><span>Field Exercise</span><span>' + esc(l.lab.env || "") + '</span></header>';
      h += '<div class="lab-body">';
      if (l.lab.goal) h += '<div class="goal">' + mdInline(l.lab.goal) + '</div>';
      if (l.lab.steps) h += '<ol>' + l.lab.steps.map(function (s) { return '<li>' + mdInline(s) + '</li>'; }).join("") + '</ol>';
      if (l.lab.note) h += '<div class="lab-note">' + mdInline(l.lab.note) + '</div>';
      h += '</div></div>';
    }

    /* quiz */
    if (l.quiz && l.quiz.length) {
      h += '<div class="section-label">Knowledge check</div>';
      h += '<div class="quiz" id="quiz">';
      l.quiz.forEach(function (q, qi) {
        var saved = state.quiz[l.code] && (l.code in state.quiz) ? state.quiz[l.code][qi] : undefined;
        var answered = (saved !== undefined && saved !== null);
        h += '<div class="q" data-qi="' + qi + '">';
        h += '<div class="qhead"><span class="qnum">Q' + (qi + 1) + '</span><span>' + mdInline(q.q) + '</span></div>';
        h += '<div class="opts">';
        q.options.forEach(function (opt, oi) {
          var cls = "opt";
          var mark = String.fromCharCode(65 + oi);
          if (answered) {
            if (oi === q.answer) cls += " correct";
            else if (oi === saved) cls += " wrong";
          }
          h += '<button class="' + cls + '" data-oi="' + oi + '"' + (answered ? " disabled" : "") + '>' +
               '<span class="mark">' + mark + '</span><span>' + mdInline(opt) + '</span></button>';
        });
        h += '</div>';
        if (answered) {
          var missed = saved !== q.answer;
          h += '<div class="explain' + (missed ? " miss" : "") + '"><div class="ex-box"><b>' +
               (missed ? "Not quite — " : "Correct — ") + '</b>' + mdInline(q.explain) + '</div></div>';
        }
        h += '</div>';
      });
      h += '</div>';
    }

    /* references */
    if (l.refs && l.refs.length) {
      h += '<div class="section-label">References &amp; further reading</div>';
      h += '<ul class="refs">' + l.refs.map(function (r) {
        return '<li><span>' + mdInline(r.label) + '</span><span class="rn">' + esc(r.note || "") + '</span></li>';
      }).join("") + '</ul>';
    }

    /* complete bar */
    h += '<div class="complete-bar">';
    h += '<div class="ct"><b>' + (done ? "Module cleared" : "Mark this module complete") + '</b>' +
         '<span>' + (done ? "You can revisit it any time." : "Finish the briefing, lab, and knowledge check first.") + '</span></div>';
    h += '<button class="btn ' + (done ? "done" : "") + '" id="completeBtn">' +
         (done ? "✓ Cleared — undo" : "Mark complete") + '</button>';
    h += '</div>';

    /* pager */
    h += '<div class="pager">';
    if (prev) h += '<button data-code="' + esc(prev.lesson.code) + '"><div class="pl">◀ Previous</div><div class="pt">' + esc(prev.lesson.code) + ' · ' + esc(prev.lesson.title) + '</div></button>';
    else h += '<button disabled><div class="pl">◀ Previous</div><div class="pt">Start of manual</div></button>';
    if (next) h += '<button class="next" data-code="' + esc(next.lesson.code) + '"><div class="pl">Next ▶</div><div class="pt">' + esc(next.lesson.code) + ' · ' + esc(next.lesson.title) + '</div></button>';
    else h += '<button class="next" disabled><div class="pl">Next ▶</div><div class="pt">End of manual</div></button>';
    h += '</div>';

    el("view").innerHTML = h;
    window.scrollTo(0, 0);

    /* quiz interactivity */
    var quizEl = el("quiz");
    if (quizEl) {
      quizEl.addEventListener("click", function (ev) {
        var btn = ev.target.closest ? ev.target.closest(".opt") : null;
        if (!btn || btn.disabled) return;
        var qEl = btn.closest(".q");
        var qi = parseInt(qEl.getAttribute("data-qi"), 10);
        var oi = parseInt(btn.getAttribute("data-oi"), 10);
        if (!state.quiz[l.code]) state.quiz[l.code] = {};
        state.quiz[l.code][qi] = oi;
        saveState(state);
        renderLesson(l.code); // re-render to reveal answer
      });
    }

    /* complete button */
    var cb = el("completeBtn");
    if (cb) cb.addEventListener("click", function () {
      state.done[l.code] = !state.done[l.code];
      saveState(state);
      updateClearance();
      buildNav(el("search").value);
      renderLesson(l.code);
    });
  }

  /* ================= ROUTING ================= */
  function currentCode() {
    var hash = location.hash || "";
    var m = /^#\/lesson\/(.+)$/.exec(hash);
    return m ? decodeURIComponent(m[1]) : null;
  }
  function route() {
    var code = currentCode();
    if (code && lessonByCode(code)) renderLesson(code);
    else renderDashboard();
    buildNav(el("search").value);
    closeNav();
  }
  function go(code) {
    if (code === "home") location.hash = "#/home";
    else location.hash = "#/lesson/" + encodeURIComponent(code);
  }

  /* ================= MOBILE NAV ================= */
  function openNav() { el("app").classList.add("nav-open"); }
  function closeNav() { el("app").classList.remove("nav-open"); }

  /* ================= WIRING ================= */
  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-code],[data-route]") : null;
    if (!t) return;
    if (t.hasAttribute("data-route")) { go("home"); return; }
    var code = t.getAttribute("data-code");
    if (code) go(code);
  });

  el("search").addEventListener("input", function () { buildNav(this.value); });
  el("menuToggle").addEventListener("click", openNav);
  el("scrim").addEventListener("click", closeNav);
  el("resetBtn").addEventListener("click", function () {
    if (confirm("Reset all progress and knowledge-check answers on this device? This cannot be undone.")) {
      state = { done: {}, quiz: {} };
      saveState(state);
      updateClearance();
      route();
    }
  });

  window.addEventListener("hashchange", route);

  /* ---------- boot ---------- */
  updateClearance();
  route();
})();

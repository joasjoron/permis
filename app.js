/* ============================================================
   Code Permis – logique de l'application (vanilla JS, sans build)
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, el = document) => el.querySelector(sel);
  const view = $("#view");
  const LETTERS = ["A", "B", "C", "D", "E"];
  const EXAM_SIZE = 40, PASS = 35, EXAM_TIME = 20;

  // ---------- Stockage local (protégé) ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem("cp_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("cp_" + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
  };
  let stats = store.get("stats", { q: {}, exams: [], streak: 0, best: 0 });
  const saveStats = () => store.set("stats", stats);

  // ---------- Utilitaires ----------
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2200);
  }
  function confetti(n = 90) {
    const box = $("#confetti"), cols = ["#fbbf24", "#22c55e", "#3b82f6", "#ef4444", "#a855f7", "#f97316"];
    for (let i = 0; i < n; i++) {
      const c = document.createElement("i");
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = cols[i % cols.length];
      c.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
      c.style.setProperty("--rot", (Math.random() * 1080) + "deg");
      c.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
      c.style.animationDelay = Math.random() * .4 + "s";
      box.appendChild(c);
      setTimeout(() => c.remove(), 4200);
    }
  }
  const vibrate = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  // Fenêtre de confirmation intégrée (remplace confirm())
  function ask(msg, yes = "Oui", no = "Annuler") {
    return new Promise((resolve) => {
      const m = document.createElement("div");
      m.className = "modal";
      m.innerHTML = `<div class="modal-box"><p>${esc(msg)}</p><div class="btn-row"><button class="btn ghost" data-r="0">${no}</button><button class="btn" data-r="1">${yes}</button></div></div>`;
      document.body.appendChild(m);
      requestAnimationFrame(() => m.classList.add("show"));
      m.onclick = (e) => {
        const b = e.target.closest("[data-r]");
        if (!b && e.target !== m) return;
        m.classList.remove("show"); setTimeout(() => m.remove(), 250);
        resolve(b ? b.dataset.r === "1" : false);
      };
    });
  }

  // Effet « ripple » sur les boutons
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".btn, .action, .theme-item");
    if (!b) return;
    const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height);
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
    b.appendChild(s); setTimeout(() => s.remove(), 650);
  });

  // Nombre animé
  function countUp(el, to, dur = 1200) {
    const start = performance.now();
    const step = (t) => { const p = Math.min(1, (t - start) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  // ---------- Thème clair / sombre ----------
  const applyTheme = (t) => { document.documentElement.dataset.theme = t; store.set("theme", t); };
  applyTheme(store.get("theme", window.matchMedia && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  $("#themeBtn").onclick = () => applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");

  // ---------- Routeur (hash) ----------
  const routes = {};
  let quiz = null;
  function go(hash) { if (location.hash === "#" + hash) render(); else location.hash = hash; }
  function render() {
    const h = location.hash.slice(1) || "home", cut = h.indexOf("-");
    const name = cut < 0 ? h : h.slice(0, cut), arg = cut < 0 ? "" : h.slice(cut + 1);
    if (quiz && name !== "quiz") stopTimer();
    const r = routes[name] || routes.home;
    view.classList.remove("enter"); void view.offsetWidth;
    const out = r(arg);
    if (out === false) return;
    view.classList.add("enter");
    window.scrollTo({ top: 0 });
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.route === (r.tab || name)));
    $("#tabbar").classList.toggle("hide", name === "quiz");
    $("#backBtn").hidden = !r.back;
  }
  window.addEventListener("hashchange", render);
  document.querySelectorAll(".tab").forEach((t) => (t.onclick = () => go(t.dataset.route)));
  $("#backBtn").onclick = async () => {
    const [name] = location.hash.slice(1).split("-");
    if (name === "quiz" && quiz && !quiz.done) {
      stopTimer();
      if (!(await ask("Quitter la série ? Ta progression sera perdue.", "Quitter", "Continuer"))) { if (quiz.mode === "exam") drawQuestion(); return; }
      quiz = null; go("train"); return;
    }
    go(name === "lesson" ? "course" : "home");
  };
  const setTitle = (t) => ($("#pageTitle").textContent = t);

  // ---------- Calculs de progression ----------
  function themeStats(t) {
    const qs = QUESTIONS.filter((q) => q.t === t);
    let seen = 0, ok = 0;
    qs.forEach((q) => { const s = stats.q[q.id]; if (s) { seen++; if (s.last) ok++; } });
    return { total: qs.length, seen, ok, pct: qs.length ? Math.round((ok / qs.length) * 100) : 0 };
  }
  const wrongIds = () => Object.keys(stats.q).filter((id) => stats.q[id] && !stats.q[id].last).map(Number);
  function globalMastery() {
    const ok = QUESTIONS.filter((q) => stats.q[q.id] && stats.q[q.id].last).length;
    return Math.round((ok / QUESTIONS.length) * 100);
  }

  // =====================================================
  //  ACCUEIL
  // =====================================================
  routes.home = function () {
    setTitle("Code Permis");
    const last = stats.exams[stats.exams.length - 1];
    view.innerHTML = `
      <section class="hero">
        <div class="sun"></div><div class="cloud c1"></div><div class="cloud c2"></div>
        <div class="hills"></div><div class="hills h2"></div>
        <svg class="post" viewBox="0 0 40 80"><rect x="18" y="30" width="4" height="50" fill="#94a3b8"/><path d="M20 2 L38 34 H2Z" fill="#fff" stroke="#d62828" stroke-width="4"/><rect x="18" y="12" width="4" height="12" fill="#111"/><circle cx="20" cy="28" r="2" fill="#111"/></svg>
        <div class="road"></div>
        <svg class="car" viewBox="0 0 120 50"><path d="M8 34 Q8 24 20 22 L38 10 Q44 6 54 6 H74 Q84 6 90 14 L100 22 Q114 24 114 34 V38 H8Z" fill="#fbbf24"/><path d="M42 12 H58 V22 H30Z M64 12 H76 Q82 12 86 18 L90 22 H64Z" fill="#bae6fd"/><rect x="106" y="27" width="8" height="5" rx="2" fill="#fef9c3"/><g class="wheel"><circle cx="32" cy="38" r="9" fill="#111"/><circle cx="32" cy="38" r="4" fill="#cbd5e1"/><rect x="31" y="30" width="2" height="16" fill="#475569"/></g><g class="wheel"><circle cx="90" cy="38" r="9" fill="#111"/><circle cx="90" cy="38" r="4" fill="#cbd5e1"/><rect x="89" y="30" width="2" height="16" fill="#475569"/></g></svg>
        <div class="title"><b>Prêt pour ton code ?</b><span>${QUESTIONS.length} questions · 10 thèmes · cours complets</span></div>
      </section>

      <h3 class="section-title">S'entraîner</h3>
      <div class="grid2">
        <button class="action big" data-go="exam"><div class="ico">⏱️</div><div><b>Examen blanc</b><br><small>40 questions · 20 s chacune · 35/40 pour réussir</small></div><span class="arrow">›</span></button>
        <button class="action" data-go="quick"><div class="ico" style="background:#3b82f622">⚡</div><b>Série rapide</b><small>10 questions avec explication immédiate</small></button>
        <button class="action" data-go="train"><div class="ico" style="background:#a855f722">🎯</div><b>Par thème</b><small>Révise un des 10 thèmes officiels</small></button>
        <button class="action" data-go="errors"><div class="ico" style="background:#ef444422">🔁</div><b>Mes erreurs</b><small>${wrongIds().length} question(s) à revoir</small></button>
        <button class="action" data-go="course"><div class="ico" style="background:#22c55e22">📚</div><b>Cours</b><small>Fiches, chiffres clés, l'examen</small></button>
      </div>

      <h3 class="section-title">Ta progression</h3>
      <div class="card">
        <div class="stat-row">
          <div class="stat"><b data-count="${globalMastery()}">0</b><small>% maîtrisé</small></div>
          <div class="stat"><b data-count="${stats.exams.length}">0</b><small>examens blancs</small></div>
          <div class="stat"><b data-count="${stats.best}">0</b><small>meilleur /40</small></div>
        </div>
        ${last ? `<p style="margin:12px 0 0;color:var(--muted);font-size:.9rem">Dernier examen : <b style="color:${last.score >= PASS ? "var(--ok)" : "var(--ko)"}">${last.score}/40</b> ${last.score >= PASS ? "✅" : "— encore un effort !"}</p>` : ""}
      </div>

      <h3 class="section-title">Le savais-tu ?</h3>
      <div class="card tl-card">
        <div class="tl"><i class="r"></i><i class="o"></i><i class="v"></i></div>
        <p>${tipOfTheDay()}</p>
      </div>`;
    view.querySelectorAll("[data-count]").forEach((el) => countUp(el, +el.dataset.count));
    view.querySelectorAll("[data-go]").forEach((b) => (b.onclick = () => {
      const g = b.dataset.go;
      if (g === "exam") startQuiz("exam");
      else if (g === "quick") startQuiz("train", shuffle(QUESTIONS).slice(0, 10), "Série rapide");
      else if (g === "errors") startErrors();
      else go(g);
    }));
  };

  const TIPS = [
    "<b>Feu orange fixe</b>Il impose l'arrêt, comme le rouge, sauf si s'arrêter serait dangereux.",
    "<b>Distance d'arrêt</b>À 50 km/h sur sol sec : 15 m de réaction + 25 m de freinage ≈ 40 m.",
    "<b>Jeune conducteur</b>En probatoire : 0,2 g/l d'alcool maximum, soit zéro verre en pratique.",
    "<b>2 secondes</b>C'est l'écart minimum à garder avec le véhicule devant toi.",
    "<b>Ne jamais retirer</b>le casque d'un motard blessé : risque de lésion des cervicales.",
    "<b>Brouillard</b>Visibilité inférieure à 50 m : 50 km/h maximum, même sur autoroute.",
    "<b>Gilet jaune</b>On l'enfile AVANT de sortir du véhicule en cas de panne.",
  ];
  const tipOfTheDay = () => TIPS[new Date().getDate() % TIPS.length];

  // =====================================================
  //  CHOIX DU MODE / THÈMES
  // =====================================================
  routes.train = function () {
    setTitle("QCM");
    view.innerHTML = `
      <div class="grid2">
        <button class="action big" id="goExam"><div class="ico">⏱️</div><div><b>Examen blanc</b><br><small>Conditions réelles · correction détaillée à la fin</small></div><span class="arrow">›</span></button>
      </div>
      <h3 class="section-title">Révision par thème · explication après chaque question</h3>
      <div class="theme-list">
        <button class="theme-item" data-t="ALL"><div class="badge" style="background:#fbbf2422">🎲</div><div class="meta"><b>Tous les thèmes</b><small>20 questions au hasard</small></div><span>›</span></button>
        ${Object.entries(THEMES).map(([k, th]) => { const s = themeStats(k); return `
          <button class="theme-item" data-t="${k}">
            <div class="badge" style="background:${th.color}22">${th.icon}</div>
            <div class="meta"><b>${th.name}</b><small>${s.total} questions · ${s.pct}% réussi</small><div class="bar"><i data-w="${s.pct}"></i></div></div><span>›</span>
          </button>`; }).join("")}
      </div>`;
    requestAnimationFrame(() => setTimeout(() => view.querySelectorAll(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%")), 60));
    $("#goExam").onclick = () => startQuiz("exam");
    view.querySelectorAll("[data-t]").forEach((b) => (b.onclick = () => {
      const t = b.dataset.t;
      if (t === "ALL") startQuiz("train", shuffle(QUESTIONS).slice(0, 20), "Tous les thèmes");
      else startQuiz("train", shuffle(QUESTIONS.filter((q) => q.t === t)), THEMES[t].name);
    }));
  };

  function startErrors() {
    const ids = wrongIds();
    if (!ids.length) { toast("Aucune erreur à revoir pour l'instant 🎉"); return; }
    startQuiz("train", shuffle(ids.map((id) => QUESTIONS[id])), "Mes erreurs");
  }

  function buildExam() {
    // Au moins 2 questions par thème, puis complété au hasard
    const picked = [];
    Object.keys(THEMES).forEach((t) => picked.push(...shuffle(QUESTIONS.filter((q) => q.t === t)).slice(0, 2)));
    const rest = shuffle(QUESTIONS.filter((q) => !picked.includes(q)));
    return shuffle(picked.concat(rest.slice(0, EXAM_SIZE - picked.length)));
  }

  // =====================================================
  //  MOTEUR DE QUIZ
  // =====================================================
  function startQuiz(mode, list, label) {
    if (mode === "exam") { list = buildExam(); label = "Examen blanc"; }
    quiz = {
      mode, label, list,
      i: 0, results: [], sel: [], revealed: false, done: false,
      orders: list.map((q) => shuffle(q.c.map((_, k) => k))),
    };
    go("quiz");
  }

  let timerId = null, timeLeft = 0;
  function stopTimer() { clearInterval(timerId); timerId = null; }

  routes.quiz = function () {
    if (!quiz) { go("home"); return false; }
    if (quiz.done) { location.replace("#train"); return false; }
    setTitle(quiz.label);
    drawQuestion();
  };
  routes.quiz.back = true; routes.quiz.tab = "train";

  function mediaHTML(q) {
    if (!q.m) return "";
    if (q.m.sign) return `<div class="media"><div class="sign-wrap">${Signs.get(q.m.sign)}</div></div>`;
    if (q.m.scene) return `<div class="media">${Signs.scene(q.m.scene)}</div>`;
    return "";
  }

  function drawQuestion() {
    const q = quiz.list[quiz.i], order = quiz.orders[quiz.i], n = quiz.list.length, exam = quiz.mode === "exam";
    quiz.sel = []; quiz.revealed = false;
    const pct = (quiz.i / n) * 100;
    view.innerHTML = `
      <div class="quiz-head">
        <div class="progress"><div class="bar" style="height:8px"><i style="width:${Math.max(0, quiz.i - 1) / n * 100}%"></i></div></div>
        <span class="count">${quiz.i + 1}/${n}</span>
        ${exam ? `<div class="timer" id="timer"><svg viewBox="0 0 48 48"><circle class="bg" cx="24" cy="24" r="20"/><circle class="fg" cx="24" cy="24" r="20" stroke-dasharray="125.7" stroke-dashoffset="0"/></svg><span>${EXAM_TIME}</span></div>` : ""}
      </div>
      <div class="qcard">
        ${mediaHTML(q)}
        <span class="theme-tag">${THEMES[q.t].icon} ${THEMES[q.t].name}</span>
        <p class="question">${esc(q.q)}</p>
        <p class="hint">Une ou plusieurs bonnes réponses possibles</p>
        <div class="choices">
          ${order.map((k, pos) => `<button class="choice" data-k="${k}"><span class="letter">${LETTERS[pos]}</span><span>${esc(q.c[k])}</span></button>`).join("")}
        </div>
        <div id="explainBox"></div>
        <div class="btn-row"><button class="btn" id="mainBtn" disabled>Valider</button></div>
      </div>`;
    // Animation de la barre
    setTimeout(() => { const b = view.querySelector(".progress .bar i"); if (b) b.style.width = pct + "%"; }, 40);

    view.querySelectorAll(".choice").forEach((b) => (b.onclick = () => {
      if (quiz.revealed) return;
      const k = +b.dataset.k, idx = quiz.sel.indexOf(k);
      if (idx >= 0) quiz.sel.splice(idx, 1); else quiz.sel.push(k);
      b.classList.toggle("sel");
      $("#mainBtn").disabled = quiz.sel.length === 0;
      vibrate(8);
    }));
    $("#mainBtn").onclick = () => (quiz.revealed ? next() : validate());

    if (exam) {
      stopTimer(); timeLeft = EXAM_TIME;
      const fg = view.querySelector(".timer .fg"), lbl = view.querySelector(".timer span"), box = $("#timer");
      timerId = setInterval(() => {
        timeLeft--;
        lbl.textContent = Math.max(0, timeLeft);
        fg.style.strokeDashoffset = 125.7 * (1 - timeLeft / EXAM_TIME);
        if (timeLeft <= 5) box.classList.add("low");
        if (timeLeft <= 0) { stopTimer(); validate(true); }
      }, 1000);
    }
  }

  function record(q, ok) {
    const s = stats.q[q.id] || { seen: 0, ok: 0, last: false };
    s.seen++; if (ok) s.ok++; s.last = ok;
    stats.q[q.id] = s;
  }

  function validate(timeout) {
    const q = quiz.list[quiz.i], ok = sameSet(quiz.sel, q.a);
    quiz.results.push({ id: q.id, sel: quiz.sel.slice(), ok, timeout: !!timeout && quiz.sel.length === 0 });
    record(q, ok); saveStats();

    if (quiz.mode === "exam") { stopTimer(); next(); return; }

    quiz.revealed = true;
    view.querySelectorAll(".choice").forEach((b) => {
      const k = +b.dataset.k, good = q.a.includes(k), chosen = quiz.sel.includes(k);
      b.classList.remove("sel"); b.disabled = true;
      if (good && chosen) b.classList.add("right");
      else if (!good && chosen) b.classList.add("wrong");
      else if (good && !chosen) b.classList.add("right", "missed");
    });
    const goodLetters = quiz.orders[quiz.i].map((k, pos) => (q.a.includes(k) ? LETTERS[pos] : null)).filter(Boolean).join(", ");
    $("#explainBox").innerHTML = `
      <div class="explain ${ok ? "ok" : "ko"}">
        <h4>${ok ? "✅ Bonne réponse !" : "❌ Ce n'est pas ça"}</h4>
        <p>${esc(q.e)}</p>
        ${ok ? "" : `<p class="goodans">Bonne(s) réponse(s) : <b>${goodLetters}</b></p>`}
      </div>`;
    if (ok) { vibrate(20); stats.streak++; if (stats.streak % 5 === 0) { confetti(40); toast(`🔥 ${stats.streak} bonnes réponses d'affilée !`); } }
    else { vibrate([40, 40, 40]); stats.streak = 0; }
    saveStats();
    const btn = $("#mainBtn");
    btn.disabled = false;
    btn.textContent = quiz.i + 1 < quiz.list.length ? "Question suivante →" : "Voir mon résultat";
    $("#explainBox").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function next() {
    const card = view.querySelector(".qcard");
    card.classList.add("out");
    setTimeout(() => {
      quiz.i++;
      if (quiz.i >= quiz.list.length) finish();
      else { drawQuestion(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    }, 220);
  }

  function finish() {
    quiz.done = true; stopTimer();
    const score = quiz.results.filter((r) => r.ok).length;
    if (quiz.mode === "exam") {
      stats.exams.push({ d: Date.now(), score });
      if (stats.exams.length > 50) stats.exams.shift();
      stats.best = Math.max(stats.best, score);
      saveStats();
    }
    location.replace("#result");
  }

  // =====================================================
  //  RÉSULTAT + CORRECTION
  // =====================================================
  routes.result = function () {
    if (!quiz || !quiz.done) { go("home"); return false; }
    setTitle("Résultat");
    const n = quiz.list.length, score = quiz.results.filter((r) => r.ok).length;
    const exam = quiz.mode === "exam";
    const passed = exam ? score >= PASS : score / n >= 0.875;
    const color = passed ? "var(--ok)" : score / n >= 0.7 ? "var(--accent)" : "var(--ko)";
    const C = 2 * Math.PI * 80;

    // Score par thème
    const byTheme = {};
    quiz.results.forEach((r) => { const t = QUESTIONS[r.id].t; byTheme[t] = byTheme[t] || { ok: 0, n: 0 }; byTheme[t].n++; if (r.ok) byTheme[t].ok++; });

    view.innerHTML = `
      <div class="card result">
        <div class="gauge"><svg viewBox="0 0 190 190"><circle class="bg" cx="95" cy="95" r="80"/><circle class="fg" id="gaugeFg" cx="95" cy="95" r="80" stroke="${color}" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>
          <div class="val"><b id="scoreNum">0</b><small>sur ${n}</small></div></div>
        <div class="verdict ${passed ? "ok" : "ko"}">${exam ? (passed ? "Examen réussi ! 🎉" : "Pas encore…") : (passed ? "Excellent ! 🎉" : "Continue de t'entraîner 💪")}</div>
        <p style="color:var(--muted);margin:4px 0 0">${exam ? `Il faut ${PASS}/40 minimum. ${passed ? "Tu es dans les clous, garde ce niveau !" : `Il te manque ${PASS - score} bonne(s) réponse(s).`}` : `${n - score} erreur(s) sur ${n} questions.`}</p>
        <div class="btn-row"><button class="btn" id="again">Recommencer</button><button class="btn ghost" id="homeBtn">Accueil</button></div>
      </div>

      <h3 class="section-title">Résultat par thème</h3>
      <div class="card">${Object.entries(byTheme).map(([t, s]) => `
        <div style="margin:6px 0 12px"><div style="display:flex;justify-content:space-between;font-size:.9rem"><span>${THEMES[t].icon} ${THEMES[t].name}</span><b>${s.ok}/${s.n}</b></div>
        <div class="bar"><i data-w="${Math.round((s.ok / s.n) * 100)}"></i></div></div>`).join("")}
      </div>

      <h3 class="section-title">Correction détaillée</h3>
      <div class="card">
        <div class="filter" style="margin-bottom:6px"><button class="on" data-f="all">Toutes</button><button data-f="ko">Erreurs (${n - score})</button></div>
        <div id="reviewList">${quiz.results.map((r, i) => reviewItem(r, i)).join("")}</div>
      </div>`;

    setTimeout(() => {
      $("#gaugeFg").style.strokeDashoffset = C * (1 - score / n);
      countUp($("#scoreNum"), score, 1500);
      view.querySelectorAll(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%"));
      if (passed) setTimeout(() => confetti(), 900);
    }, 150);

    $("#again").onclick = () => {
      if (exam) startQuiz("exam");
      else startQuiz("train", shuffle(quiz.list), quiz.label);
    };
    $("#homeBtn").onclick = () => go("home");
    view.querySelectorAll(".filter button").forEach((b) => (b.onclick = () => {
      view.querySelectorAll(".filter button").forEach((x) => x.classList.toggle("on", x === b));
      view.querySelectorAll(".review-item").forEach((it) => (it.style.display = b.dataset.f === "ko" && it.dataset.ok === "1" ? "none" : ""));
    }));
  };
  routes.result.tab = "train";

  function reviewItem(r, i) {
    const q = QUESTIONS[r.id], order = quiz.orders[i];
    return `
      <details class="review-item card" data-ok="${r.ok ? 1 : 0}" style="box-shadow:none;margin-top:10px">
        <summary><span class="dot ${r.ok ? "ok" : "ko"}">${i + 1}</span><span>${esc(q.q)}${r.timeout ? ' <span class="pill ko">temps écoulé</span>' : ""}</span></summary>
        <div class="body">
          ${q.m && q.m.sign ? `<div style="width:80px;margin:6px 0">${Signs.get(q.m.sign)}</div>` : ""}
          <ul>${order.map((k, pos) => {
            const good = q.a.includes(k), chosen = r.sel.includes(k);
            return `<li class="${good ? "r" : chosen ? "w" : ""}">${LETTERS[pos]}. ${esc(q.c[k])}${chosen ? " ← ta réponse" : ""}</li>`;
          }).join("")}</ul>
          <div class="tip">${esc(q.e)}</div>
        </div>
      </details>`;
  }

  // =====================================================
  //  COURS
  // =====================================================
  routes.course = function () {
    setTitle("Cours");
    view.innerHTML = `
      <div class="card" style="background:linear-gradient(135deg,#1d4ed8,#7c3aed);color:#fff;border:0">
        <b style="font-size:1.1rem">Tout pour réussir ton code</b>
        <p style="margin:4px 0 0;opacity:.9;font-size:.9rem">Lis une fiche, puis teste-toi sur le thème avec le bouton en bas de chaque cours.</p>
      </div>
      <h3 class="section-title">Fiches</h3>
      <div class="theme-list">
        ${COURSE.map((c) => {
          const th = THEMES[c.id];
          return `<button class="theme-item" data-c="${c.id}"><div class="badge" style="background:${th ? th.color : "#fbbf24"}22">${c.icon}</div><div class="meta"><b>${c.title}</b><small>${c.intro}</small></div><span>›</span></button>`;
        }).join("")}
      </div>`;
    view.querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => go("lesson-" + b.dataset.c)));
  };

  routes.lesson = function (id) {
    const c = COURSE.find((x) => x.id === id);
    if (!c) { go("course"); return false; }
    setTitle(c.title);
    const hasQ = !!THEMES[id];
    view.innerHTML = `
      <div class="lesson">
        <h2>${c.icon} ${c.title}</h2><p class="intro">${c.intro}</p>
        ${c.parts.map((p, i) => `<details class="acc" ${i === 0 ? "open" : ""}><summary>${p.h}</summary><div class="acc-body">${p.html}</div></details>`).join("")}
      </div>
      ${hasQ ? `<button class="btn" id="testTheme" style="margin-top:8px">🎯 Me tester sur ce thème</button>` : `<button class="btn" id="testAll" style="margin-top:8px">⏱️ Lancer un examen blanc</button>`}`;
    if (hasQ) $("#testTheme").onclick = () => startQuiz("train", shuffle(QUESTIONS.filter((q) => q.t === id)), THEMES[id].name);
    else $("#testAll").onclick = () => startQuiz("exam");
  };
  routes.lesson.back = true; routes.lesson.tab = "course";

  // =====================================================
  //  PANNEAUX
  // =====================================================
  routes.signs = function () {
    setTitle("Panneaux");
    const cats = ["Tous", ...new Set(Object.values(Signs.all).map((s) => s.cat))];
    view.innerHTML = `
      <p style="margin:0 0 10px;color:var(--muted);font-size:.9rem">Touche un panneau pour le retourner et lire sa signification.</p>
      <div class="filter">${cats.map((c, i) => `<button class="${i === 0 ? "on" : ""}" data-cat="${c}">${c}</button>`).join("")}</div>
      <div class="sign-grid" id="signGrid"></div>`;
    const grid = $("#signGrid");
    const draw = (cat) => {
      grid.innerHTML = Object.entries(Signs.all).filter(([, s]) => cat === "Tous" || s.cat === cat).map(([id, s], i) => `
        <div class="sign-card" style="animation:rise .4s ${i * 0.03}s both"><div class="inner">
          <div class="front">${Signs.get(id)}<span>${s.name}</span></div>
          <div class="back"><b>${s.name}</b><span class="pill">${s.cat}</span><span>${s.desc}</span></div>
        </div></div>`).join("");
      grid.querySelectorAll(".sign-card").forEach((c) => (c.onclick = () => c.classList.toggle("flip")));
    };
    draw("Tous");
    view.querySelectorAll("[data-cat]").forEach((b) => (b.onclick = () => {
      view.querySelectorAll("[data-cat]").forEach((x) => x.classList.toggle("on", x === b));
      draw(b.dataset.cat);
    }));
  };

  // =====================================================
  //  STATISTIQUES
  // =====================================================
  routes.stats = function () {
    setTitle("Progrès");
    const ex = stats.exams.slice(-12);
    const seen = Object.keys(stats.q).length;
    const avg = ex.length ? Math.round(ex.reduce((a, b) => a + b.score, 0) / ex.length) : 0;
    view.innerHTML = `
      <div class="stat-row">
        <div class="stat"><b data-count="${seen}">0</b><small>questions vues / ${QUESTIONS.length}</small></div>
        <div class="stat"><b data-count="${globalMastery()}">0</b><small>% maîtrisé</small></div>
        <div class="stat"><b data-count="${avg}">0</b><small>moyenne /40</small></div>
      </div>

      <h3 class="section-title">Derniers examens blancs</h3>
      <div class="card">
        ${ex.length ? `<div class="chart" style="position:relative">
          <div style="position:absolute;left:0;right:0;bottom:${22 + (PASS / 40) * 110}px;border-top:2px dashed var(--ok);opacity:.6"></div>
          ${ex.map((e) => `<div class="col"><i data-h="${(e.score / 40) * 110}" style="background:${e.score >= PASS ? "var(--ok)" : "var(--ko)"}"></i><small>${e.score}</small></div>`).join("")}
        </div><p style="font-size:.8rem;color:var(--muted);margin:8px 0 0">Ligne verte : seuil de réussite (35/40)</p>`
        : `<div class="empty"><span class="big">📊</span>Passe ton premier examen blanc pour voir ta courbe.</div>`}
      </div>

      <h3 class="section-title">Maîtrise par thème</h3>
      <div class="card">${Object.entries(THEMES).map(([k, th]) => { const s = themeStats(k); return `
        <div style="margin:6px 0 12px"><div style="display:flex;justify-content:space-between;font-size:.9rem"><span>${th.icon} ${th.name}</span><b>${s.pct}%</b></div>
        <div class="bar"><i data-w="${s.pct}"></i></div></div>`; }).join("")}
      </div>

      <div class="btn-row"><button class="btn ghost" id="resetBtn">Réinitialiser ma progression</button></div>`;
    view.querySelectorAll("[data-count]").forEach((el) => countUp(el, +el.dataset.count));
    setTimeout(() => {
      view.querySelectorAll(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%"));
      view.querySelectorAll(".chart i").forEach((i) => (i.style.height = i.dataset.h + "px"));
    }, 80);
    $("#resetBtn").onclick = async () => {
      if (!(await ask("Effacer toute ta progression ?", "Effacer"))) return;
      stats = { q: {}, exams: [], streak: 0, best: 0 }; saveStats(); toast("Progression réinitialisée"); render();
    };
  };

  // ---------- Démarrage ----------
  render();

  // ---------- Service worker (mode hors ligne) ----------
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();

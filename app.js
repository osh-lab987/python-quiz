(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const RECORD_KEY = "pyquiz_records_v1";
  // 한 번에 출제할 문제 수 (config.js의 QUESTIONS_PER_QUIZ, 없으면 20)
  const PER_QUIZ = (typeof QUESTIONS_PER_QUIZ === "number" && QUESTIONS_PER_QUIZ > 0) ? QUESTIONS_PER_QUIZ : 20;

  const state = {
    name: "", unitId: null, unitTitle: "", questions: [], idx: 0,
    score: 0, streak: 0, bestStreak: 0, correct: 0, wrong: [],
    answered: false, hintUsed: false, selected: null
  };

  /* ---------------- 유틸 ---------------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // 간단한 파이썬 문법 색칠
  function highlight(code) {
    const re = /(#.*$)|(f?"(?:[^"\\\n]|\\.)*"|f?'(?:[^'\\\n]|\\.)*')|\b(def|return|if|elif|else|for|while|in|not|and|or|break|continue|True|False|None|pass|import|from)\b|\b(print|len|input|int|str|float|range|type|list|max|min|sum|bool|dict|abs|round)\b(?=\()|\b(\d+(?:\.\d+)?)\b/gm;
    let out = "", last = 0, m;
    while ((m = re.exec(code))) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "cm" : m[2] ? "st" : m[3] ? "kw" : m[4] ? "bi" : "nu";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  const norm = (s) => String(s).trim().replace(/\s+/g, " ");

  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 1800);
  }

  function shake(el) {
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
  }

  function showScreen(id) {
    $$(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
    window.scrollTo(0, 0);
  }

  /* ---------------- 효과음 ---------------- */
  let soundOn = localStorage.getItem("pyquiz_sound") !== "off";
  let audioCtx = null;
  function beep(kind) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const notes = { ok: [523, 659, 784], no: [311, 233], win: [523, 659, 784, 1047, 1319] }[kind];
      notes.forEach((f, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = kind === "no" ? "square" : "triangle";
        o.frequency.value = f;
        const t = audioCtx.currentTime + i * 0.1;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === "no" ? 0.06 : 0.18, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        o.connect(g).connect(audioCtx.destination);
        o.start(t);
        o.stop(t + 0.22);
      });
    } catch (e) { /* 무시 */ }
  }
  function updateSoundBtn() { $("#sound-toggle").textContent = soundOn ? "🔊" : "🔇"; }

  function confetti() {
    const items = ["🎉", "⭐", "🐍", "✨", "🎊", "💯"];
    for (let i = 0; i < 40; i++) {
      const d = document.createElement("div");
      d.className = "confetti";
      d.textContent = items[i % items.length];
      d.style.left = Math.random() * 100 + "vw";
      d.style.animationDuration = 2 + Math.random() * 2 + "s";
      d.style.animationDelay = Math.random() * 0.8 + "s";
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 5000);
    }
  }

  /* ---------------- 홈 ---------------- */
  function buildHome() {
    const grid = $("#unit-grid");
    grid.innerHTML = "";
    QUIZ_DATA.forEach((u, i) => {
      const b = document.createElement("button");
      b.className = "unit-card";
      b.style.setProperty("--c", u.color);
      b.innerHTML = `<div class="unit-emoji">${u.emoji}</div>
        <div class="unit-num">${i + 1}단원</div>
        <div class="unit-title">${esc(u.title)}</div>
        <div class="unit-count">${u.questions.length}문제 중 랜덤 ${Math.min(PER_QUIZ, u.questions.length)}문제 · 최고 ${bestOf(u.id)}</div>`;
      b.onclick = () => start(u.id);
      grid.appendChild(b);
    });
    const total = Math.min(PER_QUIZ, QUIZ_DATA.reduce((n, u) => n + u.questions.length, 0));
    const all = document.createElement("button");
    all.className = "unit-card all";
    all.style.setProperty("--c", "#ff4d6d");
    all.innerHTML = `<div class="unit-emoji">🏆</div>
      <div class="unit-num">종합</div>
      <div class="unit-title">종합 도전!</div>
      <div class="unit-count">전 단원 랜덤 ${total}문제 · 최고 ${bestOf("all")}</div>`;
    all.onclick = () => start("all");
    grid.appendChild(all);

    $("#name-input").value = localStorage.getItem("pyquiz_last_name") || "";
  }

  function bestOf(unitId) {
    const name = ($("#name-input").value || localStorage.getItem("pyquiz_last_name") || "").trim();
    const mine = loadRecords().filter((r) => r.unitId === unitId && (!name || r.name === name));
    if (!mine.length) return "-";
    return Math.max(...mine.map((r) => r.score)) + "점";
  }

  /* ---------------- 퀴즈 시작 ---------------- */
  function start(unitId) {
    const name = $("#name-input").value.trim();
    if (!name) {
      $("#name-input").focus();
      shake($(".name-card"));
      toast("이름을 먼저 입력해 주세요! ✏️");
      return;
    }
    localStorage.setItem("pyquiz_last_name", name);
    const doShuffle = $("#shuffle-check").checked;

    // label: "단원번호-문제번호" (예: 2-5) → 선생님이 어떤 문제를 많이 틀렸는지 확인용
    const withInfo = (u) => {
      const ui = QUIZ_DATA.indexOf(u) + 1;
      return u.questions.map((q, i) => ({ ...q, unitTitle: u.title, label: `${ui}-${i + 1}`, _order: ui * 1000 + i }));
    };
    let qs = [], title;
    if (unitId === "all") {
      // 종합 도전: 단원마다 고르게 뽑은 뒤 섞어서 PER_QUIZ개
      title = "종합 도전";
      const per = Math.ceil(PER_QUIZ / QUIZ_DATA.length);
      QUIZ_DATA.forEach((u) => {
        qs.push(...shuffle(withInfo(u)).slice(0, per));
      });
      qs = shuffle(qs).slice(0, PER_QUIZ);
    } else {
      // 단원 도전: 문제 은행에서 랜덤으로 PER_QUIZ개
      const u = QUIZ_DATA.find((x) => x.id === unitId);
      title = u.title;
      qs = shuffle(withInfo(u)).slice(0, PER_QUIZ);
      if (!doShuffle) qs.sort((a, b) => a._order - b._order); // 섞기 끔: 뽑힌 문제를 원래 순서대로
    }
    qs.forEach((q) => {
      if (q.type === "mc") {
        let ch = q.choices.map((t, i) => ({ text: t, correct: i === q.answer }));
        if (doShuffle || unitId === "all") ch = shuffle(ch);
        q._choices = ch;
      }
    });

    Object.assign(state, {
      name, unitId, unitTitle: title, questions: qs, idx: 0,
      score: 0, streak: 0, bestStreak: 0, correct: 0, wrong: []
    });
    $("#player-name").textContent = name;
    updateStats();
    showScreen("screen-quiz");
    renderQuestion();
  }

  function updateStats() {
    $("#score").textContent = state.score;
    $("#combo").textContent = state.streak;
    $("#combo-box").classList.toggle("hot", state.streak >= 2);
  }

  /* ---------------- 문제 표시 ---------------- */
  function renderQuestion() {
    const q = state.questions[state.idx];
    const total = state.questions.length;
    state.answered = false;
    state.hintUsed = false;
    state.selected = null;

    $("#q-progress-text").textContent = `${state.idx + 1} / ${total}`;
    $("#progress-fill").style.width = `${(state.idx / total) * 100}%`;
    $("#q-unit").textContent = q.unitTitle;
    $("#q-type").textContent = q.type === "mc" ? "객관식" : "주관식 (실행 결과 쓰기)";
    $("#q-text").textContent = `Q${state.idx + 1}. ${q.q}`;

    const codeBox = $("#q-code");
    if (q.code) {
      codeBox.style.display = "";
      codeBox.querySelector("code").innerHTML = highlight(q.code);
    } else {
      codeBox.style.display = "none";
    }

    const choices = $("#choices");
    const shortBox = $("#short-box");
    choices.innerHTML = "";
    shortBox.className = "short-box";

    if (q.type === "mc") {
      choices.style.display = "";
      shortBox.style.display = "none";
      q._choices.forEach((c, i) => {
        const b = document.createElement("button");
        b.className = "choice" + (q.mono ? " mono" : "");
        b.innerHTML = `<span class="num">${i + 1}</span><span class="txt">${esc(c.text)}</span>`;
        b.onclick = () => selectChoice(i);
        choices.appendChild(b);
      });
    } else {
      choices.style.display = "none";
      shortBox.style.display = "";
      const inp = $("#short-input");
      inp.value = "";
      inp.disabled = false;
      setTimeout(() => inp.focus(), 50);
    }

    $("#hint-box").className = "hint-box";
    $("#feedback").className = "feedback";
    $("#btn-hint").style.display = q.hint ? "" : "none";
    $("#btn-hint").disabled = false;
    $("#btn-submit").style.display = "";
    $("#btn-next").style.display = "none";
    $("#btn-next").textContent = state.idx === total - 1 ? "결과 보기 🏁" : "다음 문제 ➜";
  }

  function selectChoice(i) {
    if (state.answered) return;
    state.selected = i;
    $$("#choices .choice").forEach((b, j) => b.classList.toggle("selected", i === j));
  }

  function showHint() {
    const q = state.questions[state.idx];
    if (state.answered || !q.hint) return;
    state.hintUsed = true;
    const box = $("#hint-box");
    box.innerHTML = `💡 <b>힌트:</b> ${esc(q.hint)}`;
    box.className = "hint-box show";
    $("#btn-hint").disabled = true;
  }

  /* ---------------- 채점 ---------------- */
  function submit() {
    if (state.answered) return;
    const q = state.questions[state.idx];
    let ok, yourAnswer, rightAnswer;

    if (q.type === "mc") {
      if (state.selected === null) {
        shake($("#question-card"));
        toast("보기를 골라 주세요!");
        return;
      }
      ok = q._choices[state.selected].correct;
      yourAnswer = q._choices[state.selected].text;
      rightAnswer = q._choices.find((c) => c.correct).text;
      $$("#choices .choice").forEach((b, j) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (q._choices[j].correct) b.classList.add("correct");
        else if (j === state.selected) b.classList.add("wrong");
      });
    } else {
      const inp = $("#short-input");
      const v = inp.value;
      if (!v.trim()) {
        shake($("#question-card"));
        toast("답을 입력해 주세요!");
        inp.focus();
        return;
      }
      ok = q.answer.some((a) => norm(a) === norm(v));
      yourAnswer = v.trim();
      rightAnswer = q.answer[0];
      inp.disabled = true;
      $("#short-box").classList.add(ok ? "correct" : "wrong");
    }

    state.answered = true;
    let gained = 0;
    if (ok) {
      state.streak++;
      state.correct++;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      gained = state.hintUsed ? 5 : 10 + Math.min(state.streak - 1, 5) * 2;
      state.score += gained;
      beep("ok");
    } else {
      state.streak = 0;
      state.wrong.push({ q, yourAnswer, rightAnswer });
      beep("no");
    }
    updateStats();

    const fb = $("#feedback");
    const praise = ["정답! 🎉", "완벽해요! 💯", "멋져요! ✨", "천재인가요? 🧠", "바로 그거예요! 👍"];
    if (ok) {
      const bonus = state.streak >= 2 && !state.hintUsed ? ` · 🔥 ${state.streak}콤보!` : "";
      fb.innerHTML = `<div class="fb-title">${praise[Math.floor(Math.random() * praise.length)]} +${gained}점${bonus}</div>
        <div>${esc(q.explain)}</div>`;
      fb.className = "feedback show ok";
    } else {
      fb.innerHTML = `<div class="fb-title">아쉬워요! 😢</div>
        <div>정답: <code>${esc(rightAnswer)}</code></div>
        <div style="margin-top:6px">${esc(q.explain)}</div>`;
      fb.className = "feedback show no";
    }

    $("#btn-submit").style.display = "none";
    $("#btn-hint").style.display = "none";
    $("#btn-next").style.display = "";
    $("#btn-next").focus();
  }

  function next() {
    if (!state.answered) return;
    if (state.idx < state.questions.length - 1) {
      state.idx++;
      renderQuestion();
    } else {
      finish();
    }
  }

  /* ---------------- 결과 ---------------- */
  function finish() {
    $("#progress-fill").style.width = "100%";
    const total = state.questions.length;
    const rate = Math.round((state.correct / total) * 100);
    const stars = rate >= 90 ? 3 : rate >= 70 ? 2 : rate >= 40 ? 1 : 0;

    $("#result-stars").innerHTML = [0, 1, 2].map((i) =>
      `<span class="${i < stars ? "" : "off"}">⭐</span>`).join("");
    const titles = ["다시 도전해 봐요! 💪", "좋은 출발이에요! 🌱", "아주 잘했어요! 🎈", "파이썬 마스터! 🏆"];
    const msgs = [
      "틀린 문제의 해설을 꼼꼼히 읽고 다시 도전해 보세요.",
      "기본기가 잡혀 가고 있어요. 틀린 문제를 복습해 볼까요?",
      "대단해요! 조금만 더 하면 만점이에요.",
      `${state.name} 님은 이 단원을 완벽하게 이해했어요!`
    ];
    $("#result-title").textContent = titles[stars];
    $("#result-msg").textContent = `[${state.unitTitle}] ${msgs[stars]}`;
    $("#r-score").textContent = state.score + "점";
    $("#r-correct").textContent = `${state.correct} / ${total}`;
    $("#r-rate").textContent = rate + "%";
    $("#r-combo").textContent = state.bestStreak + "🔥";

    const review = $("#review");
    if (!state.wrong.length) {
      review.innerHTML = `<div class="card perfect">🎊 틀린 문제가 하나도 없어요! 만점 축하해요! 🎊</div>`;
    } else {
      review.innerHTML = `<h2>📝 틀린 문제 다시 보기 (${state.wrong.length}개)</h2>` +
        state.wrong.map((w) => `
          <div class="card review-item">
            <div class="q">${esc(w.q.q)}</div>
            ${w.q.code ? `<pre class="code"><code>${highlight(w.q.code)}</code></pre>` : ""}
            <div class="ans">❌ 내 답: <code>${esc(w.yourAnswer)}</code></div>
            <div class="ans">✅ 정답: <code>${esc(w.rightAnswer)}</code></div>
            <div class="exp">💬 ${esc(w.q.explain)}</div>
          </div>`).join("");
    }

    const record = {
      name: state.name, unitId: state.unitId, unitTitle: state.unitTitle,
      score: state.score, correct: state.correct, total,
      bestStreak: state.bestStreak, date: new Date().toISOString()
    };
    saveRecord(record);
    sendResult({ ...record, wrongList: state.wrong.map((w) => w.q.label) });

    showScreen("screen-result");
    if (stars === 3) { beep("win"); confetti(); }
  }

  /* ---------------- 구글 시트로 결과 전송 ---------------- */
  function sendResult(data) {
    const url = (typeof RESULT_URL === "string" && RESULT_URL.trim()) || "";
    if (!url) return; // config.js에 주소가 없으면 전송하지 않음
    fetch(url, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    })
      .then(() => toast("선생님께 결과를 보냈어요! 📨"))
      .catch(() => toast("⚠️ 결과 전송 실패! 인터넷 연결을 확인하고 선생님께 알려 주세요."));
  }

  /* ---------------- 기록 ---------------- */
  function loadRecords() {
    try { return JSON.parse(localStorage.getItem(RECORD_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveRecord(r) {
    const all = loadRecords();
    all.push(r);
    localStorage.setItem(RECORD_KEY, JSON.stringify(all));
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getMonth() + 1}/${d.getDate()} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function buildFilter() {
    const sel = $("#record-filter");
    sel.innerHTML = `<option value="">전체 단원</option>` +
      QUIZ_DATA.map((u) => `<option value="${u.id}">${esc(u.title)}</option>`).join("") +
      `<option value="all">종합 도전</option>`;
  }

  function filteredRecords() {
    const f = $("#record-filter").value;
    return loadRecords()
      .filter((r) => !f || r.unitId === f)
      .sort((a, b) => b.score - a.score || new Date(a.date) - new Date(b.date));
  }

  function renderRecords() {
    const rows = filteredRecords();
    const medal = ["🥇", "🥈", "🥉"];
    $("#record-body").innerHTML = rows.length
      ? rows.map((r, i) => `<tr>
          <td>${medal[i] || i + 1}</td>
          <td>${esc(r.name)}</td>
          <td>${esc(r.unitTitle)}</td>
          <td><b>${r.score}</b></td>
          <td>${r.correct}/${r.total}</td>
          <td>${r.bestStreak}</td>
          <td>${fmtDate(r.date)}</td>
        </tr>`).join("")
      : `<tr><td colspan="7" class="empty">아직 기록이 없어요.</td></tr>`;
  }

  function downloadCSV() {
    const rows = filteredRecords();
    if (!rows.length) { toast("저장할 기록이 없어요."); return; }
    const q = (s) => `"${String(s).replace(/"/g, '""')}"`;
    const lines = [["이름", "단원", "점수", "맞힌 문제", "전체 문제", "정답률(%)", "최고 콤보", "날짜"].join(",")];
    rows.forEach((r) => lines.push([
      q(r.name), q(r.unitTitle), r.score, r.correct, r.total,
      Math.round((r.correct / r.total) * 100), r.bestStreak, q(new Date(r.date).toLocaleString("ko-KR"))
    ].join(",")));
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `파이썬퀴즈_기록_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  /* ---------------- 이벤트 ---------------- */
  $("#btn-submit").onclick = submit;
  $("#btn-next").onclick = next;
  $("#btn-hint").onclick = showHint;
  $("#btn-quit").onclick = () => {
    if (confirm("퀴즈를 그만할까요? 지금까지의 점수는 저장되지 않아요.")) { buildHome(); showScreen("screen-home"); }
  };
  $("#btn-retry").onclick = () => start(state.unitId);
  $("#btn-home").onclick = () => { buildHome(); showScreen("screen-home"); };
  $("#btn-records").onclick = () => { buildFilter(); renderRecords(); showScreen("screen-records"); };
  $("#btn-records-home").onclick = () => { buildHome(); showScreen("screen-home"); };
  $("#record-filter").onchange = renderRecords;
  $("#btn-csv").onclick = downloadCSV;
  $("#btn-clear").onclick = () => {
    if (confirm("정말 모든 기록을 삭제할까요? 되돌릴 수 없어요!")) {
      localStorage.removeItem(RECORD_KEY);
      renderRecords();
      toast("기록을 모두 삭제했어요.");
    }
  };
  $("#sound-toggle").onclick = () => {
    soundOn = !soundOn;
    localStorage.setItem("pyquiz_sound", soundOn ? "on" : "off");
    updateSoundBtn();
  };
  $("#name-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.target.blur(); toast("아래에서 도전할 단원을 골라요! 👇"); }
  });

  document.addEventListener("keydown", (e) => {
    if (!$("#screen-quiz").classList.contains("active")) return;
    const q = state.questions[state.idx];
    if (e.key === "Enter") {
      e.preventDefault();
      if (state.answered) next(); else submit();
    } else if (q && q.type === "mc" && !state.answered && /^[1-9]$/.test(e.key)) {
      const i = Number(e.key) - 1;
      if (i < q._choices.length) selectChoice(i);
    }
  });

  updateSoundBtn();
  buildHome();
})();

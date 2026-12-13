/* 우리 사업장 바로알기 — 화면 동작
 * 주소별 화면 그리기(라우터), 사전진단·결과, 표준서식 작성, 홈 소개영상, 공유·인쇄를 담당합니다.
 * 문구와 규칙은 data.js, 판정 로직은 engine.js, 정적 화면 본문은 index.html의 <template>에 있습니다.
 * 외부 라이브러리 없이 동작하며, 서버로 보내는 데이터는 없습니다.
 */
(function () {
  "use strict";

  var D = window.WOORI_DATA;
  var E = window.WooriEngine;
  var ORDER = E.questionOrder(D);
  var STORE_KEY = "woori-quiz-answers";
  var SITE = "우리 사업장 바로알기";

  /* ---------- 작은 도구 ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function src(sourceId, refs) { return esc(E.formatSources(D, sourceId, refs)); }
  function toast(msg) {
    var t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(function () { t.classList.remove("show"); }, 3200);
  }
  function download(name, blob) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  var C = D.contacts;
  function contactItems(withTel, notes) {
    notes = notes || {};
    var comwel = withTel ? '<a href="tel:' + C.comwel + '">' + C.comwel + "</a>" : C.comwel;
    return [
      "<li><strong>근로복지공단 콜센터:</strong> " + comwel + " (유료, 평일 09:00~18:00)" + (notes.comwel || "") + "</li>",
      "<li><strong>고용노동부 고객상담센터:</strong> " + C.moel + " (유료, 평일 09:00~18:00)" + (notes.moel || "") + "</li>",
      '<li><strong>고용·산재보험 토탈서비스:</strong> <a href="' + C.totalUrl + '" target="_blank" rel="noreferrer">' + C.totalUrl + "</a></li>"
    ];
  }

  /* ---------- 사전진단 응답: 이 탭(sessionStorage)에만 보관 ---------- */
  function loadAnswers() {
    try {
      var v = JSON.parse(sessionStorage.getItem(STORE_KEY) || "{}");
      return v && typeof v === "object" && !Array.isArray(v) ? v : {};
    } catch (e) { return {}; }
  }
  var answers = loadAnswers();
  function saveAnswers() {
    try {
      if (Object.keys(answers).length) sessionStorage.setItem(STORE_KEY, JSON.stringify(answers));
      else sessionStorage.removeItem(STORE_KEY);
    } catch (e) { /* 저장소를 못 쓰면 메모리에만 둡니다 */ }
  }
  function resetAnswers() { answers = {}; saveAnswers(); }
  function question(id) { return D.questions.filter(function (q) { return q.id === id; })[0]; }

  /* ---------- 라우터 ---------- */
  var main = $("#main-content");
  var STATIC_PAGES = ["/calc", "/basis", "/video"]; // 별도 HTML 파일

  var routes = [
    { re: /^\/$/, view: viewHome, title: null, nav: "home" },
    { re: /^\/quiz\/?$/, view: function () { go(E.nextPath(D, answers), true); return "redirected"; } },
    { re: /^\/quiz\/guide\/?$/, view: viewInterim, title: "사전진단 중간 안내", nav: "quiz" },
    { re: /^\/quiz\/edit\/(guide|result)\/(\d+)\/?$/, view: function (m) { return viewQuestion(Number(m[2]), m[1]); }, title: "사전진단", nav: "quiz" },
    { re: /^\/quiz\/(\d+)\/?$/, view: function (m) { return viewQuestion(Number(m[1]), null); }, title: "사전진단", nav: "quiz" },
    { re: /^\/result\/?$/, view: viewResult, title: "사전진단 결과", nav: "quiz" },
    { re: /^\/forms\/?$/, view: viewForms, title: "표준서식 작성", nav: "forms" },
    { re: /^\/guide\/?$/, view: tpl("guide"), title: "안내문·신고 서식", nav: "guide" },
    { re: /^\/agency\/?$/, view: tpl("agency"), title: "보험사무대행기관 자료실", nav: "agency" },
    { re: /^\/faq\/?$/, view: tpl("faq"), title: "자주 묻는 질문", nav: "faq" },
    { re: /^\/worker\/?$/, view: tpl("worker"), title: "근로자용 보수 합산 신청 안내", nav: "guide" },
    { re: /^\/info\/?$/, view: tpl("info"), title: "이용 안내와 입력정보 처리" },
    { re: /^\/handouts\/?$/, view: tpl("handouts"), title: "안내문·점검표 내려받기", nav: "guide" },
    { re: /^\/how\/?$/, view: tpl("how"), title: "이용방법" },
    { re: /^\/privacy\/?$/, view: tpl("privacy"), title: "입력정보 처리 안내" },
    { re: /^\/notice\/?$/, view: tpl("notice"), title: "공지사항" },
    { re: /^\/consult\/?$/, view: tpl("consult"), title: "상담 안내" },
    { re: /^\/tools\/photo-prep\/?$/, view: tpl("photo-prep"), title: "사진 인식 기능 종료 안내", nav: "forms" }
  ];

  function tpl(name) {
    return function () {
      var t = document.getElementById("tpl-" + name);
      main.innerHTML = t ? t.innerHTML : "";
      enhanceStatic();
    };
  }

  function go(path, replace) {
    if (replace) history.replaceState(null, "", path);
    else history.pushState(null, "", path);
    render();
  }

  function setNav(key) {
    $$("[data-nav]").forEach(function (a) {
      if (a.getAttribute("data-nav") === key) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  function render() {
    var path = location.pathname;
    document.body.classList.remove("has-form-print");
    var route = null, m = null;
    for (var i = 0; i < routes.length; i++) {
      m = path.match(routes[i].re);
      if (m) { route = routes[i]; break; }
    }
    $$("video").forEach(function (v) { if (!v.closest("#view-home") || path !== "/") v.pause(); });
    var home = $("#view-home");
    var isHome = route && route.view === viewHome;
    home.hidden = !isHome;
    main.hidden = !!isHome;
    if (!route) {
      tpl("notfound")();
      document.title = "페이지를 찾을 수 없습니다 — " + SITE;
      setNav(null);
      return focusHeading();
    }
    var redirected = route.view(m);
    if (redirected === "redirected") return;
    document.title = route.title ? route.title + " — " + SITE : SITE + " — 2027 고용·산재보험 소득기반 전환 안내";
    setNav(route.nav || null);
    if (location.hash) {
      var el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) {
        if (el.tagName === "DETAILS") el.open = true;
        setTimeout(function () { el.scrollIntoView({ behavior: "instant", block: "start" }); }, 0);
        return;
      }
    }
    if (!isHome) { window.scrollTo(0, 0); focusHeading(); }
  }

  function focusHeading() {
    var h = $("h1", main);
    if (h) { if (!h.hasAttribute("tabindex")) h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  /* 같은 사이트 안의 링크는 새로고침 없이 이동 */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[href]");
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target || a.hasAttribute("download")) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (/\.[a-z0-9]+$/i.test(url.pathname)) return; // 파일
    if (STATIC_PAGES.some(function (p) { return url.pathname === p || url.pathname === p + "/"; })) return;
    if (url.pathname === location.pathname && url.hash) return; // 같은 화면 안 이동
    e.preventDefault();
    history.pushState(null, "", url.pathname + url.search + url.hash);
    render();
  });
  window.addEventListener("popstate", render);

  /* ---------- 홈 ---------- */
  function viewHome() { /* 홈은 index.html의 #view-home을 그대로 씁니다 */ }

  function setupIntro() {
    var intro = $("#intro"), video = $("#introVideo");
    if (!intro || !video) return;
    var done = $("#introDone"), time = $("#introTime"), bar = $("#introBar"), sound = $("#introSound");
    var finished = false;
    function clock(sec) {
      if (!isFinite(sec) || sec < 0) sec = 0;
      var m = Math.floor(sec / 60), s = Math.floor(sec % 60);
      return m + ":" + (s < 10 ? "0" : "") + s;
    }
    function update() {
      var dur = video.duration || 34;
      time.textContent = clock(video.currentTime) + " / " + clock(dur);
      bar.style.width = Math.min(100, video.currentTime / dur * 100) + "%";
    }
    function finish() {
      if (finished) return;
      finished = true;
      video.pause();
      intro.classList.add("leaving");
      setTimeout(function () {
        intro.hidden = true;
        done.hidden = false;
        var h = $("#home-heading");
        if (h) h.focus({ preventScroll: true });
      }, 460);
    }
    function replay() {
      finished = false;
      done.hidden = true;
      intro.hidden = false;
      intro.classList.remove("leaving");
      video.muted = false;
      sound.hidden = true;
      video.currentTime = 0;
      update();
      intro.scrollIntoView({ behavior: "smooth", block: "start" });
      var p = video.play(); if (p && p.catch) p.catch(function () {});
    }
    video.addEventListener("loadedmetadata", update);
    video.addEventListener("timeupdate", update);
    video.addEventListener("ended", function () { update(); finish(); });
    video.addEventListener("volumechange", function () { sound.hidden = !video.muted; });
    $("#introSkip").addEventListener("click", finish);
    $("#introReplay").addEventListener("click", replay);
    $("#introReplay2").addEventListener("click", replay);
    sound.addEventListener("click", function () {
      video.muted = false;
      sound.hidden = true;
      var p = video.play(); if (p && p.catch) p.catch(function () {});
    });
    update();
    /* 다른 화면에서 들어왔거나 이미 본 탭이면 소개영상을 건너뜁니다 */
    var seen = false;
    try { seen = sessionStorage.getItem("woori-intro-seen") === "1"; sessionStorage.setItem("woori-intro-seen", "1"); } catch (e) {}
    if (location.pathname !== "/" || location.hash || seen) { finished = true; intro.hidden = true; done.hidden = false; return; }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* 자동재생은 항상 음소거로 시작합니다(화면낭독기 음성과 겹치지 않게). 소리는 ‘소리 켜기’로 켭니다 */
    video.muted = true;
    sound.hidden = false;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* 홈의 ‘맞춤 안내 받기’: 이전 응답을 지우고 1번부터 */
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-start-quiz]");
    if (!b) return;
    e.preventDefault();
    resetAnswers();
    go("/quiz/1");
  });

  /* ---------- 사전진단 ---------- */
  function progressBox(step, from, isBasic) {
    var label = from ? "내 답 수정" : isBasic ? "사전진단 1단계 · 사업장 기본 확인" : "사전진단 2단계 · 근로자와 신고 방법 확인";
    return '<div class="progress-box"><p class="progress-label">' + label + " · 문항 " + step + " / " + ORDER.length + "</p>" +
      '<div class="progress-track" role="progressbar" aria-label="현재 문항 진행률" aria-valuemin="0" aria-valuemax="' + ORDER.length + '" aria-valuenow="' + step + '">' +
      '<div class="progress-fill" style="width:' + (step / ORDER.length * 100) + '%"></div></div></div>';
  }

  function viewQuestion(n, from) {
    var idx = Number.isInteger(n) && n >= 1 && n <= ORDER.length ? n - 1 : -1;
    var fallback = E.nextPath(D, answers);
    if (idx < 0) return go(fallback, true), "redirected";
    var id = ORDER[idx];
    if (ORDER.slice(0, idx).some(function (q) { return !answers[q]; })) return go(fallback, true), "redirected";
    if (answers.Q7 === "예" && id !== "Q7") return go("/result", true), "redirected";
    if (from) {
      var ok = (from === "guide" && D.basicIds.indexOf(id) >= 0 && D.basicIds.every(function (q) { return answers[q]; })) ||
        (from === "result" && (ORDER.every(function (q) { return answers[q]; }) || answers.Q7 === "예"));
      if (!ok) return go(fallback, true), "redirected";
    }
    var q = question(id);
    var isBasic = D.basicIds.indexOf(id) >= 0;
    var step = idx + 1;
    var isLast = step === ORDER.length;
    var back = from ? (from === "guide" ? "/quiz/guide" : "/result") : idx ? "/quiz/" + idx : "/";
    var picked = answers[id] || "";
    var submitLabel = from ? "수정한 답 적용" : isLast ? "전체 결과 보기" : step === D.basicIds.length ? "결과 보기" : "다음 문항";

    main.innerHTML = '<section class="page-stack">' + progressBox(step, from, isBasic) +
      '<form class="card quiz-card" id="quiz-form"><h1 id="question-title" class="quiz-legend" tabindex="-1">' + esc(q.title) + "</h1>" +
      '<fieldset class="quiz-fieldset" aria-labelledby="question-title" aria-describedby="question-help">' +
      '<p class="quiz-help" id="question-help">' + esc(q.help) + '</p><div class="option-list">' +
      q.options.map(function (o) {
        var sel = picked === o.value;
        return '<label class="option-item' + (sel ? " selected" : "") + '"><input type="radio" name="' + q.id + '" value="' + esc(o.value) + '"' + (sel ? " checked" : "") + '><span class="option-text">' + esc(o.label) + "</span></label>";
      }).join("") +
      '</div></fieldset><p class="quiz-help quiz-pick-hint" id="pick-hint" aria-live="polite">' + (picked ? "" : "보기를 하나 고르면 ‘" + submitLabel + "’ 버튼을 누를 수 있습니다.") + '</p><div class="quiz-actions"><button type="button" class="btn btn-secondary" data-back>' + (from ? "수정 취소" : idx ? "이전으로" : "처음으로") + "</button>" +
      '<button type="submit" class="btn btn-primary" aria-describedby="pick-hint"' + (picked ? "" : " disabled") + ">" + submitLabel + "</button></div></form></section>";

    var form = $("#quiz-form");
    form.addEventListener("change", function () {
      var v = $("input:checked", form);
      $$(".option-item", form).forEach(function (l) { l.classList.toggle("selected", $("input", l).checked); });
      $("button[type=submit]", form).disabled = !v;
      if (v) $("#pick-hint", form).textContent = "";
    });
    $("[data-back]", form).addEventListener("click", function () { go(back, !!from); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = $("input:checked", form);
      if (!v) return;
      answers[id] = v.value;
      saveAnswers();
      var next = from ? back : step === D.basicIds.length ? "/quiz/guide" : E.nextPath(D, answers);
      go(next, !!from);
    });
  }

  function answerReview(ids, from) {
    return '<details class="card no-print answer-review"><summary>내 답 확인·수정 (' + ids.length + "개)</summary><dl>" +
      ids.map(function (id) {
        var q = question(id), o = q.options.filter(function (x) { return x.value === answers[id]; })[0];
        return '<div class="answer-row"><dt>' + esc(q.title) + "</dt><dd>" + esc(o ? o.label : "") +
          ' <a href="/quiz/edit/' + from + "/" + (ORDER.indexOf(id) + 1) + '" data-replace aria-label="' + esc(q.title) + ' 답 수정">수정</a></dd></div>';
      }).join("") + "</dl></details>";
  }

  function viewInterim() {
    if (!D.basicIds.every(function (q) { return answers[q]; })) return go(E.nextPath(D, answers), true), "redirected";
    var left = D.extraIds.filter(function (q) { return !answers[q]; });
    main.innerHTML = '<section class="page-stack"><div class="card"><p class="eyebrow">사전진단 중간 안내 · 9문항 중 4문항 확인</p>' +
      '<h1 class="page-title" tabindex="-1">우리 사업장이 먼저 확인할 일</h1><ol class="changes-list">' +
      E.interimNotes(answers).map(function (n) { return "<li>" + esc(n.text) + "</li>"; }).join("") + "</ol>" +
      '<p class="body-text">위 내용은 기본 4문항에 대한 안내입니다. ' + (left.length ? "추가 질문은 선택입니다. 근로자 적용대상과 신고 방법을 포함한 전체 맞춤 안내가 필요하면 남은 문항을 확인하세요." : "전체 맞춤 안내를 확인하세요.") + "</p>" +
      '<p class="disclaimer-small">이 안내에 나오는 월 보수 80만 원은 시행령안 기준(미공포)입니다. 확정 시행령이 공포되면 금액이 달라질 수 있습니다.</p>' +
      '<a class="btn btn-primary" href="' + (left.length ? "/quiz/" + (ORDER.indexOf(left[0]) + 1) : "/result") + '">' + (left.length ? "전체 안내까지 계속 (" + left.length + "문항)" : "전체 안내 보기") + "</a>" +
      '<p><a href="/guide">안내문·신고 서식 보기</a></p></div>' + answerReview(D.basicIds, "guide") + "</section>";
  }

  /* ‘수정’ 링크는 기록을 남기지 않고 이동 */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-replace]");
    if (!a) return;
    e.preventDefault();
    go(new URL(a.href).pathname, true);
  });

  /* ---------- 결과 ---------- */
  function restart() {
    var n = Object.keys(answers).length;
    if (n && !window.confirm("지금까지 고른 답 " + n + "개를 지우고 처음부터 다시 진단할까요?")) { toast("취소했습니다. 답은 그대로 있습니다."); return; }
    resetAnswers(); go("/quiz");
    if (n) toast("이전 답을 지웠습니다. 1번 문항부터 시작합니다.");
  }

  function viewResult() {
    if (answers.Q7 === "예") return viewConstruction();
    var answered = D.questions.filter(function (q) { return !!answers[q.id]; }).length;
    if (answered !== D.questions.length) {
      main.innerHTML = '<section class="page-stack" aria-labelledby="empty-result-heading"><div class="card">' +
        '<h1 id="empty-result-heading" class="page-title">' + (answered ? "아직 답하지 않은 문항이 있습니다" : "진단 응답이 없습니다") + "</h1>" +
        '<p class="lead-text">응답은 서버로 보내지 않고 이 브라우저 탭에만 임시로 남습니다(새로고침해도 유지, 탭을 닫으면 삭제). 9개 문항에 모두 답하시면 우리 사업장 할 일을 확인할 수 있습니다.</p>' +
        '<div class="button-group"><a class="btn btn-primary" href="' + E.nextPath(D, answers) + '">' + (answered ? "사전진단 이어서 하기" : "사전진단 시작하기") + "</a></div></div></section>";
      return;
    }
    var r = E.evaluate(answers, D.questions.map(function (q) { return q.id; }), D.rules);
    var calCount = E.calendarEntries(r.tasks).length;
    var showWorker = answers.Q4 === "예" && r.tasks.some(function (t) { return t.id === "R-Q4-MULTI"; });
    var h = [];

    h.push('<section class="page-stack" aria-labelledby="result-heading"><div class="card result-header-card">' +
      '<p class="eyebrow">' + esc(D.basisLine) + '</p><h1 id="result-heading" class="page-title">우리 사업장 사전진단 안내</h1>' +
      '<p class="lead-text no-print">답변을 바탕으로 달라지는 제도와 미리 확인할 일을 안내합니다.</p>' +
      '<p class="disclaimer-inline">' + esc(D.scopeNote) + "</p>" +
      '<p class="disclaimer-inline">이 안내의 월 보수 80만 원 소득기준은 시행령안 기준(미공포)입니다. 확정 시행령이 공포되기 전에는 적용 대상과 금액을 단정하지 마세요.</p>' +
      '<details class="result-scope no-print"><summary>안내 범위와 기준 보기</summary><p>' + esc(D.disclaimer) + "</p></details></div>");

    if (r.tasks.length) {
      h.push('<section class="card result-priorities no-print" aria-labelledby="priorities-heading"><h2 id="priorities-heading" class="section-heading">먼저 확인할 일</h2>' +
        (r.needsConsultation ? '<p class="body-text">확인이 필요한 응답은 아래 상담 안내에서 먼저 살펴보세요.</p>' : "") +
        "<ol>" + r.tasks.slice(0, 3).map(function (t) { return '<li><a href="#task-' + t.id + '">' + esc(t.task) + "</a><span>" + esc(t.deadline) + "</span></li>"; }).join("") + "</ol>" +
        '<a href="#tasks-heading">전체 준비사항 ' + r.tasks.length + "건 보기</a></section>");
    }

    if (r.needsConsultation) {
      var cp = D.consultPrep;
      var body = "";
      if (r.consultationReason === "unknown") {
        body = '<p class="body-text">‘모름’으로 선택한 문항과 관련된 할 일은 추정하지 않습니다. 아래 항목을 세무대리인·보험사무대행기관 또는 근로복지공단에 확인하신 뒤 다시 진단해 주세요.' +
          (r.tasks.length ? " 나머지 문항으로 안내할 수 있는 할 일은 아래에 함께 적었습니다." : "") + "</p>" +
          '<ul class="unknown-list">' + r.unknownQuestionIds.map(function (id) {
            var q = question(id);
            return "<li>" + esc(q ? q.title : "확인이 필요한 응답") + (id === "Q1" ? " 세무대리인 또는 국세청 제출 내역에서 월별 제출 여부를 확인한 뒤 이 답만 수정하세요." : "") + "</li>";
          }).join("") + "</ul>" +
          (r.unknownQuestionIds.indexOf("Q2") >= 0 ? '<div class="consult-preparation"><h3 class="task-title">' + esc(cp.title) + '</h3><p class="body-text">' + esc(cp.body) + '</p><p class="disclaimer-small">' + esc(cp.note) + '</p><p class="faq-source">확인자료 근거: ' + src(cp.sourceId, cp.sourceRefs) + "</p></div>" : "");
      } else if (r.consultationReason === "no_match") {
        body = '<p class="body-text">현재 응답만으로 정확한 안내가 어렵습니다. 필요한 신고와 준비사항은 아래 문의처에서 확인해 주세요.</p>';
      }
      if (r.inactiveAlways || r.inactiveQuestionIds.length) {
        body += '<div data-testid="inactive-consultation"><h3 class="task-title">안내가 중지된 항목 — 상담 필요</h3><p class="body-text">아래 항목은 현재 안내를 확정할 수 없습니다. 신고 여부나 기한을 추정하지 말고 공단 또는 대행기관에 확인해 주세요. 다른 안내는 그대로 제공됩니다.</p><ul class="unknown-list">' +
          (r.inactiveAlways ? "<li>공통 안내 중 확인이 필요한 사항</li>" : "") +
          r.inactiveQuestionIds.map(function (id) { var q = question(id); return "<li>" + esc(q ? q.title : id) + "</li>"; }).join("") + "</ul></div>";
      }
      h.push('<section class="card card-consult" aria-labelledby="consult-heading" role="status"><span class="badge badge-tbd">상담 필요</span>' +
        '<h2 id="consult-heading" class="section-heading">' + (r.consultationReason === "unknown" ? "일부 문항은 상담이 필요합니다" : "정확한 안내를 위해 상담이 필요합니다") + "</h2>" + body +
        '<p class="no-print"><a href="/consult">상담 안내 페이지에서 문의처를 확인하세요</a></p></section>');
    }

    r.notices.forEach(function (n) {
      h.push('<section class="card notice-guide-card" aria-labelledby="notice-' + n.id + '"><span class="badge badge-confirmed">안내</span>' +
        '<h2 id="notice-' + n.id + '" class="section-heading">' + esc(n.task) + '</h2><p class="body-text">' + esc(n.howTo) + "</p>" +
        '<ul class="contact-list"><li><strong>근로복지공단 콜센터:</strong> <a href="tel:' + C.comwel + '">' + C.comwel + "</a> (유료, 평일 09:00~18:00)</li>" +
        '<li><strong>고용노동부 고객상담센터:</strong> <a href="tel:' + C.moel + '">' + C.moel + "</a> (유료, 평일 09:00~18:00)</li></ul>" +
        '<p class="faq-source">근거: ' + src(n.sourceId, n.sourceRefs) + " · 기준일: " + esc(n.basisDate) + "</p></section>");
    });

    if (r.tasks.length) {
      h.push('<section class="page-stack" aria-labelledby="tasks-heading"><h2 id="tasks-heading" class="section-title">할 일 목록 (' + r.tasks.length + "건 · 마감일 순)</h2>" +
        r.tasks.map(function (t, i) {
          var general = answers.Q7 !== "아니오" && (t.id === "R-ALWAYS-2026-FINAL" || ["Q1", "Q8", "Q9"].some(function (q) { return q in t.when; }));
          var meta = '<div class="meta-row"><dt>법적 근거</dt><dd>' + src(t.sourceId, t.sourceRefs) + '</dd></div><div class="meta-row"><dt>기준일</dt><dd>' + esc(t.basisDate) + "</dd></div>";
          return '<article id="task-' + t.id + '" class="card task-card">' +
            (general ? '<p class="eyebrow">일반 사업장 기준 · 우리 업종의 별도 절차와 기한을 공단에 먼저 확인하세요.</p>' : "") +
            '<div class="task-card-header"><h3 class="task-title">' + (i + 1) + ". " + esc(t.task) + "</h3>" + (t.status === "tbd" ? '<span class="badge badge-tbd">시행령안 기준</span>' : "") + "</div>" +
            '<dl class="task-meta"><div class="meta-row meta-row-deadline"><dt>마감일</dt><dd class="deadline-text">' + esc(t.deadline) + '</dd></div><div class="meta-row meta-row-howto"><dt>실행 방법</dt><dd>' + esc(t.howTo) + "</dd></div></dl>" +
            '<details class="task-source-details no-print"><summary>법적 근거와 기준일</summary><dl class="task-meta">' + meta + "</dl></details>" +
            '<dl class="task-meta print-only">' + meta + "</dl></article>";
        }).join("") + "</section>");
    }

    if (r.mistakes.length) {
      h.push('<section class="card" aria-labelledby="mistakes-heading"><h2 id="mistakes-heading" class="section-heading">자주 하는 실수</h2><ul class="mistake-list">' +
        r.mistakes.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul></section>");
    }

    h.push('<section class="card no-print" aria-labelledby="related-faq-heading"><h2 id="related-faq-heading" class="section-heading">궁금한 내용도 확인하세요</h2>' +
      '<p class="body-text">가입·자격, 보수·신고, 정정·실무 Q&amp;A를 주제별로 볼 수 있습니다.</p><nav class="quick-links" aria-label="결과 관련 자료">' +
      '<a href="/agency#faq-heading">자주 묻는 질문 보기</a><a href="/agency#agency-resources-heading">대행기관 실무자료</a></nav></section>');

    h.push('<section class="card no-print" aria-labelledby="save-heading"><h2 id="save-heading" class="section-heading">안내를 저장하고 활용하세요</h2><div class="button-group print-action-row no-print">' +
      '<button type="button" class="btn btn-primary" data-print>인쇄하기 (A4)</button>' +
      (calCount ? '<button type="button" class="btn btn-secondary" data-ics aria-describedby="calendar-hint">달력에 기한 저장 (.ics)</button>' : "") +
      (showWorker ? '<a class="btn btn-secondary" href="/worker?from=result">보수 합산 신청 안내 출력</a>' : "") +
      '<a class="btn btn-secondary" href="/guide">안내문·신고 서식 보기</a><button type="button" class="btn btn-secondary" data-restart>처음부터 다시 보기</button>' +
      (calCount ? '<p class="print-hint" id="calendar-hint">날짜가 정해진 기한 ' + calCount + "건을 휴대폰·PC 달력에 넣습니다(3일 전 알림). 파일은 이 기기에서만 만들어지며 서버로 보내지 않습니다. ‘시행령안 기준’ 기한은 확정 시행령이 공포되면 다시 내려받으세요.</p>" : "") +
      '<p class="print-hint">인쇄 창 ‘설정 더보기’에서 머리글과 바닥글을 끄면 깔끔하게 출력됩니다.</p></div></section>');

    h.push(answerReview(ORDER, "result"));

    h.push('<section class="card contact-card" aria-labelledby="contact-heading"><h2 id="contact-heading" class="section-heading">문의처</h2><ul class="contact-list">' +
      contactItems(false, { comwel: " — 고용보험료 납부·사업장 문의, 피보험자격, 산재보험", moel: " — 고용·노동 제도 상담" }).join("") +
      "<li><strong>보험사무대행기관·세무대리인:</strong> 위탁 범위 및 월별 급여자료 전달 일정 확인</li></ul>" +
      '<p class="disclaimer-small">' + esc(D.disclaimer) + "</p></section></section>");

    main.innerHTML = h.join("");
    var ics = $("[data-ics]", main);
    if (ics) ics.addEventListener("click", function () {
      download("우리사업장_신고일정.ics", new Blob([E.buildIcs(D, r.tasks)], { type: "text/calendar;charset=utf-8" }));
      toast("달력 파일을 내려받았습니다: 우리사업장_신고일정.ics");
    });
  }

  function viewConstruction() {
    main.innerHTML = '<section class="page-stack" aria-labelledby="const-heading"><div class="card result-header-card">' +
      '<p class="eyebrow">' + esc(D.basisLine) + '</p><span class="badge badge-confirmed">건설업·벌목업</span>' +
      '<h1 id="const-heading" class="page-title">건설업은 기존 신고와 동일합니다 — 개산·확정 보험료 신고 그대로 진행</h1>' +
      '<p class="lead-text">건설업·벌목업은 월별 부과가 아니라 개산·확정 보험료 체계입니다. 2027년 전환 후에도 이 체계가 그대로 유지되므로, 일반 사업장의 월 보수 신고 문항은 더 확인하지 않아도 됩니다.</p>' +
      '<p class="body-text result-const-note">지금 쓰던 서식과 절차로 개산보험료(원칙적으로 보험연도 3월 31일까지)·확정보험료 신고를 이어가세요. 다만 일용근로자를 고용했다면 근로내용 확인신고 등 별도 절차가 있으니 공단에 함께 확인하세요.</p>' +
      '<p class="disclaimer-inline">' + esc(D.scopeNote) + "</p></div>" +
      '<section class="card" aria-labelledby="const-list-heading"><h2 id="const-list-heading" class="section-heading">지금 하시던 대로 이어가면 되는 일</h2><ul class="mistake-list">' +
      "<li>개산보험료 신고·납부 — 원칙적으로 해당 보험연도 3월 31일까지(징수법 제17조제1항)</li>" +
      "<li>확정보험료 신고 — 보험연도가 끝난 뒤 확정 절차에 따라 신고</li>" +
      "<li>2026년에 지급한 보수총액 신고 — 2027년 3월 15일까지 한 번 더(징수법 부칙 제2조)</li>" +
      "<li>일용근로자 근로내용 확인신고 — 해당 달 다음 달 15일까지(고용보험법 시행령 제7조)</li></ul>" +
      '<p class="faq-source">근거: ' + src("LAW-COL") + " · 건설업(건설장비운영업 제외)·벌목업은 현행 시행령 제19조의2 대상입니다. 2026.7.10. 입법예고안에서 이 조문을 고치는 문구는 확인되지 않았습니다.</p></section>" +
      '<section class="card contact-card" aria-labelledby="const-contact-heading"><h2 id="const-contact-heading" class="section-heading">확인·문의처</h2><ul class="contact-list">' +
      '<li><strong>근로복지공단 콜센터:</strong> <a href="tel:' + C.comwel + '">' + C.comwel + "</a> (유료, 평일 09:00~18:00) — 개산·확정 보험료, 일용 신고</li>" +
      '<li><strong>고용·산재보험 토탈서비스:</strong> <a href="' + C.totalUrl + '" target="_blank" rel="noreferrer">' + C.totalUrl + "</a></li>" +
      "<li><strong>고용노동부 고객상담센터:</strong> " + C.moel + " (유료, 평일 09:00~18:00)</li></ul></section>" +
      '<div class="button-group print-action-row"><button type="button" class="btn btn-primary" data-print>이 안내 인쇄 (A4)</button>' +
      '<a href="/guide" class="btn btn-secondary">안내문·서식 보기</a><a href="/basis" class="btn btn-secondary">개정내용</a>' +
      '<button type="button" class="btn btn-secondary" data-restart>다시 진단하기</button></div>' +
      '<p class="disclaimer-small">건설업이 아니거나 업종이 불분명하면 다시 진단해 주세요. 업종 판단이 어려우면 공단에 사업장 업종을 먼저 확인하세요.</p></section>';
  }

  /* 공통 버튼: 인쇄·다시 진단 */
  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-print]")) { window.print(); toast("인쇄 창을 열었습니다. ‘PDF로 저장’을 고르면 파일로 남길 수 있습니다."); return; }
    if (e.target.closest("[data-restart]")) { restart(); }
  });

  /* ---------- 표준서식 작성 ---------- */
  var F = D.forms;
  var formState = { step: 1, formId: "monthly", values: {}, errors: {} };

  function currentForm() { return F.list.filter(function (f) { return f.id === formState.formId; })[0] || F.list[0]; }
  function formFields() { return F.common.concat(currentForm().fields); }
  function val(k) { return formState.values[k] || ""; }

  function isMonth(v) { return /^\d{4}-(0[1-9]|1[0-2])$/.test(v); }
  function isDate(v) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    var t = new Date(v + "T00:00:00Z");
    return !isNaN(t) && t.toISOString().slice(0, 10) === v;
  }
  function checkForm() {
    var errs = {};
    formFields().forEach(function (o) {
      var v = val(o.k).trim();
      if (!v) errs[o.k] = "비어 있습니다. 값을 입력하세요.";
      else if (/^\d{4}-\d{2}$/.test(o.ph) && !isMonth(v)) errs[o.k] = "YYYY-MM 형식(예: " + o.ph + ")으로 입력하세요.";
      else if (/^\d{4}-\d{2}-\d{2}$/.test(o.ph) && !isDate(v)) errs[o.k] = "실제 날짜를 YYYY-MM-DD 형식(예: " + o.ph + ")으로 입력하세요.";
      else if (o.money && !o.zero && !/[1-9]/.test(v)) errs[o.k] = "0보다 큰 금액을 입력하세요."; // 비과세는 0원 허용
    });
    return errs;
  }
  function badge(state) { return '<span class="badge ' + (state === "서식안(미공포)" ? "badge-tbd" : "badge-confirmed") + '">' + esc(state) + "</span>"; }

  function formDoc(printVersion) {
    var f = currentForm();
    var rows = formFields().map(function (o) {
      var v = val(o.k);
      return '<tr><th scope="row">' + esc(o.label) + "</th><td>" + (v ? esc(v) : printVersion ? "&nbsp;" : '<span class="form-doc-empty">—</span>') + "</td></tr>";
    }).join("");
    var signer = esc(val("bizName") || "○○제조");
    var date = printVersion ? " · " + esc(val("applyDate") || val("payMonth") || "2027-01") + "." : "";
    return '<div class="form-doc-head">' +
      (printVersion ? "" : '<div class="form-doc-side">접수번호 <span class="form-doc-box"> </span></div>') +
      "<h3>" + esc(f.name) + '</h3><div class="form-doc-side"><span class="form-doc-tag">' + esc(f.state) + "</span></div></div>" +
      '<table class="form-doc-table"><tbody>' + rows + "</tbody></table>" +
      '<p class="form-doc-note">위와 같이 신고합니다. <span>신고인 ' + signer + " (서명 또는 인)" + date + "</span></p>" +
      '<p class="form-doc-foot">' + esc(F.disclaimer) + "</p>";
  }

  function viewForms() {
    var s = formState, f = currentForm(), fields = formFields();
    var h = '<article class="page-stack" aria-labelledby="forms-heading"><div class="card"><p class="eyebrow">' + esc(D.basisLine) + "</p>" +
      '<h1 id="forms-heading" class="page-title">표준서식 작성</h1>' +
      '<p class="lead-text">서식을 고르고 값을 입력하면 미리보기와 저장 준비까지 한 화면에서 끝납니다. 실제 신고는 공식 창구에서 진행합니다.</p>' +
      '<p class="draft-note">' + esc(F.disclaimer) + '</p><ol class="sf-steps" aria-label="작성 단계">' +
      F.steps.map(function (t, i) {
        var n = i + 1;
        return '<li class="sf-step' + (s.step === n ? " is-current" : "") + (s.step > n ? " is-done" : "") + '"' + (s.step === n ? ' aria-current="step"' : "") +
          '><span class="sf-step-n">' + n + '</span><span class="sf-step-t">' + esc(t) + "</span></li>";
      }).join("") + "</ol>" +
      '<div class="button-group"><a href="/handouts" class="btn btn-secondary">안내문·점검표 내려받기</a><a href="/info#filing" class="btn btn-secondary">공식 접수방법</a></div></div>';

    if (s.step === 1) {
      h += '<section class="card" aria-labelledby="sf-pick-heading"><h2 id="sf-pick-heading" class="section-heading">1단계 · 서식 선택</h2><div class="sf-form-list">' +
        F.list.map(function (o) {
          var sel = s.formId === o.id;
          return '<button type="button" class="sf-form-card' + (sel ? " is-selected" : "") + '" aria-pressed="' + sel + '" data-pick="' + o.id + '">' +
            '<span class="sf-form-name">' + esc(o.name) + '<small class="form-code">' + esc(o.code) + "</small></span>" +
            '<span class="sf-form-when">' + esc(o.when) + "</span>" + badge(o.state) + "</button>";
        }).join("") + "</div>" +
        '<div class="button-group"><button type="button" class="btn btn-primary" data-step="2">이 서식으로 값 입력하기</button><a href="#sf-forms-heading" class="btn btn-secondary">서식 안내 읽기</a></div></section>';
    }

    if (s.step === 2) {
      var bad = fields.filter(function (o) { return s.errors[o.k]; });
      h += '<section class="card" aria-labelledby="sf-input-heading"><h2 id="sf-input-heading" class="section-heading">2단계 · 값 입력 — ' + esc(f.name) + "</h2>" +
        '<p class="calc-hint">입력 예시는 모두 비식별 값입니다(김땡땡 · 000000-0000000). 실제 개인정보는 넣지 말고 확인용으로만 쓰세요.</p><div class="sf-grid">' +
        fields.map(function (o) {
          var err = s.errors[o.k];
          return '<div class="sf-field' + (o.col === 2 ? " sf-field-wide" : "") + '"><label for="sf-' + o.k + '">' + esc(o.label) + "<small>예: " + esc(o.ph) + "</small></label>" +
            '<input id="sf-' + o.k + '" data-key="' + o.k + '"' + (o.money ? ' data-money inputmode="numeric"' : ' inputmode="text"') + ' type="text" autocomplete="off" placeholder="' + esc(o.ph) + '" value="' + esc(val(o.k)) + '"' +
            (err ? ' aria-invalid="true" aria-describedby="sf-err-' + o.k + '"' : "") + ">" +
            (err ? '<p id="sf-err-' + o.k + '" class="sf-field-error">' + esc(err) + "</p>" : "") + "</div>";
        }).join("") + "</div>" +
        (bad.length ? '<p class="sf-error-summary" role="alert">입력하지 않았거나 형식이 맞지 않는 칸이 ' + bad.length + "개 있습니다: " + bad.map(function (o) { return esc(o.label); }).join(", ") + ". 고친 뒤 다시 ‘미리보기 확인’을 누르세요.</p>" : "") +
        '<div class="button-group"><button type="button" class="btn btn-primary" data-preview>미리보기 확인</button>' +
        '<button type="button" class="btn btn-secondary" data-step="1">서식 다시 고르기</button><button type="button" class="btn btn-secondary" data-clear>입력값 지우기</button></div>' +
        '<p class="disclaimer-small">' + esc(F.privacy) + "</p></section>";
    }

    if (s.step === 3) {
      h += '<section class="card" aria-labelledby="sf-preview-heading"><h2 id="sf-preview-heading" class="section-heading">3단계 · 미리보기 확인</h2>' +
        '<p class="draft-note">' + esc(F.disclaimer) + '</p><article class="form-doc" id="form-doc" aria-label="' + esc(f.name) + ' 미리보기">' + formDoc(false) + "</article>" +
        '<div class="button-group"><button type="button" class="btn btn-primary" data-step="4">저장·제출 준비로</button><button type="button" class="btn btn-secondary" data-step="2">값 수정하기</button></div></section>';
    }

    if (s.step === 4) {
      h += '<section class="card" aria-labelledby="sf-save-heading"><h2 id="sf-save-heading" class="section-heading">4단계 · 파일 저장·제출 준비</h2>' +
        '<p class="draft-note">' + esc(F.disclaimer) + '</p><ol class="changes-list">' +
        "<li>‘미리보기 인쇄·PDF 저장’을 누르면 인쇄 창이 열립니다. 프린터 대신 ‘PDF로 저장’을 고르면 작성한 서식이 파일로 남습니다.</li>" +
        "<li>제출 전에 근로복지공단 토탈서비스에서 공포된 공식 서식과 입력 항목을 다시 확인하세요.</li>" +
        "<li>전자신고는 토탈서비스에서, 국세청 소득자료는 홈택스에서 접수합니다. 이 화면은 준비까지만 돕습니다.</li></ol>" +
        '<div class="button-group no-print"><button type="button" class="btn btn-primary" data-print>미리보기 인쇄·PDF 저장</button>' +
        '<button type="button" class="btn btn-secondary" data-step="3">미리보기로 돌아가기</button><button type="button" class="btn btn-secondary" data-restart-form>처음부터 다시 작성</button>' +
        '<a class="btn btn-secondary" href="' + C.totalUrl + '" target="_blank" rel="noreferrer">토탈서비스 공식 서식</a></div>' +
        '<p class="disclaimer-small">' + esc(F.privacy) + '</p><div class="form-doc form-doc-print">' + formDoc(true) + "</div></section>";
    }

    h += '<section class="card no-print" aria-labelledby="sf-forms-heading"><h2 id="sf-forms-heading" class="section-heading">서식 5종 안내</h2><div class="faq-list">' +
      F.list.map(function (o) {
        return '<details class="faq-item" id="form-' + o.id + '"><summary class="faq-summary"><span class="faq-question">' + esc(o.name) + ' <small class="form-code">' + esc(o.code) + "</small></span>" + badge(o.state) + "</summary>" +
          '<div class="faq-body"><p><strong>쓰는 때:</strong> ' + esc(o.when) + '</p><p class="faq-source">입력 칸: ' + F.common.concat(o.fields).map(function (x) { return esc(x.label); }).join(" · ") + "</p></div></details>";
      }).join("") + "</div></section></article>";

    main.innerHTML = h;
    document.body.classList.toggle("has-form-print", s.step === 4);
  }

  function rerenderForms(focusSel) {
    viewForms();
    var el = focusSel ? $(focusSel, main) : $("h2", main);
    if (el) { if (!el.hasAttribute("tabindex") && el.tagName === "H2") el.setAttribute("tabindex", "-1"); el.focus(); }
  }

  main.addEventListener("input", function (e) {
    var input = e.target.closest("input[data-key]");
    if (!input) return;
    var k = input.getAttribute("data-key");
    var v = input.value;
    if (input.hasAttribute("data-money")) {
      v = v.replace(/[^0-9]/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      input.value = v;
    }
    formState.values[k] = v;
    if (formState.errors[k]) {
      delete formState.errors[k];
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      var p = document.getElementById("sf-err-" + k);
      if (p) p.remove();
      var sum = $(".sf-error-summary", main);
      if (sum && !Object.keys(formState.errors).length) sum.remove();
    }
  });

  main.addEventListener("click", function (e) {
    if (location.pathname.replace(/\/$/, "") !== "/forms") return;
    var t;
    if ((t = e.target.closest("[data-pick]"))) { formState.formId = t.getAttribute("data-pick"); rerenderForms('[data-pick="' + formState.formId + '"]'); return; }
    if ((t = e.target.closest("[data-step]"))) {
      var n = Number(t.getAttribute("data-step"));
      if (n === 1) formState.errors = {};
      formState.step = n;
      rerenderForms();
      return;
    }
    if (e.target.closest("[data-preview]")) {
      formState.errors = checkForm();
      var first = formFields().filter(function (o) { return formState.errors[o.k]; })[0];
      if (first) { rerenderForms("#sf-" + first.k); return; }
      formState.step = 3;
      rerenderForms();
      toast("입력값 확인 완료. 미리보기를 확인한 뒤 ‘저장·제출 준비로’를 누르세요.");
      return;
    }
    if (e.target.closest("[data-clear]") || e.target.closest("[data-restart-form]")) {
      var restartForm = !!e.target.closest("[data-restart-form]");
      var filled = Object.keys(formState.values).filter(function (k) { return String(formState.values[k]).trim(); }).length;
      if (filled && !window.confirm("입력한 값 " + filled + "칸을 지울까요? 지운 값은 되살릴 수 없습니다.")) { toast("취소했습니다. 입력값은 그대로 있습니다."); return; }
      if (restartForm) { formState = { step: 1, formId: formState.formId, values: {}, errors: {} }; rerenderForms(); }
      else { formState.values = {}; formState.errors = {}; rerenderForms("#sf-" + formFields()[0].k); }
      if (filled) toast("입력값 " + filled + "칸을 지웠습니다.");
    }
  });

  /* 서식 입력값은 개인정보가 섞일 수 있어 저장하지 않습니다.
     대신 입력 중에 새로고침·탭 닫기를 하면 브라우저가 한 번 더 묻도록 합니다. */
  window.addEventListener("beforeunload", function (e) {
    var typed = Object.keys(formState.values).some(function (k) { return String(formState.values[k]).trim(); });
    if (typed && formState.step < 4) { e.preventDefault(); e.returnValue = ""; }
  });

  /* ---------- 정적 화면 보강: FAQ·공지·점검표·공유·인쇄 ---------- */
  function faqHtml(prefix) {
    var items = D.faq.filter(function (f) { return f.status !== "inactive"; });
    return D.faqGroups.map(function (g) {
      return '<section class="faq-group" aria-labelledby="' + g.id + '"><h3 id="' + g.id + '" class="task-title">' + esc(g.title) + '</h3><div class="faq-list">' +
        items.filter(function (f) { return g.ids.indexOf(f.id) >= 0; }).map(function (f) {
          return '<details id="' + prefix + f.id.toLowerCase() + '" class="faq-item"><summary class="faq-summary"><span class="faq-question">' + esc(f.question) + "</span></summary>" +
            '<div class="faq-body"><p>' + esc(f.answer) + "</p>" +
            '<p class="faq-next">확정 시행령이 공포되면 근로복지공단 안내로 이 답을 갱신합니다. 그 전에는 고용·산재보험 토탈서비스 공지와 근로복지공단 ' + C.comwel + "에서 확인하세요.</p>" +
            (f.status === "confirmed" && f.answer.indexOf("미공포") >= 0 ? '<p class="draft-note">법률상 원칙과 별개로, 금액 등 세부 기준은 확정 시행령을 확인하세요.</p>' : "") +
            '<p class="faq-source">근거: ' + src(f.sourceId, f.sourceRefs) + "</p></div></details>";
        }).join("") + "</div></section>";
    }).join("");
  }

  function noticesHtml() {
    return D.notices.map(function (n) {
      return '<li id="' + n.id + '" class="notice-card"><span class="changelog-date">' + esc(n.date) + "</span><strong>" + esc(n.title) + "</strong><p>" + esc(n.body) + "</p></li>";
    }).join("");
  }

  function enhanceStatic() {
    $$("[data-faq]", main).forEach(function (el) { el.outerHTML = faqHtml(el.getAttribute("data-faq")); });
    $$("[data-notices]", main).forEach(function (el) { el.innerHTML = noticesHtml(); });

    var toggle = $("#checklist-preview-toggle", main);
    if (toggle) toggle.addEventListener("click", function () {
      var box = $("#checklist-preview", main);
      var open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      box.classList.toggle("preview-collapsed", !open);
      $("small", toggle).textContent = "10항목 · " + (open ? "접기" : "펼치기");
    });

    var share = $("[data-share]", main);
    if (share) share.addEventListener("click", function () {
      var url = location.origin + "/";
      var status = $(".share-status", main);
      var done = function (m) { if (status) status.textContent = m; toast(m); };
      if (navigator.share) {
        navigator.share({ title: SITE, url: url }).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(function () { done("안내 링크를 복사했습니다."); }, function () { done("링크: " + url); });
      } else {
        done("링크: " + url);
      }
    });

    /* /worker?from=result 이면 ‘맞춤 결과로 돌아가기’ */
    var back = $("[data-worker-back]", main);
    if (back && new URLSearchParams(location.search).get("from") === "result") {
      back.setAttribute("href", "/result");
      back.textContent = "맞춤 결과로 돌아가기";
    }
  }

  /* ---------- 공통: 맨 위로 ---------- */
  var toTop = $("#toTop");
  if (toTop) {
    window.addEventListener("scroll", function () { toTop.classList.toggle("show", window.scrollY > 600); }, { passive: true });
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  setupIntro();
  render();
})();

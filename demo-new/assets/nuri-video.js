/* 우리 사업장 바로알기 — 직원 교육영상(/video, 7분 8초 · 13쪽)
   - 구간·장면 버튼을 누르면 그 시각으로 이동해 이어서 재생한다.
   - 재생 위치에 맞춰 지금 장면 문구·자막과 버튼 강조(aria-current)를 갱신한다.
   - 5단계 정리는 이 브라우저(localStorage)에만 저장한다. 서버로 보내지 않는다. */

(function () {
  'use strict';

  /* 쪽별 시작 시각(1.1배속 영상에서 감지한 실제 전환 시점) */
  var SCENES = [
    [0, '0:00', '표지 · 직원 교육 시작'],
    [15, '0:15', '오늘 마치면 할 수 있는 것'],
    [28.5, '0:28', '한눈에 보는 다섯 가지 변화'],
    [68, '1:08', '보수총액 신고, 한 번 더 남았습니다'],
    [92, '1:32', '확정된 것과 아직 아닌 것'],
    [136, '2:16', '상황별 안내 ① 신고 방식'],
    [178, '2:58', '상황별 안내 ② 근로자 유형'],
    [208, '3:28', '민원 응대 핵심 문답 ①'],
    [244, '4:04', '민원 응대 핵심 문답 ②'],
    [275, '4:35', '사례 연습'],
    [318, '5:18', '확인 퀴즈'],
    [349, '5:49', '정답과 해설'],
    [411, '6:51', '마무리 안내']
  ];
  var DURATION = 428.5;

  /* 나레이션 자막 — 문장·쉼표 단위. 재생 위치에 맞춰 강조한다. */
  var CAPTIONS = [
    [0, '안녕하십니까.'],
    [1.15, '2027년 고용보험 소득기반 전환, 직원 교육을 시작하겠습니다.'],
    [6.92, '자료는 2026년 12월 10일 기준이고,'],
    [10.71, '공식 지침이 아닌 핵심 정리와 응대 요점입니다.'],
    [15, '오늘 얻어 가실 것은 네 가지입니다.'],
    [18.14, '다섯 가지 변화, 확정과 미확정의 구분, 상황별 안내, 오해 바로잡기입니다.'],
    [24.73, '시범 서비스 내용을 교육용으로 발췌했습니다.'],
    [28.5, '한눈에 보는 다섯 가지 변화입니다.'],
    [31.31, '가입 기준은 주 15시간 미만에서 월 보수 80만 원 미만 적용 제외로 바뀝니다. 금액은 시행령안입니다.'],
    [39.89, '보수 신고는 연 1회 보수총액에서 매월 보수 신고로 바뀝니다.'],
    [44.92, '보험료 부과는 1월부터 3월은 종전 기준,'],
    [48.32, '4월분부터는 신고한 월 보수 기준으로 바뀌고, 이 부분은 확정입니다.'],
    [53.95, '국세청 자료는 간이지급명세서를 매월 내면 갈음합니다. 범위는 시행령안입니다.'],
    [60.16, '실업급여 요율은 노사 각 0.9퍼센트에서 1.0퍼센트로 올리는 안이 시행령안으로 올라 있습니다.'],
    [68, '보수총액 신고는 한 번 더 남았습니다.'],
    [71.27, '2026년 지급분 신고 기한은 2027년 3월 15일,'],
    [75.95, '부칙 제2조의 확정 사항입니다.'],
    [78.6, '2027년부터 없어진다고 안내하면 2026년분이 누락되기 쉽습니다.'],
    [84.36, '월 보수 신고는 1월 지급분부터지만,'],
    [87.48, '2026년분은 3월 15일까지 한 번 더 신고합니다.'],
    [92, '확정과 미확정을 구분해 주셔야 합니다. 왼쪽은 확정입니다.'],
    [96.57, '소득 전환은 고용보험법 제10조, 기존 가입자 자격 유지는 부칙 제2조,'],
    [102.29, '매월 신고와 국세청 자료 갈음은 징수법 제16조의10,'],
    [106.57, '과태료 300만 원 이하는 같은 법 제50조,'],
    [110.14, '월별보험료 특례는 부칙 제3조입니다. 오른쪽은 아직 아닙니다.'],
    [115, '월 80만 원, 신고기한 다음 달 말일, 일용 제외,'],
    [119.14, '위탁에 월 보수 신고를 넣는 안 제46조, 요율 인상,'],
    [123.43, '과태료 세부 금액과 서면 신고 예외는 모두 시행령안이나 입법예고입니다.'],
    [129, '현재 입법예고안 기준으로는 이러하며,'],
    [131.86, '확정 시행령이 공포되면 달라질 수 있다고 안내합니다.'],
    [136, '첫 번째는 신고 방식입니다.'],
    [138.29, '국세청에 간이지급명세서를 매월 내는 사업장은 공단 신고로 갈음되는지만 확인하면 되고,'],
    [145.47, '기한은 지급일 다음 달 말일입니다.'],
    [148.37, '취득과 상실까지 갈음된다고 오해하기 쉽습니다.'],
    [152.19, '국세청에 내지 않으면 매월 공단에 신고하고, 기한은 다음 달 말일, 시행령안입니다.'],
    [159.21, '대행기관 위탁은 범위에 월 보수 신고가 포함되는지 확인하고,'],
    [164.25, '2027년 1월 전까지입니다.'],
    [166.7, '서면 신고는 10명 이상 불가, 다음 달 말일입니다.'],
    [171.13, '건설업과 벌목업은 개산·확정 체계를 유지하고, 개산보험료는 3월 31일까지입니다.'],
    [178, '두 번째는 근로자 유형입니다.'],
    [180.31, '주 15시간 미만이거나 월 80만 원 미만이면 취득신고를 하고,'],
    [185.36, '기한은 다음 달 15일입니다.'],
    [187.66, '80만 원에 못 미치는 가입자는 자격을 유지하고 상실신고를 하지 않습니다.'],
    [193.58, '복수 사업장은 본인이 합산 신청합니다.'],
    [196.61, '일용근로자는 소득과 무관하게 적용되고,'],
    [199.63, '근로내용 확인신고를 다음 달 15일까지 합니다.'],
    [203.38, '급여를 위탁 지급하면 실제 지급한 달 기준으로 신고합니다.'],
    [208, '첫 번째 문답입니다.'],
    [209.63, '보수총액 신고가 없어지지 않았느냐면,'],
    [212.59, '월 보수 신고로 바뀌지만 2026년분은 2027년 3월 15일까지 한 번 더 신고합니다.'],
    [219.85, '80만 원 미만 가입자의 상실신고는 하지 않고,'],
    [223.7, '자격은 최초 이직 전까지 유지됩니다.'],
    [226.67, '국세청에 매월 내면 공단 신고는 필요 없느냐면, 월 보수 신고만 갈음되고,'],
    [232.74, '취득과 상실은 따로입니다.'],
    [234.81, '주 15시간 미만도 가입하느냐면, 월 보수가 소득기준 이상이면 적용되고,'],
    [240.74, '일용근로자는 기준 미만이어도 적용됩니다.'],
    [244, '두 번째 문답입니다.'],
    [245.62, '복수 사업장 합산은 근로자 본인이 신청하고, 사업주와 대행기관은 안내합니다.'],
    [251.82, '월 보수를 못 내면,'],
    [253.45, '2027년 한정 특례로 2026년 자료의 개인별 월평균보수로 산정하고,'],
    [259.2, '신고 의무는 그대로입니다.'],
    [261.27, '대행기관이 월 보수 신고도 하느냐면, 위탁 계약에 포함됐는지 확인하도록 안내합니다.'],
    [268.06, '늦게 신고하면 과태료가 부과될 수 있고 300만 원 이하,'],
    [272.79, '세부 금액은 시행령안입니다.'],
    [275, '사례 연습입니다.'],
    [276.36, '먼저 답을 생각해 보십시오. 사례 A, 음식점 6명.'],
    [280.73, '급여는 다음 달 10일 지급,'],
    [283.15, '2026년 전부터 가입한 월 60만 원 근로자와 주말 일용직이 있습니다.'],
    [289.18, '신고기한, 그 근로자 안내, 일용직 신고, 2026년 보수총액 신고 시기,'],
    [295.37, '월 250만 원 근로자의 증가분이 질문입니다. 사례 B, 소매점 3명.'],
    [301.25, '급여는 당월 25일 지급, 주 12시간 월 90만 원 근로자를 새로 채용했고,'],
    [307.74, '다른 곳에서도 일하는 근로자가 있습니다.'],
    [311.06, '신고기한, 취득신고, 합산 제도 안내,'],
    [314.23, '월 200만 원 근로자의 증가분이 질문입니다.'],
    [318, '확인 퀴즈, 다섯 문항입니다.'],
    [320.62, '첫째, 2027년 1월부터 3월분 보험료는 무엇을 기준으로 부과할까요.'],
    [327.02, '둘째, 일용근로자는 월 80만 원 미만이면 적용 제외일까요.'],
    [332.43, '맞으면 오, 틀리면 엑스입니다.'],
    [335.22, '셋째, 간이지급명세서를 매월 내면 상실신고도 갈음될까요.'],
    [340.31, '넷째, 건설업도 매월 월 보수를 신고할까요.'],
    [344.24, '다섯째, 월 80만 원 기준을 어떻게 말해야 할까요.'],
    [349, '정답입니다.'],
    [349.95, 'A1은 3월 말일, 지급 달의 다음 달 말일이며 시행령안입니다.'],
    [355.52, 'A2는 자격이 유지되고 상실신고는 하지 않습니다.'],
    [359.81, 'A3은 소득과 무관하게 적용되고, 다음 달 15일까지 근로내용 확인신고를 합니다.'],
    [366.96, 'A4는 2027년 3월 15일까지, A5는 2,500원입니다. 인상안 기준입니다.'],
    [374.12, 'B1은 2월 말일, 시행령안입니다.'],
    [377.14, 'B2는 취득신고 대상으로 다음 달 15일까지,'],
    [381.11, 'B3은 본인 합산 신청 제도를 안내하고,'],
    [384.61, 'B4는 2,000원입니다. 퀴즈 정답입니다.'],
    [388.43, '첫째는 2026년 12월 월평균보수,'],
    [391.61, '둘째는 엑스로 일용은 소득과 관계없이 적용되며,'],
    [395.74, '셋째도 엑스로 월 보수 신고만 갈음됩니다.'],
    [399.39, '넷째도 엑스, 건설업은 개산·확정 체계를 유지합니다.'],
    [404.01, '다섯째는 입법예고안 기준 80만 원이며, 공포 후 달라질 수 있다고 안내합니다.'],
    [411, '확정 시행령이 공포되면 다시 확인하시기 바랍니다.'],
    [415.3, '근로복지공단 상담은 일 오 팔 팔, 영 영 칠 오,'],
    [419.75, '고용노동부는 일 삼 오 공입니다.'],
    [422.61, '토탈서비스와 국가법령정보센터에서 확인하실 수 있습니다. 감사합니다.']
  ];

  function start() {
    var video = document.getElementById('edu-video');
    if (!video) return;

    var now = document.getElementById('now');
    var status = document.getElementById('video-status');
    var seeks = [].slice.call(document.querySelectorAll('.vid-seek-btn'));
    var scenes = [].slice.call(document.querySelectorAll('.scene-btn'));
    var seekTimes = seeks.map(function (b) {
      return Number(b.getAttribute('data-t')) || 0;
    });
    var sceneTimes = scenes.map(function (b) {
      return Number(b.getAttribute('data-t')) || 0;
    });

    function fmt(sec) {
      var s = Math.max(0, Math.min(DURATION, Math.floor(sec || 0)));
      return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    }

    function markButtons(list, times, t) {
      var active = 0;
      times.forEach(function (time, i) {
        if (t + 0.4 >= time) active = i;
      });
      list.forEach(function (b, i) {
        if (i === active) b.setAttribute('aria-current', 'true');
        else b.removeAttribute('aria-current');
      });
      return active;
    }

    function activeScene(t) {
      var idx = 0;
      SCENES.forEach(function (row, i) {
        if (t + 0.4 >= row[0]) idx = i;
      });
      return idx;
    }

    function sync() {
      var t = video.currentTime || 0;
      var active = activeScene(t);
      if (now) now.textContent = fmt(t) + ' · ' + SCENES[active][2];
      markButtons(seeks, seekTimes, t);
      markButtons(scenes, sceneTimes, t);
    }

    function go(t) {
      if (status) status.textContent = '';
      var target = Math.max(0, Math.min(DURATION, t));
      function play() {
        try {
          video.currentTime = target;
        } catch (e) {
          /* 메타데이터가 준비되지 않았으면 loadedmetadata에서 다시 시도한다. */
        }
        var p = video.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function () {
            if (status) status.textContent = '재생이 막혔습니다. 영상의 재생 버튼을 한 번 눌러 주세요.';
          });
        }
        sync();
      }
      if (video.readyState >= 1) play();
      else video.addEventListener('loadedmetadata', play, { once: true });
    }

    /* 자막 패널 */
    var live = document.getElementById('caption-live');
    var capList = document.getElementById('caption-list');
    var capItems = capList ? [].slice.call(capList.querySelectorAll('li')) : [];
    var ccBtn = document.getElementById('cc-toggle');
    var trBtn = document.getElementById('transcript-toggle');
    var track = video.textTracks && video.textTracks[0];

    function activeCaption(t) {
      var idx = 0;
      CAPTIONS.forEach(function (row, i) {
        if (t + 0.25 >= row[0]) idx = i;
      });
      return idx;
    }

    function paintCaption(t) {
      var idx = activeCaption(t);
      if (live) live.textContent = fmt(t) + ' · ' + CAPTIONS[idx][1];
      /* 대본 목록은 쪽 단위(13개)이므로 현재 쪽만 강조한다. */
      var si = activeScene(t);
      capItems.forEach(function (li, i) {
        if (i === si) {
          li.classList.add('is-now');
          if (li.offsetTop < capList.scrollTop || li.offsetTop > capList.scrollTop + capList.clientHeight - 60) {
            capList.scrollTop = Math.max(0, li.offsetTop - 40);
          }
        } else {
          li.classList.remove('is-now');
        }
      });
    }

    /* 영상에 새겨진 자막이 없는 판이므로 기본은 영상 위 VTT 자막 한 겹만 켠다.
       화면 자막 패널을 켜면 영상 위 자막을 잠시 꺼서 겹치지 않게 한다(항상 한 겹). */
    function setTrack(on) {
      if (!track) return;
      try {
        track.mode = on ? 'showing' : 'hidden';
      } catch (e) {}
    }
    function setCaptions(on) {
      if (live) {
        live.hidden = !on;
        live.style.visibility = '';
      }
      setTrack(!on);
    }
    function setTranscript(open) {
      trBtn.setAttribute('aria-pressed', open ? 'true' : 'false');
      trBtn.textContent = open ? '전체 대본 접기' : '전체 대본 펼치기';
      if (capList) {
        if (open) capList.classList.remove('is-collapsed');
        else capList.classList.add('is-collapsed');
      }
      var closedNote = document.getElementById('transcript-closed-note');
      if (closedNote) closedNote.hidden = open;
      var openNote = document.getElementById('transcript-open-note');
      if (openNote) openNote.hidden = !open;
    }
    setCaptions(false);
    if (track) {
      try {
        /* 기본값: 영상 위 한국어 자막 1겹 */
        track.mode = 'showing';
      } catch (e) {}
    }
    if (ccBtn) {
      ccBtn.setAttribute('aria-pressed', 'false');
      ccBtn.textContent = '화면 자막 켜기';
      ccBtn.addEventListener('click', function () {
        var on = ccBtn.getAttribute('aria-pressed') !== 'true';
        ccBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        ccBtn.textContent = on ? '화면 자막 끄기' : '화면 자막 켜기';
        setCaptions(on);
      });
    }
    if (trBtn) setTranscript(false);

    /* 3단 탭 — 장면 / 5단계 / 대본·근거. 한 번에 한 패널만 보여 준다. */
    var tabList = document.querySelector('.video-tabs');
    var tabBtns = tabList ? [].slice.call(tabList.querySelectorAll('.video-tab-btn')) : [];
    var tabPanels = tabBtns.map(function (b) {
      return document.getElementById(b.getAttribute('aria-controls'));
    });

    function activateTab(btn, moveFocus) {
      if (!btn) return;
      tabBtns.forEach(function (b, i) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        if (tabPanels[i]) {
          tabPanels[i].hidden = !on;
          tabPanels[i].classList.toggle('is-active', on);
        }
      });
      /* 대본 탭을 열면 접혀 있던 대본을 같이 펼친다. */
      if (btn.id === 'tab-btn-script' && trBtn && trBtn.getAttribute('aria-pressed') !== 'true') {
        setTranscript(true);
      }
      if (moveFocus) btn.focus();
    }

    function activateTabById(id) {
      activateTab(document.getElementById(id), false);
    }

    tabBtns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        activateTab(b, false);
        if (tabList && tabList.getBoundingClientRect().top < 0) {
          tabList.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      b.addEventListener('keydown', function (ev) {
        var next = null;
        if (ev.key === 'ArrowRight') next = tabBtns[(i + 1) % tabBtns.length];
        else if (ev.key === 'ArrowLeft') next = tabBtns[(i - 1 + tabBtns.length) % tabBtns.length];
        else if (ev.key === 'Home') next = tabBtns[0];
        else if (ev.key === 'End') next = tabBtns[tabBtns.length - 1];
        if (next) {
          ev.preventDefault();
          activateTab(next, true);
        }
      });
    });

    if (trBtn) {
      trBtn.addEventListener('click', function () {
        var open = trBtn.getAttribute('aria-pressed') !== 'true';
        if (open) activateTabById('tab-btn-script');
        setTranscript(open);
        var box = document.getElementById('transcript');
        if (open && box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    capItems.forEach(function (li) {
      li.addEventListener('click', function () {
        go(Number(li.getAttribute('data-t')) || 0);
      });
      li.setAttribute('role', 'button');
      li.setAttribute('tabindex', '0');
      li.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          go(Number(li.getAttribute('data-t')) || 0);
        }
      });
    });

    video.addEventListener('timeupdate', function () {
      paintCaption(video.currentTime || 0);
    });
    paintCaption(0);

    video.addEventListener('timeupdate', sync);
    video.addEventListener('seeked', sync);
    video.addEventListener('durationchange', sync);
    video.addEventListener('error', function () {
      if (status) {
        status.textContent =
          '영상을 열지 못했습니다. 아래 MP4 링크로 내려받아 재생해 주세요.';
      }
    });

    seeks.forEach(function (b) {
      b.addEventListener('click', function () {
        go(Number(b.getAttribute('data-t')) || 0);
      });
    });
    scenes.forEach(function (b) {
      b.addEventListener('click', function () {
        go(Number(b.getAttribute('data-t')) || 0);
        video.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    /* 5단계 정리 */
    var boxes = [].slice.call(document.querySelectorAll('input[name="edu-step"]'));
    var count = document.getElementById('steps-count');
    var reset = document.getElementById('steps-reset');
    var KEY = 'woori-staff-edu-step-';

    function read(i) {
      try {
        return window.localStorage.getItem(KEY + i) === '1';
      } catch (e) {
        return false;
      }
    }
    function write(i, on) {
      try {
        window.localStorage.setItem(KEY + i, on ? '1' : '0');
      } catch (e) {
        /* 저장이 막힌 환경(시크릿 창 등)에서는 화면 상태만 유지한다. */
      }
    }
    function updateCount() {
      if (!count) return;
      var done = boxes.filter(function (b) {
        return b.checked;
      }).length;
      count.textContent = done + ' / ' + boxes.length;
      count.setAttribute('data-done', String(done));
    }

    boxes.forEach(function (b) {
      var i = Number(b.value);
      b.checked = read(i);
      b.addEventListener('change', function () {
        write(i, b.checked);
        updateCount();
      });
    });
    if (reset) {
      reset.addEventListener('click', function () {
        boxes.forEach(function (b) {
          b.checked = false;
          write(Number(b.value), false);
        });
        updateCount();
        if (status) status.textContent = '5단계 체크를 지웠습니다.';
      });
    }
    updateCount();

    /* 화면을 벗어나면 재생을 멈춘다. */
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && !video.paused) video.pause();
    });

    sync();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

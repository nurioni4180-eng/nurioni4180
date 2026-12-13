// 보험료 모의계산 — 고용보험 실업급여 계정분.
// 현행 1.8%(노·사 각 0.9%)와 인상안 2.0%(노·사 각 1.0%, 징수법 시행령 개정안 공고 2026-450)를
// 같은 월 보수로 나란히 계산한다. 인상안은 2026.12.10. 현재 시행예정(공포 전)이다.
// 두루누리 80% 지원은 월 보수 270만 원 미만일 때만 계산하고, 그 이상이면 지원액 0원 + 표 위 경고.
// 지원 상한(근로자 16,560원·사업주 21,160원/월)은 4대사회보험 정보연계센터 '지원대상 및 기준(2026년 기준)' 공식 안내 값이다.
// 기준소득월액 230만 원 이상이면 상한액으로 지원(근로자 230만×0.9%×80%, 사업주 230만×1.15%×80%).
// https://www.4insure.or.kr/ptl/totalinfo/tab02/page01.html (2026-12-10 확인)
(function (root) {
  'use strict';

  /* ---------- 계산식 (화면과 분리: tests/calc.test.cjs에서 그대로 시험) ---------- */
  var RATE_CURRENT = 0.009;
  var RATE_NEXT = 0.01;
  var PAY_LIMIT = 100000000;
  var DURU_RATE = 0.8;
  var DURU_CAP_EMPLOYEE = 16560;
  var DURU_CAP_EMPLOYER = 21160;
  var DURU_PAY_LIMIT = 2700000;

  function digitsOf(text) {
    return String(text == null ? '' : text).replace(/[^0-9]/g, '');
  }

  /* 입력 문자열 → 월 보수(원). 숫자 외 문자는 버리고 1억 원에서 자른다. */
  function normalizePay(text) {
    var digits = digitsOf(text);
    if (!digits) return 0;
    var value = parseInt(digits, 10);
    if (!isFinite(value) || value < 0) return 0;
    return value > PAY_LIMIT ? PAY_LIMIT : value;
  }

  /* 월 보수와 두루누리 선택으로 근로자·사업주 부담을 계산한다(반올림 전 원 단위 값). */
  function compute(pay, duruChecked) {
    var employeeNow = pay * RATE_CURRENT;
    var employeeNext = pay * RATE_NEXT;
    var eligible = pay > 0 && pay < DURU_PAY_LIMIT;
    var applied = eligible && !!duruChecked;
    function grant(amount, cap) { return applied ? Math.min(amount * DURU_RATE, cap) : 0; }
    var r = {
      eligible: eligible,
      applied: applied,
      overLimit: pay >= DURU_PAY_LIMIT,
      employeeNow: employeeNow,
      employeeNext: employeeNext,
      employerNow: employeeNow,
      employerNext: employeeNext,
      empSupportNow: grant(employeeNow, DURU_CAP_EMPLOYEE),
      empSupportNext: grant(employeeNext, DURU_CAP_EMPLOYEE),
      erSupportNow: grant(employeeNow, DURU_CAP_EMPLOYER),
      erSupportNext: grant(employeeNext, DURU_CAP_EMPLOYER)
    };
    r.totalNow = r.employeeNow + r.employerNow;
    r.totalNext = r.employeeNext + r.employerNext;
    r.monthly = r.totalNext - r.totalNow;
    r.yearly = r.monthly * 12;
    r.empBurdenNow = r.employeeNow - r.empSupportNow;
    r.empBurdenNext = r.employeeNext - r.empSupportNext;
    r.erBurdenNow = r.employerNow - r.erSupportNow;
    r.erBurdenNext = r.employerNext - r.erSupportNext;
    return r;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { compute: compute, normalizePay: normalizePay, DURU_PAY_LIMIT: DURU_PAY_LIMIT, PAY_LIMIT: PAY_LIMIT };
  }
  if (!root.document) return;

  /* ---------- 화면 ---------- */
  var document = root.document;
  var input = document.getElementById('pay');
  var echo = document.getElementById('pay-echo');
  var duru = document.getElementById('duru');
  var warn = document.getElementById('duru-warn');
  var duruNote = document.getElementById('duru-note');
  var payNote = document.getElementById('duru-pay-note');
  if (!input || !echo) return;

  var pay = 3000000;
  var stripped = false;

  function won(value) {
    return Math.round(value).toLocaleString('ko-KR');
  }

  function wonUnit(value) {
    return won(value) + '원';
  }

  function signed(value) {
    return '+' + won(value) + '원';
  }

  /* 3,000,000 처럼 천 단위 구분자를 넣어 보여준다. */
  function formatPay(value) {
    return won(value);
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function render() {
    var c = compute(pay, duru && duru.checked);
    var employeeNow = c.employeeNow, employeeNext = c.employeeNext, employerNow = c.employerNow, employerNext = c.employerNext;
    var eligible = c.eligible, applied = c.applied;
    var empSupportNow = c.empSupportNow, empSupportNext = c.empSupportNext, erSupportNow = c.erSupportNow, erSupportNext = c.erSupportNext;
    var totalNow = c.totalNow, totalNext = c.totalNext, monthly = c.monthly;

    echo.textContent = pay ? wonUnit(pay) : '월 보수를 입력하면 바로 계산됩니다.';
    if (stripped) echo.textContent = (pay ? wonUnit(pay) + ' · ' : '') + '월 보수는 숫자만 입력할 수 있어 숫자가 아닌 글자(−, 문자 등)는 뺐습니다.';
    setText('inc-month', '+' + won(monthly));
    setText('inc-year', '+' + won(monthly * 12) + '원');
    setText('inc-pay', wonUnit(pay));

    setText('emp-now', wonUnit(employeeNow));
    setText('emp-next', wonUnit(employeeNext));
    setText('emp-diff', signed(employeeNext - employeeNow));
    setText('er-now', wonUnit(employerNow));
    setText('er-next', wonUnit(employerNext));
    setText('er-diff', signed(employerNext - employerNow));
    setText('tot-now', wonUnit(totalNow));
    setText('tot-next', wonUnit(totalNext));
    setText('tot-diff', signed(monthly));

    /* 지원액 / 실제 부담액을 행으로 나눠 표기한다. */
    var grantDash = '미적용';
    setText('emp-grant-now', applied ? wonUnit(empSupportNow) : eligible ? grantDash : wonUnit(0));
    setText('emp-grant-next', applied ? wonUnit(empSupportNext) : eligible ? grantDash : wonUnit(0));
    setText('er-grant-now', applied ? wonUnit(erSupportNow) : eligible ? grantDash : wonUnit(0));
    setText('er-grant-next', applied ? wonUnit(erSupportNext) : eligible ? grantDash : wonUnit(0));

    setText('emp-burden-now', wonUnit(employeeNow - empSupportNow));
    setText('emp-burden-next', wonUnit(employeeNext - empSupportNext));
    setText('er-burden-now', wonUnit(employerNow - erSupportNow));
    setText('er-burden-next', wonUnit(employerNext - erSupportNext));

    var overLimit = pay >= DURU_PAY_LIMIT;
    if (warn) {
      warn.hidden = !overLimit;
      if (overLimit) {
        warn.textContent =
          '월 보수 ' + wonUnit(pay) + '은 월 보수 270만 원 미만 요건에 해당하지 않아 두루누리 지원 대상이 아닙니다. ' +
          '지원액은 0원으로 계산했고, 아래 실제 부담액은 지원 전 금액과 같습니다.';
      }
    }

    if (payNote) {
      payNote.textContent = !overLimit && eligible && !duru.checked
        ? '월 보수 270만 원 미만이면 지원 대상이 될 수 있습니다. 위 항목을 켜면 지원액과 실제 부담액을 함께 계산합니다.'
        : '';
    }

    if (duruNote) {
      duruNote.textContent = overLimit
        ? '월 보수 270만 원 이상은 두루누리 80% 지원 대상이 아닙니다. 지원액 0원, 실제 부담액은 지원 전 부담액과 같습니다.'
        : applied
          ? '월 보수 230만 원 이상이면 공식 지원 상한액(근로자 16,560원·사업주 21,160원/월, 2026년 기준)으로 계산합니다. 사업주 상한은 고용안정·직업능력개발 부담금을 포함한 금액입니다. 실제 지급액은 공단 심사로 정해지며, 신청은 4대사회보험 정보연계센터 또는 지사 방문입니다.'
          : '위 ‘두루누리 80% 지원 대상’을 켜면 지원액과 실제 부담액이 함께 계산됩니다. 요건은 10인 미만 사업장·월 보수 270만 원 미만 신규가입자(직전 1년 가입이력 없음)이며, 재산 6억 원·종합소득 4,300만 원 이상 등 제외 요건이 있습니다. 지원은 최대 36개월입니다.';
    }

    var presets = document.querySelectorAll('.preset-btn');
    for (var i = 0; i < presets.length; i += 1) {
      var pressed = Number(presets[i].getAttribute('data-pay')) === pay;
      presets[i].setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  /* 입력값에 천 단위 구분자를 실시간으로 표시한다. 커서는 숫자 기준 위치를 유지한다. */
  function formatInput() {
    var raw = input.value;
    /* 숫자가 아닌 글자(−, 문자 등)를 뺐으면 알린다(2026-12-12 운영 점검) */
    stripped = /[^0-9,\s원]/.test(raw);
    var caret = input.selectionStart == null ? raw.length : input.selectionStart;
    var digitsBefore = digitsOf(raw.slice(0, caret)).length;
    var digits = digitsOf(raw).slice(0, 11);
    var value = digits ? parseInt(digits, 10) : 0;
    pay = normalizePay(digits);
    var text = pay ? formatPay(pay) : '';
    input.value = text;
    if (document.activeElement === input && typeof input.setSelectionRange === 'function') {
      var pos = 0;
      var seen = 0;
      while (pos < text.length && seen < digitsBefore) {
        if (/[0-9]/.test(text.charAt(pos))) seen += 1;
        pos += 1;
      }
      try {
        input.setSelectionRange(pos, pos);
      } catch (e) {
        /* 선택 위치를 되돌릴 수 없는 브라우저는 그대로 둔다. */
      }
    }
  }

  input.addEventListener('input', function () {
    formatInput();
    render();
  });

  input.addEventListener('blur', function () {
    input.value = pay ? formatPay(pay) : '';
    render();
  });

  if (duru) duru.addEventListener('change', render);

  var presets = document.querySelectorAll('.preset-btn');
  for (var i = 0; i < presets.length; i += 1) {
    presets[i].addEventListener('click', function (event) {
      pay = Number(event.currentTarget.getAttribute('data-pay'));
      input.value = formatPay(pay);
      render();
    });
  }

  input.value = formatPay(pay);
  render();
})(typeof window !== 'undefined' ? window : {});

/* 우리 사업장 바로알기 — 진단 규칙 엔진 (화면과 무관한 순수 함수)
 * 브라우저에서는 window.WooriEngine, Node 테스트에서는 module.exports로 씁니다.
 * 2026-12-10 운영본의 판정 로직(Pe·G·w·ICS 생성)을 이름만 풀어서 그대로 옮겼습니다.
 */
(function (root) {
  "use strict";

  var UNKNOWN = "모름";

  /* ---------- 근거 표시 ---------- */
  function sourceLabel(data, id) {
    var s = data.sourceLabels[id];
    return s && s.label ? s.label : id;
  }

  /* "LAW-COL, COMWEL-REFORM" → "고용산재보험료징수법 … (LAW-COL) / 근로복지공단 … (COMWEL-REFORM)" */
  function formatSources(data, sourceId, refs) {
    refs = refs || [];
    return String(sourceId || "")
      .split(",")
      .map(function (x) { return x.trim(); })
      .filter(Boolean)
      .map(function (id) {
        var label = sourceLabel(data, id);
        var loc = data.references
          .filter(function (r) { return r.documentId === id && refs.indexOf(r.id) >= 0; })
          .map(function (r) { return r.locator; });
        var extra = loc.length ? " " + loc.join("·") : "";
        return label === id ? id : label + extra + " (" + id + ")";
      })
      .join(" / ");
  }

  /* ---------- 마감일 정렬 순위 ---------- */
  function deadlineRank(deadline, status) {
    var s = deadline;
    if (s.indexOf("2026년 12월") >= 0) return 10;
    if (s.indexOf("2027년 1월 1일") >= 0 && s.indexOf("상시") < 0) return 20;
    if (s.indexOf("2027년 1월") >= 0) return 25;
    if (s.indexOf("다음 달 15일") >= 0) return 28;
    if (s.indexOf("다음달 말일") >= 0 || s.indexOf("다음 달 말일") >= 0 || s.indexOf("매월") >= 0) return 30;
    if (s.indexOf("2027년 3월 15일") >= 0) return 32;
    if (s.indexOf("3월 31일") >= 0) return 35;
    if (s.indexOf("상시") >= 0) return 40;
    if (status === "tbd" || s.indexOf("확인 중") >= 0 || s.indexOf("미공포") >= 0) return 50;
    return 60;
  }

  function activeRules(rules) {
    return rules.filter(function (r) {
      if (!r.sourceId || typeof r.sourceId !== "string" || !r.sourceId.trim()) return false;
      return r.status !== "inactive";
    });
  }

  function matches(rule, answers) {
    return Object.keys(rule.when).every(function (q) {
      var a = answers[q];
      return typeof a === "string" && a !== UNKNOWN && rule.when[q].indexOf(a) >= 0;
    });
  }

  function uniqueMistakes(list) {
    var out = [];
    list.forEach(function (r) { if (r.mistake && out.indexOf(r.mistake) < 0) out.push(r.mistake); });
    return out;
  }

  function split(list) {
    return {
      tasks: list.filter(function (r) { return r.kind !== "notice"; }),
      notices: list.filter(function (r) { return r.kind === "notice"; })
    };
  }

  /* answers: {Q1:"…", …}, questionIds: 문항 id 목록, rules: data.rules */
  function evaluate(answers, questionIds, rules) {
    var unknownIds = questionIds.filter(function (q) { return answers[q] === UNKNOWN; });

    var inactiveHit = rules.filter(function (r) {
      return r.status === "inactive" && r.sourceId && String(r.sourceId).trim() && r.when;
    }).filter(function (r) {
      return Object.keys(r.when).every(function (q) {
        return answers[q] !== UNKNOWN && r.when[q].indexOf(answers[q] || "") >= 0;
      });
    });
    var inactiveQuestionIds = questionIds.filter(function (q) {
      return inactiveHit.some(function (r) { return Object.prototype.hasOwnProperty.call(r.when, q); });
    });
    var inactiveAlways = inactiveHit.some(function (r) { return Object.keys(r.when).length === 0; });

    var hits = activeRules(rules)
      .filter(function (r) { return !Object.keys(r.when).some(function (q) { return unknownIds.indexOf(q) >= 0; }); })
      .filter(function (r) { return matches(r, answers); })
      .sort(function (a, b) {
        var d = deadlineRank(a.deadline, a.status) - deadlineRank(b.deadline, b.status);
        return d !== 0 ? d : (a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
      });
    var hasTbd = hits.some(function (r) { return r.status === "tbd"; });
    var parts = split(hits);

    if (unknownIds.length > 0) {
      return {
        needsConsultation: true, consultationReason: "unknown",
        unknownQuestionIds: unknownIds, inactiveQuestionIds: inactiveQuestionIds, inactiveAlways: inactiveAlways,
        tasks: parts.tasks, notices: parts.notices, mistakes: uniqueMistakes(hits), hasTbd: hasTbd
      };
    }
    if (hits.length === 0) {
      return {
        needsConsultation: true, consultationReason: inactiveHit.length ? "inactive" : "no_match",
        unknownQuestionIds: [], inactiveQuestionIds: inactiveQuestionIds, inactiveAlways: inactiveAlways,
        tasks: [], notices: [], mistakes: [], hasTbd: false
      };
    }
    return {
      needsConsultation: inactiveHit.length > 0, consultationReason: inactiveHit.length > 0 ? "inactive" : null,
      unknownQuestionIds: [], inactiveQuestionIds: inactiveQuestionIds, inactiveAlways: inactiveAlways,
      tasks: parts.tasks, notices: parts.notices, mistakes: uniqueMistakes(hits), hasTbd: hasTbd
    };
  }

  /* ---------- 진행 순서 ---------- */
  function questionOrder(data) { return data.basicIds.concat(data.extraIds); }

  /* 다음에 가야 할 주소 */
  function nextPath(data, answers) {
    if (answers.Q7 === "예") return "/result";
    var order = questionOrder(data);
    for (var i = 0; i < order.length; i++) if (!answers[order[i]]) return "/quiz/" + (i + 1);
    return "/result";
  }

  /* 기본 4문항 중간 안내 문장 */
  function interimNotes(answers) {
    var a = [];
    if (answers.Q7 === "예") a.push({ id: "Q7", text: "건설업은 기존 신고와 동일합니다. 건설업(건설장비운영업 제외)·벌목업은 지금처럼 개산·확정 보험료 신고를 이어가면 되고, 일반 사업장 월 보수 신고는 해당되지 않습니다." });
    else if (answers.Q7 === "모름") a.push({ id: "Q7", text: "사업장 업종이 건설업·벌목업의 별도 절차에 해당하는지 공단에 먼저 확인하세요." });
    if (answers.Q5 === "예") a.push({ id: "Q5", text: "일용근로자의 근로내용 확인신고 경로를 확인하세요. 상용근로자도 있으면 두 유형의 자료를 구분해 준비하세요." });
    else if (answers.Q5 === "모름") a.push({ id: "Q5", text: "고용한 근로자 중 일용근로자가 있는지 계약·근무 기록을 확인하세요." });
    if (answers.Q1 === "모름") {
      a.push({ id: "Q1", text: "세무대리인에게 “간이지급명세서(근로소득)를 국세청에 매월 제출했나요?”라고 확인하세요. 직접 제출했다면 제출 내역을 확인하세요." });
    } else if (answers.Q7 === "아니오" && answers.Q1) {
      a.push({ id: "Q1", text: answers.Q1 === "매월 제출"
        ? "상용근로자가 있다면 국세청 월별 제출 내역과 누락·오류를 확인하세요. 공단 신고를 갈음하는 범위는 확정 시행령을 확인하세요."
        : "상용근로자가 있다면 월별 급여자료를 모아 공단에 월 보수 신고를 준비하세요. 구체적인 기한은 확정 시행령을 확인하세요." });
    }
    if (answers.Q9) {
      a.push({ id: "Q9", text: answers.Q9 === "모름" ? "급여대장이나 이체 내역에서 실제 급여 지급일을 확인하세요."
        : answers.Q9 === "당월" ? "1월 근로분을 1월에 지급한다면 귀속월 1월과 실제 지급일을 따로 기록하고, 지급월은 1월 지급분으로 표시하세요."
        : "1월 근로분을 2월에 지급한다면 귀속월 1월과 실제 지급일을 따로 기록하고, 지급월은 2월 지급분으로 표시하세요." });
    }
    return a;
  }

  /* ---------- 달력(.ics) ---------- */
  var ICS_APP = "woori-workplace";

  function calendarEntries(tasks) {
    var out = [];
    tasks.forEach(function (r) {
      (r.calendar || []).forEach(function (entry, i) {
        out.push({ uid: r.id + "-" + i + "@" + ICS_APP, rule: r, entry: entry });
      });
    });
    return out;
  }

  function icsEscape(s) {
    return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
  }

  function utf8Len(ch) {
    var c = ch.codePointAt(0);
    return c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
  }

  /* 한 줄 75바이트 접기(RFC 5545) */
  function foldLine(line) {
    var parts = [], cur = "", n = 0;
    Array.from(line).forEach(function (ch) {
      var len = utf8Len(ch), max = parts.length ? 74 : 75;
      if (n + len > max) { parts.push(cur); cur = ""; n = 0; }
      cur += ch; n += len;
    });
    parts.push(cur);
    return parts.join("\r\n ");
  }

  function compactDate(s) { return s.replace(/-/g, ""); }

  function nextDay(s) {
    var p = s.split("-").map(Number);
    return new Date(Date.UTC(p[0], p[1] - 1, p[2] + 1)).toISOString().slice(0, 10).replace(/-/g, "");
  }

  function stamp(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }

  function rrule(entry) {
    if (!entry.repeat) return null;
    var day = entry.repeat === "monthly-last-day" ? -1 : Number(entry.date.slice(8, 10));
    var until = entry.until ? ";UNTIL=" + compactDate(entry.until) : "";
    return "RRULE:FREQ=MONTHLY;BYMONTHDAY=" + day + until;
  }

  function eventDescription(data, rule) {
    return [
      rule.task,
      "마감일: " + rule.deadline,
      rule.status === "tbd" ? "상태: 시행령안 기준 — 확정 시행령·근로복지공단 안내로 날짜를 다시 확인하세요." : "상태: 근거 확인",
      "근거: " + formatSources(data, rule.sourceId, rule.sourceRefs),
      "마감일이 토·일요일이나 공휴일이면 실제 기한을 근로복지공단에 확인하세요.",
      "문의: 근로복지공단 " + data.contacts.comwel,
      data.basisLine + " · " + data.disclaimer
    ].join("\n");
  }

  function buildIcs(data, tasks, now) {
    var ts = stamp(now || new Date());
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + ICS_APP + "//KO", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:" + icsEscape("우리 사업장 신고 일정")];
    calendarEntries(tasks).forEach(function (e) {
      var title = e.rule.status === "tbd" ? "[시행령안] " + e.entry.title : e.entry.title;
      var rr = rrule(e.entry);
      lines.push("BEGIN:VEVENT", "UID:" + e.uid, "DTSTAMP:" + ts,
        "DTSTART;VALUE=DATE:" + compactDate(e.entry.date), "DTEND;VALUE=DATE:" + nextDay(e.entry.date));
      if (rr) lines.push(rr);
      lines.push("SUMMARY:" + icsEscape(title), "DESCRIPTION:" + icsEscape(eventDescription(data, e.rule)),
        "TRANSP:TRANSPARENT", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEscape(title), "TRIGGER:-P3D", "END:VALARM", "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    return lines.map(foldLine).join("\r\n") + "\r\n";
  }

  var api = {
    UNKNOWN: UNKNOWN, evaluate: evaluate, deadlineRank: deadlineRank, formatSources: formatSources,
    questionOrder: questionOrder, nextPath: nextPath, interimNotes: interimNotes,
    calendarEntries: calendarEntries, buildIcs: buildIcs
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.WooriEngine = api;
})(typeof window !== "undefined" ? window : globalThis);

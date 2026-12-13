import {
 r as m,
 j as e,
 L as h,
 u as $,
 a as de,
 b as oe,
 N as T,
 c as P,
 f as he,
 F as ue,
 o as xe,
 d as F,
 R as me,
 e as f,
 g as je,
 B as pe
} from "./filingGuidance-Aog7KWkX.js";
var q = {},
 be = () => {
  window.va || (window.va = function(...a) {
   window.vaq || (window.vaq = []), window.vaq.push(a)
  })
 },
 fe = "@vercel/analytics",
 Ne = "2.0.1";

function Z() {
 return typeof window < "u"
}

function ee() {
 try {
  const s = "production"
 } catch {}
 return "production"
}

function ge(s = "auto") {
 if (s === "auto") {
  window.vam = ee();
  return
 }
 window.vam = s
}

function ve() {
 return (Z() ? window.vam : ee()) || "production"
}

function W() {
 return ve() === "development"
}

function ke(s) {
 return s.scriptSrc ? E(s.scriptSrc) : W() ? "https://va.vercel-scripts.com/v1/script.debug.js" : s.basePath ? E(`${s.basePath}/insights/script.js`) : "/_vercel/insights/script.js"
}

function ye(s, a) {
 var i;
 let n = s;
 if (a) try {
  n = {
   ...(i = JSON.parse(a)) == null ? void 0 : i.analytics,
   ...s
  }
 } catch {}
 ge(n.mode);
 const t = {
  sdkn: fe + (n.framework ? `/${n.framework}` : ""),
  sdkv: Ne
 };
 return n.disableAutoTrack && (t.disableAutoTrack = "1"), n.viewEndpoint && (t.viewEndpoint = E(n.viewEndpoint)), n.eventEndpoint && (t.eventEndpoint = E(n.eventEndpoint)), n.sessionEndpoint && (t.sessionEndpoint = E(n.sessionEndpoint)), W() && n.debug === !1 && (t.debug = "false"), n.dsn && (t.dsn = n.dsn), n.endpoint ? t.endpoint = n.endpoint : n.basePath && (t.endpoint = E(`${n.basePath}/insights`)), {
  beforeSend: n.beforeSend,
  src: ke(n),
  dataset: t
 }
}

function E(s) {
 return s.startsWith("http://") || s.startsWith("https://") || s.startsWith("/") ? s : `/${s}`
}

function we(s = {
 debug: !0
}, a) {
 var i;
 if (!Z()) return;
 const {
  beforeSend: n,
  src: t,
  dataset: d
 } = ye(s, a);
 if (be(), n && ((i = window.va) == null || i.call(window, "beforeSend", n)), document.head.querySelector(`script[src*="${t}"]`)) return;
 const c = document.createElement("script");
 c.src = t;
 for (const [r, u] of Object.entries(d)) c.dataset[r] = u;
 c.defer = !0, c.onerror = () => {
  const r = W() ? "Please check if any ad blockers are enabled and try again." : "Be sure to enable Web Analytics for your project and deploy again. See https://vercel.com/docs/analytics/quickstart for more information.";
  console.log(`[Vercel Web Analytics] Failed to load script from ${t}. ${r}`)
 }, document.head.appendChild(c)
}

function Ie({
 route: s,
 path: a
}) {
 var i;
 (i = window.va) == null || i.call(window, "pageview", {
  route: s,
  path: a
 })
}

function Ae() {
 if (!(typeof process > "u" || typeof q > "u")) return q.REACT_APP_VERCEL_OBSERVABILITY_BASEPATH
}

function Ee() {
 if (!(typeof process > "u" || typeof q > "u")) return q.REACT_APP_VERCEL_OBSERVABILITY_CLIENT_CONFIG
}

function Le(s) {
 return m.useEffect(() => {
  var a;
  s.beforeSend && ((a = window.va) == null || a.call(window, "beforeSend", s.beforeSend))
 }, [s.beforeSend]), m.useEffect(() => {
  we({
   framework: s.framework || "react",
   basePath: s.basePath ?? Ae(),
   ...s.route !== void 0 && {
    disableAutoTrack: !0
   },
   ...s
  }, s.configString ?? Ee())
 }, []), m.useEffect(() => {
  s.route && s.path && Ie({
   route: s.route,
   path: s.path
  })
 }, [s.route, s.path]), null
}
const Ce = [{
  id: "PUBLIC-CONSULT",
  title: "고용노동부 피보험자격 확인과 정정 상담 안내",
  url: "https://1350.moel.go.kr/rtmview.do?id=1000325138",
  verifiedOn: "2026-11-28",
  sha256: "5db239440bc1a8d9cc0ff5827a8d8b84c6aa7d108b3a8dfce3e3c12c9165a8ed",
  scopeNotice: "공개 상담 안내의 확인 절차와 준비자료를 참고합니다. 개별 사업장의 적용 여부와 제출서류는 관할 공단에서 확인하세요."
 }],
 Re = [{
  id: "PUBLIC-CONSULT-PREPARATION",
  documentId: "PUBLIC-CONSULT",
  locator: "피보험자격 확인·정정 절차와 준비자료 안내",
  applicationScope: "가입·정정 여부가 불분명할 때 상담 준비"
 }],
 Qe = {
  title: "Q2를 확인할 때 준비할 자료",
  body: "근로계약서에서 근로 시작일·주당 약정 근로시간을, 급여대장에서 보수 지급내역을 먼저 확인하세요. 가입 여부나 신고내용이 불명확하면 공단 또는 대행기관에 확인 절차와 필요한 자료를 문의하세요.",
  note: "이 자료는 상담 준비를 위한 안내입니다. 이 화면에는 올리지 않으며, 모든 사업장에 일괄 제출 의무가 있다는 뜻은 아닙니다.",
  sourceId: "PUBLIC-CONSULT",
  sourceRefs: ["PUBLIC-CONSULT-PREPARATION"]
 },
 Se = [{
  id: "PUBLIC-CANCEL",
  name: "신고내용 취소에 필요한 서식 확인",
  whenToUse: "기존 신고 자체를 취소해야 하는 경우 공단에 처리 방법을 확인합니다.",
  preparation: "취소할 신고내역·사유와 사실관계를 확인할 근로계약서·급여대장 등",
  sourceId: "PUBLIC-SERVICE",
  sourceRefs: [],
  originalDownloadAvailable: !1,
  autofillAvailable: !1
 }, {
  id: "PUBLIC-CORRECTION",
  name: "신고내용 정정에 필요한 서식 확인",
  whenToUse: "취득·상실일 등 이미 신고한 내용을 바로잡아야 하는 경우",
  preparation: "정정 전·후 내용과 사유, 변경 사실을 확인할 근로계약서·급여대장 등",
  sourceId: "PUBLIC-SERVICE",
  sourceRefs: [],
  originalDownloadAvailable: !1,
  autofillAvailable: !1
 }, {
  id: "PUBLIC-DAILY-CORRECTION",
  name: "일용근로내용 정정과 취소 서식 확인",
  whenToUse: "일용근로자의 근로내용을 고치거나 취소해야 하는 경우",
  preparation: "변경 전·후 신고내역·사유와 근로일을 확인할 근로계약서·작업일지·노무비명세서 등. 최신 서식과 작성방법은 공단에 확인하세요.",
  sourceId: "PUBLIC-SERVICE",
  sourceRefs: [],
  originalDownloadAvailable: !1,
  autofillAvailable: !1
 }],
 O = {
  documents: Ce,
  references: Re,
  consultationPreparation: Qe,
  forms: Se
 },
 _ = "모름",
 g = "2026.12.10. 기준 (2027.1.1. 시행 대비)",
 I = "본 서비스는 안내용이며 법적 판단이 아닙니다.",
 M = "이 진단은 근로자를 고용한 사업장 기준입니다. 예술인·노무제공자는 별도 안내를 확인하세요.",
 Q = "시행령안 기준(미공포)",
 N = "1588-0075",
 L = "1350",
 k = "https://total.comwel.or.kr",
 se = [{
  id: "daily",
  label: "일용근로자",
  basis: "고용보험법 제10조제2항제1호"
 }, {
  id: "three-months",
  label: "해당 사업에서 3개월 이상 계속하여 근로를 제공하는 근로자",
  basis: "고용보험법 제10조제2항제2호"
 }, {
  id: "multi-sum",
  label: "둘 이상 사업에 동시에 고용되어 같은 기간의 보수를 합산해 소득기준 이상이고, 본인이 합산을 신청한 근로자",
  basis: "고용보험법 제10조제2항제3호"
 }],
 De = {
  "LAW-EI-10": {
   id: "LAW-EI-10",
   label: "고용보험법 제10조 (법률 제21473호)"
  },
  "LAW-EI-ADD2": {
   id: "LAW-EI-ADD2",
   label: "고용보험법 부칙 제2조(경과조치)"
  },
  "LAW-COL": {
   id: "LAW-COL",
   label: "고용산재보험료징수법 (법률 제21472호)"
  },
  "DEC-19-7": {
   id: "DEC-19-7",
   label: "징수법 시행령 안 제19조의7 (입법예고안, 미공포)"
  },
  "DEC-46": {
   id: "DEC-46",
   label: "징수법 시행령 안 제46조·제52조 (입법예고안, 미공포)"
  },
  "PUBLIC-CONSULT": {
   id: "PUBLIC-CONSULT",
   label: "고용노동부 공개 상담 안내와 준비자료"
  },
  "PUBLIC-SERVICE": {
   id: "PUBLIC-SERVICE",
   label: "근로복지공단 토탈서비스·1588-0075 확인"
  }
 };

function Te(s) {
 var a;
 return ((a = De[s]) == null ? void 0 : a.label) ?? s
}
const v = O.consultationPreparation;

function w(s, a = []) {
 return s.split(",").map(i => i.trim()).filter(Boolean).map(i => {
  const n = Te(i),
   t = O.references.filter(c => c.documentId === i && a.includes(c.id)).map(c => c.locator),
   d = t.length ? ` ${t.join("·")}` : "";
  return n === i ? i : `${n}${d} (${i})`
 }).join(" / ")
}

function qe(s) {
 const a = [];
 for (const i of s) {
  if (!i.sourceId || typeof i.sourceId != "string" || !i.sourceId.trim()) {
   console.warn(`[engine] sourceId가 없는 규칙을 제외합니다: ${i.id??"unknown"}`);
   continue
  }
  i.status !== "inactive" && a.push(i)
 }
 return a
}

function G(s, a) {
 return s.includes("2026년 12월") ? 10 : s.includes("2027년 1월 1일") && !s.includes("상시") ? 20 : s.includes("2027년 1월") ? 25 : s.includes("다음 달 15일") ? 28 : s.includes("다음달 말일") || s.includes("다음 달 말일") || s.includes("매월") ? 30 : s.includes("2027년 3월 15일") ? 32 : s.includes("3월 31일") ? 35 : s.includes("상시") ? 40 : a === "tbd" || s.includes("확인 중") || s.includes("미공포") ? 50 : 60
}

function Y(s) {
 return s.kind === "notice"
}

function H(s) {
 return {
  tasks: s.filter(a => !Y(a)),
  notices: s.filter(a => Y(a))
 }
}

function Oe(s, a) {
 const i = new Set(a);
 return Object.keys(s.when).some(n => i.has(n))
}

function Pe(s, a, i) {
 const n = a.filter(o => s[o] === _),
  t = qe(i),
  d = i.filter(o => {
   var x;
   return o.status === "inactive" && !!((x = o.sourceId) != null && x.trim()) && !!o.when
  }).filter(o => Object.entries(o.when).every(([x, b]) => s[x] !== _ && b.includes(s[x] ?? ""))),
  c = a.filter(o => d.some(x => Object.prototype.hasOwnProperty.call(x.when, o))),
  r = d.some(o => Object.keys(o.when).length === 0),
  u = t.filter(o => !Oe(o, n)).filter(o => Object.entries(o.when).every(([x, b]) => {
   const p = s[x];
   return typeof p == "string" && p !== _ && b.includes(p)
  })).sort((o, x) => {
   const b = G(o.deadline, o.status) - G(x.deadline, x.status);
   return b !== 0 ? b : o.id.localeCompare(x.id)
  });
 if (n.length > 0) {
  const o = [];
  for (const b of u) b.mistake && !o.includes(b.mistake) && o.push(b.mistake);
  const x = H(u);
  return {
   needsConsultation: !0,
   consultationReason: "unknown",
   unknownQuestionIds: n,
   inactiveQuestionIds: c,
   inactiveAlways: r,
   tasks: x.tasks,
   notices: x.notices,
   mistakes: o,
   hasTbd: u.some(b => b.status === "tbd")
  }
 }
 if (u.length === 0) return {
  needsConsultation: !0,
  consultationReason: d.length ? "inactive" : "no_match",
  unknownQuestionIds: [],
  inactiveQuestionIds: c,
  inactiveAlways: r,
  tasks: [],
  notices: [],
  mistakes: [],
  hasTbd: !1
 };
 const j = [];
 for (const o of u) o.mistake && !j.includes(o.mistake) && j.push(o.mistake);
 const l = H(u);
 return {
  needsConsultation: d.length > 0,
  consultationReason: d.length > 0 ? "inactive" : null,
  unknownQuestionIds: [],
  inactiveQuestionIds: c,
  inactiveAlways: r,
  tasks: l.tasks,
  notices: l.notices,
  mistakes: j,
  hasTbd: u.some(o => o.status === "tbd")
 }
}
const Ue = ["국세청에 간이지급명세서를 매월 제출하는지 확인", "2026년에 지급한 보수총액 신고 준비", "월 보수 신고 담당자와 자료 전달 일정 정하기", "단시간 근로자의 근로시간과 월 보수를 함께 확인", "기존 가입자의 자격 유지 대상 확인", "일용근로자와 3개월 이상 계속 근로자 구분", "복수 사업장 근로자에게 본인 보수 합산 신청 안내", "일용·건설·벌목업의 별도 신고 절차 확인", "대행기관 위탁 범위에 월 보수 신고가 포함되는지 확인", "사용할 신고 경로와 인증서·프로그램 준비"],
 Fe = ["공단 월 보수 신고로 인정되는 범위는 시행령안 기준(미공포)입니다. 누락·오류와 다른 신고는 별도 확인합니다.", "신고기한은 2027년 3월 15일입니다. 건설·벌목업 등 개산·확정 보험료 대상은 별도 기한을 확인합니다.", "신고기한(보수를 지급한 달의 다음달 말일)과 과태료는 시행령안 기준(미공포)입니다.", "주 15시간 미만이면서 월 보수 80만 원 이상인 근로자의 취득신고를 준비합니다. 80만 원은 시행령안 기준(미공포)입니다.", "2027.1.1. 전 가입자는 새 소득기준 미달만으로 임의 상실신고하지 않습니다. 최초 이직 전 자격 유지 조건을 확인합니다.", "일용·해당 사업 3개월 이상 계속 근로자는 소득기준 미만이어도 적용됩니다(고용보험법 제10조제2항).", "합산 가입은 근로자 본인이 신청합니다. 합산 기준 금액 80만 원은 시행령안 기준(미공포)입니다.", "건설업(건설장비운영업 제외)·벌목업은 개산·확정 보험료 체계이며, 일용근로자는 근로내용 확인신고 등 별도 절차를 확인합니다.", "위탁 중인 경우 대행기관과 담당자·전달자료·마감일을 협의합니다.", "전자신고·서면 허용 범위는 확정 안내를 확인하고, 인증서와 프로그램의 2027년 서식 업데이트를 점검합니다."],
 ae = {
  items: Ue,
  notes: Fe
 },
 _e = [{
  id: "FAQ-1",
  question: "2027.1.1.부터 보수총액 신고가 완전히 없어지나요?",
  answer: "연 1회 보수총액 신고는 월 보수 신고 체계로 전환됩니다. 다만 2026년에 지급한 보수총액은 징수법(법률 제21472호) 부칙 제2조에 따라 2027년 3월 15일까지 공단에 한 번 더 신고해야 합니다. 건설업·벌목업 등 개산·확정 보험료 대상은 해당 체계의 기한을 따로 확인하세요.",
  sourceId: "LAW-COL",
  status: "confirmed"
 }, {
  id: "FAQ-2",
  question: "주 15시간 미만 초단시간 근로자도 고용보험에 가입해야 하나요?",
  answer: "2027.1.1.부터 적용 제외 기준이 소정근로시간에서 대통령령으로 정하는 소득기준으로 바뀌며, 고용노동부 입법예고안·보도자료(2026.7.10.)는 그 기준을 월 보수 80만 원으로 제시했습니다(시행령안 기준(미공포), 확정 시행령 재확인). 주 15시간 미만이어도 월 보수가 그 기준 이상이면 적용 대상입니다. 다만 일용근로자와 해당 사업에서 3개월 이상 계속 근로하는 사람은 소득기준 미만이어도 고용보험법 제10조제2항에 따라 적용됩니다. 취득신고는 원칙적으로 사유 발생일이 속하는 달의 다음 달 15일까지이나, 시행일 전환 시점의 취득일 해석은 공단 안내를 확인해야 합니다.",
  sourceId: "LAW-EI-10",
  status: "tbd"
 }, {
  id: "FAQ-3",
  question: "2027년 전부터 가입된 월 보수 80만 원 미만 근로자는 상실신고해야 하나요?",
  answer: "아닙니다. 고용보험법(법률 제21473호) 부칙 제2조에 따라, 2027.1.1. 이전부터 피보험자격을 취득한 근로자는 새 소득기준을 충족하지 못하게 되어도 최초로 이직하기 전까지 종전 규정에 따라 자격이 유지됩니다. 임의 상실신고를 하지 마세요. 소득기준 금액(월 80만 원)은 시행령안 기준(미공포)입니다.",
  sourceId: "LAW-EI-ADD2",
  status: "confirmed"
 }, {
  id: "FAQ-4",
  question: "복수 사업장 보수 합산은 사업주나 대행기관이 신청하나요?",
  answer: "복수 사업장 보수 합산 가입은 근로자 본인이 신청하는 절차입니다(고용보험법 제10조제2항제3호). 사업주와 대행기관은 해당 근로자에게 본인 신청 제도를 안내하는 역할을 합니다. 합산 기준 금액(월 80만 원)은 시행령안 기준(미공포)입니다.",
  sourceId: "LAW-EI-10",
  status: "confirmed"
 }, {
  id: "FAQ-5",
  question: "국세청에 매월 지급명세서를 제출하면 공단 월 보수 신고를 안 해도 되나요?",
  answer: "징수법 제16조의10제2항은, 대통령령으로 정하는 근로자에 대해 대통령령으로 정하는 소득세법상 소득자료를 국세 당국에 제출하면 공단 월 보수 신고를 한 것으로 본다고 정합니다. 2026.7.10. 시행령안은 그 근로자를 ‘일용근로자를 제외한 근로자’, 소득자료를 ‘근로소득 간이지급명세서(해당 시 지급명세서)’로 적었습니다(시행령안 기준(미공포)). 본인 제출이든 세무대리인 제출이든, 월별 자료 제출 여부가 기준입니다. 다만 자료 누락·오류로 공단이 월 보수를 확인할 수 없으면 사업주가 공단에 신고해야 하고, 피보험자격 취득·상실 등 다른 신고는 갈음되지 않습니다. 확정 시행령을 재확인하세요.",
  sourceId: "LAW-COL, DEC-19-7",
  status: "tbd"
 }, {
  id: "FAQ-6",
  question: "일용근로자·건설업·벌목업 사업장도 동일하게 월 보수 신고를 하나요?",
  answer: "근로자 유형과 업종에 따라 신고·부과 체계가 다릅니다. 일용근로자는 고용보험법 제10조제2항제1호로 소득기준과 관계없이 적용되고, 근로내용 확인신고(현행 다음 달 15일) 등 별도 경로가 있으며, 시행령안은 월 보수 갈음 대상에서 일용을 제외합니다. 건설업은 기존 신고와 동일합니다. 건설업(건설장비운영업 제외)·벌목업은 징수법 제16조의2제2항·제17조·제19조 및 현행 시행령 제19조의2에 따라 월별 부과가 아닌 개산·확정 보험료 체계이고, 2027년 전환 후에도 이 체계가 유지되어 지금 하던 기존 신고를 그대로 이어가면 됩니다(개산보험료는 원칙적으로 보험연도 3월 31일까지). 2027년 확정 시행령과 공단 업종별 안내를 확인하세요.",
  sourceId: "LAW-EI-10, LAW-COL",
  status: "tbd"
 }, {
  id: "FAQ-7",
  question: "2027년부터 보험료는 어떻게 계산되나요?",
  answer: "2027년부터 고용·산재보험료는 매월 실제 보수를 기준으로 산정됩니다. 자세한 산정 방식은 근로복지공단이 안내할 예정입니다. 자세한 내용은 근로복지공단 콜센터 1588-0075로 확인해 주세요. 제도 일반 문의는 고용노동부 고객상담센터 1350을 이용할 수 있습니다.",
  sourceId: "LAW-COL",
  status: "confirmed"
 }, {
  id: "FAQ-8",
  question: "신규 채용·계약 변경·퇴사 시 취득일과 상실일은 어떻게 확인하나요?",
  answer: "근로 시작일과 계약 변경 내용, 실제 이직일을 구분해 근로계약서와 신고내역을 확인하세요. 취득·상실일은 적용 사유에 따라 달라질 수 있으므로, 2027년 전환 시점이나 계약 변경 사례는 공단 또는 대행기관에 확인하세요. 모든 근로자의 취득일을 전환일로 일괄 결정하지 마세요.",
  sourceId: "PUBLIC-SERVICE",
  status: "tbd"
 }, {
  id: "FAQ-9",
  question: "근로시간·보수나 가입 여부가 불분명하면 무엇을 준비하나요?",
  answer: "근로계약서의 근로 시작일·주당 약정 근로시간과 급여대장의 지급내역을 먼저 확인하세요. 가입 여부나 신고내용이 사실과 다르면 공단에 피보험자격 확인·정정 절차와 필요한 자료를 문의하세요. 이 안내는 상담 준비용이며 모든 사업장에 자료를 일괄 제출하도록 요구하는 것은 아닙니다.",
  sourceId: "PUBLIC-CONSULT",
  status: "confirmed",
  sourceRefs: ["PUBLIC-CONSULT-PREPARATION"]
 }, {
  id: "FAQ-10",
  question: "이미 신고한 취득일·상실일·근로일에 오류가 있으면 어떤 서식을 쓰나요?",
  answer: "정정하거나 취소할 신고내역, 변경 전·후 내용과 사유, 사실관계를 확인할 근로계약서·급여대장 등을 준비하세요. 일용근로자의 근로일은 작업일지·노무비명세서 등 원자료와 대조합니다. 적용되는 최신 서식과 제출 방법은 고용·산재보험 토탈서비스 또는 관할 공단 지사에서 확인하세요. 처리기간과 신청기한은 서로 구분해 확인합니다.",
  sourceId: "PUBLIC-SERVICE",
  status: "tbd"
 }, {
  id: "FAQ-11",
  question: "고용정보 신고는 반드시 토탈서비스로 해야 하나요?",
  answer: "2027년 월 보수 신고는 징수법 제16조의10제8항의 전자신고 원칙과 대통령령에 따른 서면 신고 예외를 함께 확인해야 합니다. 시행령안의 대상·기준은 확정 원문을 확인하세요. 고용정보 신고와 월 보수 신고를 같은 절차로 단정하지 말고, 사용할 경로와 서식을 공단 또는 대행기관에 확인하세요.",
  sourceId: "LAW-COL, DEC-19-7",
  status: "tbd"
 }, {
  id: "FAQ-12",
  question: "2027년에 월 보수를 제때 신고하지 못하면 보험료는 어떻게 매기나요?",
  answer: "2027년에 한해 적용되는 월별보험료 산정 특례가 있습니다. 고용산재보험료징수법(법률 제21472호) 부칙 제3조에 따라, 월 보수를 신고하지 않았거나 신고한 것으로 볼 수 없는 사업장은 2026년 보수총액 신고자료 등으로 산정한 개인별 월평균보수를 기준으로 보험료를 산정합니다. 이 특례에서는 제17조의 개산보험료 신고·납부 대상 근로자와 일용근로자를 제외합니다. 월 보수 신고 의무가 면제되는 것은 아니므로, 해당 대상과 신고 필요사항을 공단에 확인하세요.",
  sourceId: "LAW-COL",
  status: "confirmed"
 }, {
  id: "FAQ-13",
  question: "달 중간에 근로자를 채용하거나 고용관계가 바뀌면 보험료는 언제부터 산정하나요?",
  answer: "월 중 근로자를 새로 고용한 경우에는 고용산재보험료징수법(법률 제21472호) 제16조의4에 따라 그 사유가 발생한 날부터 월별보험료를 산정합니다. 다른 사업으로의 전보나 휴직 종료 등의 경우에도 조문에 열거된 사유와 실제 발생일을 확인해야 합니다. 퇴사 때까지 모두 같은 방식으로 처리하거나 “이직한 날부터 산정”하는 것으로 해석하지 마세요. 퇴사·종료 시의 적용 기간과 구체적인 계산은 공단에 확인하세요.",
  sourceId: "LAW-COL",
  status: "confirmed"
 }, {
  id: "FAQ-14",
  question: "대행기관에 위탁하면 월 보수 신고도 대행기관이 처리하나요?",
  answer: "위탁 계약에 월 보수 신고가 들어 있는지 먼저 확인하세요. 징수법 시행령안 제46조는 보험사무대행기관에 위임하는 보험사무에 월 보수 등의 신고를 넣도록 하고 있습니다(시행령안 기준(미공포)). 다만 기존 위탁 계약이 자동으로 월 보수 신고까지 포함하는 것은 아니므로, 대행기관과 ① 월 보수 신고 처리 여부 ② 매월 급여자료 전달일 ③ 정정·접수 확인 담당자를 정해 두세요. 확정 시행령이 공포되면 근로복지공단이 대행기관용 안내를 따로 낼 예정이니, 그때 위탁 범위를 한 번 더 확인하세요.",
  sourceId: "DEC-46",
  status: "tbd"
 }, {
  id: "FAQ-15",
  question: "위탁 사업장에서 매월 대행기관에 보내야 하는 자료는 무엇인가요?",
  answer: "① 근로자별 급여대장(보수 귀속월, 실제 지급일, 지급총액, 비과세 항목) ② 국세청에 제출한 간이지급명세서(근로소득) 제출 내역 ③ 입·퇴사자와 계약 변경 명단입니다. 월 보수 신고기한은 보수를 지급한 달의 다음 달 말일(시행령안 기준·미공포)이므로, 급여 지급일 다음 5영업일 안에 자료를 넘기는 식으로 전달일을 고정해 두면 마감일에 몰리지 않습니다. 누락 월이 없는지 매월 같은 방식으로 대조하세요.",
  sourceId: "LAW-COL, DEC-19-7",
  status: "tbd"
 }, {
  id: "FAQ-16",
  question: "월 보수를 신고하지 않거나 늦게 신고하면 어떻게 되나요?",
  answer: "징수법 제50조에 따라 신고 의무 위반에는 과태료가 부과될 수 있고, 구체적 금액은 시행령 별표 개정안에서 정해집니다(시행령안 기준(미공포)). 2027년에 한해 적용되는 특례로, 월 보수를 신고하지 않았거나 신고한 것으로 볼 수 없는 사업장은 2026년 보수총액 신고자료 등으로 산정한 개인별 보수로 보험료를 매깁니다(징수법 부칙 제3조). 신고 의무가 면제되는 것은 아니므로, 누락이 확인되면 공단에 신고 방법과 가산 여부를 바로 문의하세요.",
  sourceId: "LAW-COL, DEC-19-7",
  status: "tbd"
 }, {
  id: "FAQ-17",
  question: "대행 수수료와 문의처는 어떻게 확인하나요?",
  answer: "보험사무대행 수수료는 공단이 정하는 금액이 아니라 대행기관과 사업주가 맺는 계약 사항입니다. 위탁 범위(월 보수 신고 포함 여부), 월 자료 건수, 정정·취소 업무 포함 여부를 계약서에 적어 두고, 매년 위탁 범위가 바뀌지 않았는지 확인하세요. 제도·신고 상담은 근로복지공단 1588-0075(평일 09:00~18:00), 고용·노동 제도 상담은 고용노동부 1350, 전자신고는 고용·산재보험 토탈서비스(total.comwel.or.kr)에서 확인할 수 있습니다.",
  sourceId: "PUBLIC-SERVICE",
  status: "confirmed"
 }],
 X = _e,
 K = ae.items,
 J = [{
  id: "faq-coverage",
  title: "가입과 자격",
  ids: ["FAQ-2", "FAQ-3", "FAQ-4", "FAQ-8", "FAQ-9"]
 }, {
  id: "faq-reporting",
  title: "보수와 신고",
  ids: ["FAQ-1", "FAQ-5", "FAQ-6", "FAQ-7"]
 }, {
  id: "faq-practice",
  title: "정정과 실무",
  ids: ["FAQ-10", "FAQ-11", "FAQ-12", "FAQ-13"]
 }, {
  id: "faq-agency",
  title: "대행기관 실무",
  ids: ["FAQ-14", "FAQ-15", "FAQ-16", "FAQ-17"]
 }];

function Be() {
 const s = m.useMemo(() => "/checklist.xlsx", []),
  [a, i] = m.useState(!1);
 return e.jsxs("section", {
  className: "page-stack",
  "aria-labelledby": "agency-heading",
  children: [e.jsxs("div", {
   className: "card no-print",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "agency-heading",
    className: "page-title",
    children: "보험사무대행기관 자료실"
   }), e.jsx("p", {
    className: "lead-text",
    children: "위탁 사업장과 준비자료·전달 일정·신고 담당자를 함께 확인하세요."
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "자료실 바로가기",
    children: [e.jsx("a", {
     href: "#agency-resources-heading",
     children: "대행기관 실무자료"
    }), e.jsx("a", {
     href: "#faq-heading",
     children: "자주 묻는 질문"
    }), e.jsx("a", {
     href: "#checklist-preview-toggle",
     children: "점검표 미리보기"
    })]
   }), e.jsxs("div", {
    className: "button-group print-action-row",
    children: [e.jsx("a", {
     className: "btn btn-primary",
     href: s,
     download: "우리사업장-전환-점검표.xlsx",
     children: "점검표 받기 · 엑셀"
    }), e.jsx("a", {
     className: "btn btn-secondary",
     href: "/handouts/checklist.pdf",
     target: "_blank",
     rel: "noopener noreferrer",
     children: "점검표 보기·인쇄 (A4 PDF)"
    }), e.jsx("p", {
     className: "print-hint",
     children: "엑셀로 작성하거나 PDF로 인쇄해 함께 점검하세요."
    })]
   })]
  }), e.jsxs("section", {
   className: "card agency-resources no-print",
   "aria-labelledby": "agency-resources-heading",
   children: [e.jsx("h2", {
    id: "agency-resources-heading",
    className: "section-heading",
    children: "대행기관 실무자료"
   }), e.jsxs("ul", {
    className: "agency-checkpoints",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "준비자료"
     }), e.jsx("span", {
      children: "급여자료와 국세청 제출 내역을 확인합니다."
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "전달 일정"
     }), e.jsx("span", {
      children: "자료를 보낼 날짜와 누락 월을 정합니다."
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "담당 업무"
     }), e.jsx("span", {
      children: "위탁 범위와 정정·접수 확인 담당자를 정합니다."
     })]
    })]
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "대행기관 실무자료 바로가기",
    children: [e.jsx("a", {
     href: s,
     download: "우리사업장-전환-점검표.xlsx",
     children: "사업장 배포용 점검표"
    }), e.jsx("a", {
     href: "#forms-heading",
     children: "신고내용 정정·취소 서식 안내"
    }), e.jsx("a", {
     href: "#faq-practice",
     children: "정정과 실무 Q&A"
    })]
   })]
  }), e.jsxs("section", {
   className: "card no-print",
   "aria-labelledby": "faq-heading",
   children: [e.jsx("h2", {
    id: "faq-heading",
    className: "section-heading",
    children: "자주 묻는 질문 (FAQ)"
   }), X.some(n => n.status === "inactive") && e.jsxs("p", {
    className: "body-text",
    children: ["일부 안내가 중지되었습니다. ", e.jsx("a", {
     href: "#agency-contact-heading",
     children: "상담 문의처"
    }), "에서 확인해 주세요."]
   }), e.jsx("nav", {
    className: "quick-links",
    "aria-label": "Q&A 주제 선택",
    children: J.map(n => e.jsx("a", {
     href: `#${n.id}`,
     children: n.title
    }, n.id))
   }), J.map(n => e.jsxs("section", {
    className: "faq-group",
    "aria-labelledby": n.id,
    children: [e.jsx("h3", {
     id: n.id,
     className: "task-title",
     children: n.title
    }), e.jsx("div", {
     className: "faq-list",
     children: X.filter(t => t.status !== "inactive" && n.ids.includes(t.id)).map(t => e.jsxs("details", {
      id: t.id.toLowerCase(),
      className: "faq-item",
      children: [e.jsxs("summary", {
       className: "faq-summary",
       children: [e.jsx("span", {
        className: "faq-question",
        children: t.question
       })]
      }), e.jsxs("div", {
       className: "faq-body",
       children: [e.jsx("p", {
        children: t.answer
       }), e.jsx("p", {
        className: "faq-next",
        children: "확정 시행령이 공포되면 근로복지공단 안내로 이 답을 갱신합니다. 그 전에는 고용·산재보험 토탈서비스 공지와 근로복지공단 1588-0075에서 확인하세요."
       }), t.status === "confirmed" && t.answer.includes("미공포") && e.jsx("p", {
        className: "draft-note",
        children: "법률상 원칙과 별개로, 금액 등 세부 기준은 확정 시행령을 확인하세요."
       }), e.jsxs("p", {
        className: "faq-source",
        children: ["근거: ", w(t.sourceId, t.sourceRefs)]
       })]
      })]
     }, t.id))
    })]
   }, n.id))]
  }), e.jsxs("section", {
   className: "card no-print",
   "aria-labelledby": "forms-heading",
   children: [e.jsx("h2", {
    id: "forms-heading",
    className: "section-heading",
    children: "취득·상실 신고를 바로잡을 때"
   }), O.documents.map(n => e.jsxs("div", {
    children: [e.jsxs("p", {
     className: "body-text",
     children: [e.jsx("strong", {
      children: n.title
     }), e.jsx("br", {}), e.jsx("a", {
      href: n.url,
      target: "_blank",
      rel: "noreferrer",
      children: "공식 안내 원문 보기"
     }), " · 확인일 ", n.verifiedOn]
    }), e.jsx("p", {
     className: "disclaimer-small",
     children: n.scopeNotice
    })]
   }, n.id)), e.jsx("div", {
    className: "faq-list",
    children: O.forms.map(n => e.jsxs("details", {
     className: "faq-item",
     children: [e.jsx("summary", {
      className: "faq-summary",
      children: e.jsx("span", {
       className: "faq-question",
       children: n.name
      })
     }), e.jsxs("div", {
      className: "faq-body",
      children: [e.jsxs("p", {
       children: [e.jsx("strong", {
        children: "사용할 때:"
       }), " ", n.whenToUse]
      }), e.jsxs("p", {
       children: [e.jsx("strong", {
        children: "준비할 자료:"
       }), " ", n.preparation]
      }), e.jsxs("p", {
       className: "faq-source",
       children: ["근거: ", w(n.sourceId, n.sourceRefs)]
      })]
     })]
    }, n.id))
   }), e.jsxs("p", {
    className: "body-text",
    children: ["서식 작성은 ‘표준서식 작성’ 화면에서 준비하고, 실제 신청은", " ", e.jsx("a", {
     href: k,
     target: "_blank",
     rel: "noreferrer",
     children: "고용·산재보험 토탈서비스"
    }), " ", "또는 관할 공단 지사에서 해당 서식을 확인해 진행하세요. 위의 점검표(xlsx)는 사업장 준비용이며 신청서가 아닙니다."]
   })]
  }), e.jsxs("section", {
   className: "card contact-card no-print",
   "aria-labelledby": "agency-contact-heading",
   children: [e.jsx("h2", {
    id: "agency-contact-heading",
    className: "section-heading",
    children: "문의처"
   }), e.jsxs("ul", {
    className: "contact-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로복지공단 콜센터:"
     }), " ", N, " (유료, 평일 09:00~18:00)"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용노동부 고객상담센터:"
     }), " ", L, " (유료, 평일 09:00~18:00)"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용·산재보험 토탈서비스:"
     }), " ", e.jsx("a", {
      href: k,
      target: "_blank",
      rel: "noreferrer",
      children: k
     })]
    })]
   })]
  }), e.jsxs("button", {
   type: "button",
   id: "checklist-preview-toggle",
   className: "checklist-toggle no-print",
   "aria-expanded": a,
   "aria-controls": "checklist-preview",
   onClick: () => i(n => !n),
   children: [e.jsx("span", {
    children: "사업장 점검표 미리보기"
   }), e.jsxs("small", {
    children: [K.length, "항목 · ", a ? "접기" : "펼치기"]
   })]
  }), e.jsxs("section", {
   id: "checklist-preview",
   className: `card print-section checklist-print${a?"":" preview-collapsed"}`,
   "aria-labelledby": "checklist-heading",
   children: [e.jsxs("div", {
    className: "checklist-header",
    children: [e.jsx("h2", {
     id: "checklist-heading",
     className: "section-heading",
     children: "2027.1.1. 소득기반 전환 사업장 점검표"
    }), e.jsx("p", {
     className: "checklist-sub",
     children: g
    })]
   }), e.jsx("table", {
    className: "meta-table",
    "aria-label": "사업장 기입란",
    children: e.jsxs("tbody", {
     children: [e.jsxs("tr", {
      children: [e.jsx("th", {
       scope: "row",
       children: "사업장명"
      }), e.jsx("td", {
       className: "blank-cell",
       "aria-label": "빈칸 (인쇄 후 직접 기입)",
       children: " "
      })]
     }), e.jsxs("tr", {
      children: [e.jsx("th", {
       scope: "row",
       children: "점검일"
      }), e.jsx("td", {
       children: "202   년     월     일"
      })]
     }), e.jsxs("tr", {
      children: [e.jsx("th", {
       scope: "row",
       children: "담당자 / 대행기관"
      }), e.jsx("td", {
       className: "blank-cell",
       "aria-label": "빈칸 (인쇄 후 직접 기입)",
       children: " "
      })]
     })]
    })
   }), e.jsxs("table", {
    className: "checklist-table",
    children: [e.jsx("thead", {
     children: e.jsxs("tr", {
      children: [e.jsx("th", {
       scope: "col",
       className: "col-num",
       children: "번호"
      }), e.jsx("th", {
       scope: "col",
       children: "점검 항목"
      }), e.jsx("th", {
       scope: "col",
       className: "col-check",
       children: "확인"
      })]
     })
    }), e.jsx("tbody", {
     children: K.map((n, t) => e.jsxs("tr", {
      children: [e.jsx("td", {
       className: "col-num",
       children: t + 1
      }), e.jsxs("td", {
       children: [e.jsx("strong", {
        children: n
       }), e.jsx("span", {
        className: "checklist-item-note",
        children: ae.notes[t]
       })]
      }), e.jsxs("td", {
       className: "col-check",
       children: [e.jsx("span", {
        children: "□ 완료"
       }), e.jsx("span", {
        children: "□ 확인 필요"
       }), e.jsx("span", {
        children: "□ 해당 없음"
       })]
      })]
     }, n))
    })]
   }), e.jsxs("p", {
    className: "disclaimer-small",
    children: [I, " 사업장명은 인쇄·내려받은 파일에만 직접 기입하세요."]
   })]
  })]
 })
}

function $e() {
 return e.jsxs("section", {
  className: "page-stack",
  "aria-labelledby": "consult-page-heading",
  children: [e.jsxs("div", {
   className: "card card-consult",
   children: [e.jsx("span", {
    className: "badge badge-tbd",
    children: "상담 필요"
   }), e.jsx("h1", {
    id: "consult-page-heading",
    className: "page-title",
    children: "정확한 안내를 위해 상담이 필요합니다"
   }), e.jsx("p", {
    className: "lead-text",
    children: "‘모름’으로 선택한 항목, 안내가 중지된 항목이나 확정 안내가 어려운 예외 조합은 추정하지 않습니다. 아래 문의처에서 확인하신 뒤 다시 진단해 주세요."
   }), e.jsx("p", {
    className: "version-line",
    children: g
   })]
  }), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "consult-preparation-heading",
   children: [e.jsx("h2", {
    id: "consult-preparation-heading",
    className: "section-heading",
    children: "근로시간·보수·가입 여부를 확인할 때"
   }), e.jsx("p", {
    className: "body-text",
    children: v.body
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: v.note
   }), e.jsxs("p", {
    className: "faq-source",
    children: ["확인자료 근거: ", w(v.sourceId, v.sourceRefs)]
   })]
  }), e.jsxs("section", {
   className: "card contact-card",
   "aria-labelledby": "consult-contact-heading",
   children: [e.jsx("h2", {
    id: "consult-contact-heading",
    className: "section-heading",
    children: "문의처"
   }), e.jsxs("ul", {
    className: "contact-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로복지공단 콜센터:"
     }), " ", N, " (유료, 평일 09:00~18:00) — 고용보험료 납부·사업장 문의, 피보험자격, 산재보험"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용노동부 고객상담센터:"
     }), " ", L, " (유료, 평일 09:00~18:00) — 고용·노동 제도 상담"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용·산재보험 토탈서비스:"
     }), " ", e.jsx("a", {
      href: k,
      target: "_blank",
      rel: "noreferrer",
      children: k
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "보험사무대행기관·세무대리인:"
     }), " 위탁 범위 및 월별 급여자료 전달 일정 확인"]
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: I
   })]
  }), e.jsxs("div", {
   className: "button-group",
   children: [e.jsx(h, {
    to: "/quiz",
    className: "btn btn-primary",
    children: "다시 진단하기"
   }), e.jsx(h, {
    to: "/agency",
    className: "btn btn-secondary",
    children: "대행기관·FAQ 보기"
   })]
  })]
 })
}
const We = {
 total: {
  id: "total",
  label: "고용·산재보험 토탈서비스에서 연결됨"
 },
 chatbot: {
  id: "chatbot",
  label: "근로복지공단 챗봇에서 연결됨"
 }
};

function Me(s) {
 var n;
 const i = (n = new URLSearchParams(s).get("from")) == null ? void 0 : n.trim().toLowerCase();
 return i === "total" || i === "chatbot" ? We[i] : null
}
function Sv() {
 return e.jsxs("section", {
  className: "card video-box no-print",
  "aria-labelledby": "sv-heading",
  children: [e.jsx("h2", {
   id: "sv-heading",
   className: "section-heading",
   children: "영상으로 먼저 보기"
  }), e.jsxs("p", {
   className: "video-note",
   children: ["34초 소개영상 · 7분 8초 직원 교육영상 · 자막·대본 제공"]
  }), e.jsxs("div", {
   className: "button-group",
   children: [e.jsx("a", {
    className: "btn btn-primary",
    href: "/video",
    children: "7분 8초 직원 교육영상 보기"
   }), e.jsx(h, {
    to: "/how",
    className: "btn btn-secondary",
    children: "이용방법 보기"
   }), e.jsx(h, {
    to: "/forms",
    className: "btn btn-secondary",
    children: "표준서식 작성"
   })]
  }), e.jsx("p", {
   className: "disclaimer-small",
   children: "교육영상은 13쪽으로 구성되며, 자막은 기본으로 나오고 큰 화면 자막과 전체 대본은 필요할 때 버튼으로 볼 수 있습니다. 월 보수 80만 원 등 금액은 시행령안 기준(미공포)입니다."
  })]
 });
}

function Je({
 onStart: s
}) {
 const a = $(),
  [i] = de(),
  n = Me(i.toString()),
  t = () => {
   s(), a("/quiz")
  };
 return e.jsxs("section", {
  className: "page-stack",
  "aria-labelledby": "home-heading",
  children: [e.jsxs("div", {
   className: "card hero-card",
   children: [n && e.jsx("p", {
    className: "entry-pill",
    "data-testid": "entry-channel",
    children: n.label
   }), e.jsx("p", {
    className: "eyebrow",
    children: "2027.1.1. 고용·산재보험 소득기반 전환 대비"
   }), e.jsx("h1", {
    id: "home-heading",
    className: "page-title",
    tabIndex: -1,
    children: "우리 사업장, 무엇이 달라질까요?"
   }), e.jsx("p", {
    className: "lead-text",
    children: "우리 사업장의 준비사항을 알아보고, 필요한 서식을 준비하세요."
   }), e.jsxs("div", {
    className: "service-actions",
    "aria-label": "이용할 기능 선택",
    children: [e.jsx("button", {
     type: "button",
     className: "service-action service-action-primary",
     onClick: t,
     children: e.jsxs("span", {
      className: "action-copy",
      children: [e.jsx("strong", {
       children: "맞춤 안내 받기"
      }), e.jsx("span", {
       children: "기본 질문 4개로 먼저 확인"
      })]
     })
    }), e.jsx("p", {
     className: "action-hint",
     children: "기본 4문항으로 먼저 안내받습니다. 추가 5문항은 선택입니다."
    }), e.jsxs(h, {
     className: "agency-entry",
     to: "/agency",
     children: [e.jsx("strong", {
      children: "보험사무대행기관 자료실"
     }), e.jsx("span", {
      children: "위탁 사업장 점검표 · 자료 전달 일정 · 실무 Q&A"
     })]
    }), e.jsxs("div", {
     className: "preparation-actions",
     children: [e.jsx(h, {
      className: "service-action",
      to: "/forms",
      children: e.jsxs("span", {
       className: "action-copy",
       children: [e.jsx("strong", {
        children: "표준서식 작성"
       }), e.jsx("span", {
        children: "서식 선택 → 값 입력 → 미리보기 → 저장"
       })]
      })
     }), e.jsx(h, {
      className: "service-action",
      to: "/handouts",
      children: e.jsxs("span", {
       className: "action-copy",
       children: [e.jsx("strong", {
        children: "안내문·점검표 내려받기"
       }), e.jsx("span", {
        children: "PDF·엑셀 파일 모음"
       })]
      })
     })]
    })]
   }), e.jsxs("ol", {
    className: "diagnosis-flow",
    "aria-label": "맞춤 안내 이용 순서",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "1. 상황 확인"
     }), e.jsx("span", {
      children: "기본 질문 4개에 답하기"
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "2. 맞춤 안내"
     }), e.jsx("span", {
      children: "제도 변화와 준비사항 이해"
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "3. 자료 준비"
     }), e.jsx("span", {
      children: "안내문·점검표·서식 활용"
     })]
    })]
   }), e.jsx("p", {
    className: "draft-note",
    children: "월 보수 신고서는 입법예고 서식안으로 준비합니다(시행령안·미공포)."
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "바로 이용할 자료",
    children: [e.jsx(h, {
     to: "/guide",
     children: "안내문 먼저 보기"
    }), e.jsx("a", {
     href: "/checklist.xlsx",
     download: "우리사업장_전환점검표.xlsx",
     children: "점검표 받기 · 엑셀"
    }), e.jsx(h, {
     to: "/agency#faq-heading",
     children: "자주 묻는 질문"
    }), e.jsx("a", {
     href: "/video",
     children: "7분 8초 직원 교육영상"
    })]
   })]
  }), e.jsx(Sv, {}), e.jsxs("details", {
   className: "changes-box home-disclosure",
   children: [e.jsx("summary", {
    className: "section-heading",
    children: "2027년부터 바뀌는 점 3가지"
   }), e.jsxs("ol", {
    className: "changes-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "보수총액 신고 폐지 → 월 보수 신고:"
     }), " 연 1회 신고 대신 매월 지급한 보수를 신고합니다. 신고기한은 ", Q, "으로 보수지급일이 속하는 달의 다음달 말일입니다. 2026년에 지급한 보수총액은 2027년 3월 15일까지 한 번 더 신고해야 합니다."]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "적용 기준 전환 (주 15시간 → 소득기준):"
     }), " 근로시간이 아니라 월 보수 기준으로 적용을 판단합니다. 월 보수 80만 원은 ", Q, "입니다. 다만 일용근로자와 해당 사업에서 3개월 이상 계속 근로하는 사람은 소득기준 미만이어도 고용보험법 제10조제2항에 따라 적용됩니다."]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "복수 사업장 보수 합산 본인 신청:"
     }), " 여러 사업장에 동시에 고용된 근로자는 같은 기간의 보수를 합산해 소득기준 이상이면 본인이 직접 가입을 신청할 수 있습니다. 합산 기준 금액(월 80만 원)은 ", Q, "입니다."]
    })]
   })]
  }), e.jsxs("details", {
   className: "card home-disclosure",
   "aria-label": "소득기준과 적용 예외",
   children: [e.jsx("summary", {
    className: "section-heading",
    children: "소득기준과 적용 예외"
   }), e.jsx("p", {
    className: "notice-line",
    children: M
   }), e.jsx("p", {
    className: "notice-line",
    children: "일용근로자·계속 근로자와 여러 사업장의 보수 합산 조건을 함께 확인하세요."
   }), e.jsx("ul", {
    className: "exception-list",
    children: se.map(d => e.jsxs("li", {
     children: [d.label, e.jsx("small", {
      className: "exception-basis",
      children: d.basis
     })]
    }, d.id))
   }), e.jsx(h, {
    to: "/info#sources",
    children: "법령 근거와 안내 기준 보기"
   })]
  }), e.jsxs("div", {
   className: "support-links",
   children: [e.jsx(h, {
    to: "/info#filing",
    children: "공식 접수방법 안내"
   }), e.jsx(h, {
    to: "/info#privacy",
    children: "입력정보·저장 안내"
   })]
  })]
 })
}
const Ze = "/assets/guide-qr-FS80uk36.svg";

function es() {
 const [s, a] = m.useState(""), [i, n] = m.useState("");
 async function t() {
  const d = new URL("/", window.location.origin).href;
  if (a(""), n(""), typeof navigator.share == "function") try {
   await navigator.share({
    title: "우리 사업장 바로알기",
    url: d
   });
   return
  } catch (c) {
   if (c instanceof Error && c.name === "AbortError") return
  }
  try {
   await navigator.clipboard.writeText(d), a("안내 주소를 복사했습니다. 원하는 곳에 붙여넣으세요.")
  } catch {
   n(d), a("아래 주소를 선택해 복사하세요.")
  }
 }
 return e.jsxs("div", {
  className: "share-control no-print",
  children: [e.jsx("button", {
   type: "button",
   className: "btn btn-secondary",
   onClick: () => void t(),
   children: "안내 링크 공유"
  }), e.jsx("span", {
   role: "status",
   className: "share-status",
   children: s
  }), i && e.jsx("input", {
   "aria-label": "공유할 안내 주소",
   readOnly: !0,
   value: i,
   onFocus: d => d.currentTarget.select()
  })]
 })
}
const ss = "https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=14920000010";

function as() {
 return e.jsxs("article", {
  className: "card public-guide",
  "aria-labelledby": "guide-heading",
  children: [e.jsx("p", {
   className: "eyebrow",
   children: "2027년 고용·산재보험 소득기반 전환 안내"
  }), e.jsx("h1", {
   id: "guide-heading",
   className: "page-title",
   children: "사업주 안내문과 신고 서식"
  }), e.jsx("p", {
   className: "lead-text",
   children: "제도 변화와 준비사항을 살펴보고, 안내문을 나누세요."
  }), e.jsxs("div", {
   className: "button-group no-print",
   children: [e.jsx(h, {
    className: "btn btn-primary",
    to: "/quiz",
    children: "우리 사업장 사전진단"
   }), e.jsx("a", {
    className: "btn btn-secondary",
    href: "/handouts/workplace-guide.pdf",
    download: "우리사업장_사업주안내문.pdf",
    "aria-label": "사업주 안내문 PDF 1쪽 받기",
    children: "안내문 받기"
   })]
  }), e.jsxs("section", {
   className: "guide-checklist",
   children: [e.jsx("h2", {
    children: "급여 담당자와 먼저 확인할 일"
   }), e.jsxs("ol", {
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "국세청 제출 내역"
     }), " · 세무대리인에게 “간이지급명세서(근로소득)를 매월 제출했나요?”라고 물어보세요. 직접 제출했다면 제출 내역을 확인하세요."]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "급여 귀속월과 실제 지급일"
     }), " · 1월에 일한 급여를 2월 5일에 줬다면 귀속월은 1월, 실제 지급일은 2월 5일입니다. 급여대장에서 두 항목을 따로 확인하세요."]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로자 유형과 업종"
     }), " · 건설업은 기존 신고와 동일합니다. 상용·일용근로자의 자료를 구분하고, 벌목업 등 특수 업종은 공단에 확인하세요."]
    })]
   }), e.jsxs("aside", {
    className: "guide-print-note",
    children: [e.jsx("h3", {
     children: "표준서식 작성으로 신고 준비하기"
    }), e.jsx("p", {
     children: "서식 선택 → 값 입력 → 미리보기 확인 → 파일 저장·제출 준비 순서로 화면에서 바로 작성합니다. 급여 귀속년월과 실제 지급년월을 나눠 적고, 지급총액과 보험별 월 보수를 구분해 넣으세요."
    }), e.jsx("p", {
     children: "월 보수 신고서는 입법예고 서식안(시행령안·미공포)을 기준으로 화면에 표시합니다. 실제 신고 전에는 근로복지공단 토탈서비스의 공식 서식을 확인하세요."
    })]
   })]
  }), e.jsxs("section", {
   className: "guide-tools no-print",
   "aria-label": "신고 서식 준비 방법 선택",
   children: [e.jsxs("div", {
    className: "guide-tool",
    "aria-labelledby": "sf-prep-heading",
    children: [e.jsx("h2", {
     id: "sf-prep-heading",
     children: "표준서식 작성"
    }), e.jsx("p", {
     children: "서식을 고르고 값을 입력하면 미리보기와 저장 준비까지 한 화면에서 끝납니다."
    }), e.jsx(h, {
     className: "btn btn-secondary",
     to: "/forms",
     children: "표준서식 작성 시작"
    }), e.jsx(h, {
     className: "tool-text-link",
     to: "/info#filing",
     children: "작성 후 공식 접수방법 확인"
    })]
   }), e.jsxs("div", {
    className: "guide-tool",
    children: [e.jsx("h2", {
     children: "안내문·점검표 내려받기"
    }), e.jsx("p", {
     children: "사업주 안내문, 이용안내서, 사용설명서, 전환 점검표를 파일로 받아 쓰세요."
    }), e.jsx(h, {
     className: "btn btn-secondary",
     to: "/handouts",
     children: "내려받기 목록 보기"
    }), e.jsx(h, {
     className: "tool-text-link",
     to: "/agency",
     children: "대행기관 실무자료 보기"
    })]
   }), e.jsx("p", {
    className: "draft-note",
    children: "월 보수 신고서는 입법예고 서식안으로 준비합니다(시행령안·미공포)."
   })]
  }), e.jsxs("section", {
   children: [e.jsx("h2", {
    children: "필요한 자료와 공식 신고처"
   }), e.jsxs("ul", {
    className: "resource-grid",
    children: [e.jsx("li", {
     children: e.jsxs("a", {
      className: "resource-link",
      href: "/checklist.xlsx",
      download: "우리사업장_전환점검표.xlsx",
      children: [e.jsxs("strong", {
       children: ["점검표 받기 ", e.jsx("small", {
        children: "엑셀"
       })]
      }), e.jsx("span", {
       children: "사업장 준비사항을 표시하세요."
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/worker",
      children: [e.jsx("strong", {
       children: "직원 안내문"
      }), e.jsx("span", {
       children: "여러 사업장에서 일하는 직원에게 전달하세요."
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs("a", {
      className: "resource-link",
      href: ss,
      target: "_blank",
      rel: "noreferrer",
      children: [e.jsxs("strong", {
       children: ["일용근로자 신고 안내 ", e.jsx("small", {
        children: "정부24 ↗"
       })]
      }), e.jsx("span", {
       children: "근로내용 확인신고서와 접수 방법"
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs("a", {
      className: "resource-link",
      href: k,
      target: "_blank",
      rel: "noreferrer",
      children: [e.jsxs("strong", {
       children: ["공식 전자신고 ", e.jsx("small", {
        children: "공단 ↗"
       })]
      }), e.jsx("span", {
       children: "고용·산재보험 토탈서비스"
      })]
     })
    }), e.jsx("li", {
     className: "no-print",
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/info#filing",
      children: [e.jsx("strong", {
       children: "서식별 공식 접수방법"
      }), e.jsx("span", {
       children: "공단·국세청 제출 경로와 접수 확인"
      })]
     })
    })]
   })]
  }), e.jsxs("div", {
   className: "guide-contact",
   children: [e.jsx("img", {
    className: "guide-qr",
    src: Ze,
    alt: "우리 사업장 바로알기 접속 QR 코드",
    width: "100",
    height: "100"
   }), e.jsxs("div", {
    className: "guide-contact-copy",
    children: [e.jsx("strong", {
     className: "no-print",
     children: "안내가 필요한 사업주에게 공유하세요"
    }), e.jsx("strong", {
     className: "print-only",
     children: "우리 사업장에 맞는 안내 보기"
    }), e.jsx("p", {
     className: "print-only",
     children: e.jsx("a", {
      href: "https://woori-demo.vercel.app/",
      children: "woori-demo.vercel.app"
     })
    }), e.jsx(es, {}), e.jsxs("p", {
     children: ["신고 문의 · 근로복지공단 ", e.jsx("a", {
      className: "contact-phone",
      href: "tel:" + N,
      children: N
     })]
    })]
   })]
  }), e.jsxs("p", {
   className: "disclaimer-small print-only",
   children: [g, " · ", I, " 월 보수 신고의 세부 기한과 제출자료의 인정 범위는 시행 시점의 공단 안내를 확인하세요."]
  })]
 })
}
const V = [{
  id: "Q1",
  title: "사업주나 세무대리인이 간이지급명세서(근로소득)를 국세청에 매월 제출하나요?",
  help: "세무대리인에게 맡겼더라도 실제로 매월 냈는지 확인해 주세요. 제출 주기를 모르면 ‘모름’을 선택하세요.",
  options: [{
   value: "매월 제출",
   label: "매월 제출 (본인 또는 세무대리인)"
  }, {
   value: "미제출",
   label: "제출하지 않음 (반기·연간 제출 등)"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q2",
  title: "주 15시간 미만인데 월 보수가 80만 원 이상인 근로자가 있나요? — 새로 가입할 근로자 확인",
  help: "예를 들어 같은 근로자가 주 12시간 일하고 월 보수 90만 원을 받으면 두 조건에 모두 해당합니다. 월 보수 80만 원은 시행령안 기준(미공포)입니다. 일용근로자와 해당 사업에서 3개월 이상 계속 근로하는 사람은 소득기준 미만이어도 고용보험법 제10조제2항에 따라 적용됩니다.",
  options: [{
   value: "예",
   label: "예"
  }, {
   value: "아니오",
   label: "아니오"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q3",
  title: "월 보수가 80만 원 미만인 근로자가 있나요? — 기존 가입자 자격 유지 확인",
  help: "80만 원은 시행령안 기준(미공포)입니다. 2027.1.1. 이전 가입자는 최초 이직 전까지 자격이 유지되며(부칙 제2조), 일용근로자·3개월 이상 계속 근로자는 소득기준 미만이어도 적용됩니다(제10조제2항).",
  options: [{
   value: "예",
   label: "예"
  }, {
   value: "아니오",
   label: "아니오"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q4",
  title: "다른 사업장에서도 동시에 일하는(복수 사업장) 근로자가 있나요?",
  help: "겸업·단시간 복수 근무 근로자가 있는지 확인해 주세요. 합산 가입은 근로자 본인이 신청합니다. 합산 기준 금액(월 80만 원)은 시행령안 기준(미공포)입니다.",
  options: [{
   value: "예",
   label: "예"
  }, {
   value: "아니오",
   label: "아니오"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q5",
  title: "일용근로자를 고용하고 있나요?",
  help: "상용근로자와 일용근로자를 함께 고용해도 ‘예’입니다. 1개월 미만 고용되는 일용근로자를 포함합니다. 일용근로자는 소득기준과 관계없이 고용보험이 적용되며, 상용 월 보수 신고·지급명세서 갈음과는 다른 경로입니다.",
  options: [{
   value: "예",
   label: "예"
  }, {
   value: "아니오",
   label: "아니오"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q6",
  title: "보험사무대행기관에 보험사무를 위탁하고 있나요?",
  help: "공인노무사·세무사·경영자단체 등 인가 대행기관 위탁 여부입니다. 시행령안은 위임 범위에 월 보수 신고를 넣도록 하고 있으나, 확정 시행령과 기존 계약은 대행기관에 확인해야 합니다.",
  options: [{
   value: "예",
   label: "예"
  }, {
   value: "아니오",
   label: "아니오"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q7",
  title: "사업장 업종이 건설업 또는 벌목업에 해당하나요?",
  help: "건설업은 기존 신고와 동일합니다. 건설업(건설장비운영업 제외)·벌목업은 월별 부과가 아니라 개산·확정 보험료 체계이므로, 지금까지 하던 기존 신고(개산보험료 신고 등)를 그대로 하시면 됩니다. 일반 사업장 월 보수 신고 절차는 적용되지 않습니다.",
  options: [{
   value: "예",
   label: "예"
  }, {
   value: "아니오",
   label: "아니오"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q8",
  title: "근로복지공단 신고 시 주로 사용하는 방법은 무엇인가요?",
  help: "현재 보험 신고를 제출하는 주된 경로를 선택해 주세요.",
  options: [{
   value: "토탈서비스",
   label: "고용·산재보험 토탈서비스"
  }, {
   value: "세무 프로그램",
   label: "세무·회계 프로그램"
  }, {
   value: "서면",
   label: "서면 (팩스·우편·방문)"
  }, {
   value: "모름",
   label: "모름"
  }]
 }, {
  id: "Q9",
  title: "1월에 일한 급여를 보통 몇 월에 지급하나요?",
  help: "1월 중 주면 ‘당월’, 2월에 주면 ‘익월’입니다. 월 보수 신고기한은 근로 제공월이 아니라 보수지급일이 속하는 달을 기준으로 하며, 구체적인 날짜는 시행령안 기준(미공포)입니다. 신규 취득신고는 근로를 제공한 달의 다음 달 15일까지입니다(현행 일용근로내용 확인신고와 같은 기준). 확정 시행령을 확인해 주세요.",
  options: [{
   value: "당월",
   label: "1월에 지급 (당월)"
  }, {
   value: "익월",
   label: "2월에 지급 (익월)"
  }, {
   value: "모름",
   label: "모름"
  }]
 }],
 A = ["Q7", "Q5", "Q1", "Q9"],
 U = ["Q2", "Q3", "Q4", "Q6", "Q8"],
 S = [...A, ...U],
 D = "/quiz/guide";

function z(s) {
 if (s.Q7 === "예") return "/result";
 const a = S.find(i => !s[i]);
 return a ? "/quiz/" + (S.indexOf(a) + 1) : "/result"
}

function nx(s, id, value) {
 const a = {
  ...s,
  [id]: value
 };
 return z(a)
}

function ns(s) {
 const a = [];
 if (s.Q7 === "예" ? a.push({
   id: "Q7",
   text: "건설업은 기존 신고와 동일합니다. 건설업(건설장비운영업 제외)·벌목업은 지금처럼 개산·확정 보험료 신고를 이어가면 되고, 일반 사업장 월 보수 신고는 해당되지 않습니다."
  }) : s.Q7 === "모름" && a.push({
   id: "Q7",
   text: "사업장 업종이 건설업·벌목업의 별도 절차에 해당하는지 공단에 먼저 확인하세요."
  }), s.Q5 === "예" ? a.push({
   id: "Q5",
   text: "일용근로자의 근로내용 확인신고 경로를 확인하세요. 상용근로자도 있으면 두 유형의 자료를 구분해 준비하세요."
  }) : s.Q5 === "모름" && a.push({
   id: "Q5",
   text: "고용한 근로자 중 일용근로자가 있는지 계약·근무 기록을 확인하세요."
  }), s.Q1 === "모름") a.push({
  id: "Q1",
  text: "세무대리인에게 “간이지급명세서(근로소득)를 국세청에 매월 제출했나요?”라고 확인하세요. 직접 제출했다면 제출 내역을 확인하세요."
 });
 else if (s.Q7 === "아니오" && s.Q1) {
  const i = s.Q1 === "매월 제출" ? "상용근로자가 있다면 국세청 월별 제출 내역과 누락·오류를 확인하세요. 공단 신고를 갈음하는 범위는 확정 시행령을 확인하세요." : "상용근로자가 있다면 월별 급여자료를 모아 공단에 월 보수 신고를 준비하세요. 구체적인 기한은 확정 시행령을 확인하세요.";
  a.push({
   id: "Q1",
   text: i
  })
 }
 if (s.Q9) {
  const i = s.Q9 === "모름" ? "급여대장이나 이체 내역에서 실제 급여 지급일을 확인하세요." : s.Q9 === "당월" ? "1월 근로분을 1월에 지급한다면 귀속월 1월과 실제 지급일을 따로 기록하고, 지급월은 1월 지급분으로 표시하세요." : "1월 근로분을 2월에 지급한다면 귀속월 1월과 실제 지급일을 따로 기록하고, 지급월은 2월 지급분으로 표시하세요.";
  a.push({
   id: "Q9",
   text: i
  })
 }
 return a
}

function B(s) {
 const {
  id: a,
  from: i
 } = oe(), {
  answers: n
 } = s, d = z(n), step = Number(a), t = Number.isInteger(step) && step >= 1 && step <= S.length ? step - 1 : -1;
 if (t < 0) return e.jsx(T, {
  to: d,
  replace: !0
 });
 const c = S[t];
 if (S.slice(0, t).some(r => !n[r])) return e.jsx(T, {
  to: d,
  replace: !0
 });
 if (n.Q7 === "예" && c !== "Q7") return e.jsx(T, {
  to: "/result",
  replace: !0
 });
 if (i && !(i === "guide" && A.includes(c) && A.every(r => n[r]) || i === "result" && (S.every(r => n[r]) || n.Q7 === "예"))) return e.jsx(T, {
  to: d,
  replace: !0
 });
 const r = V.find(u => u.id === c);
 return e.jsx(is, {
  ...s,
  question: r,
  from: i,
  step: t
 }, (i ?? "normal") + c)
}

function is({
 answers: s,
 onSelectAnswer: a,
 question: i,
 from: n,
 step: st
}) {
 const t = $(),
  d = m.useRef(null),
  [c, r] = m.useState(s[i.id] ?? "");
 m.useEffect(() => {
  var p;
  (p = d.current) == null || p.focus()
 }, []);
 const u = A.includes(i.id),
  od = st + 1,
  o = st + 1 === S.length,
  x = n ? n === "guide" ? D : "/result" : st ? "/quiz/" + st : "/";

 function b(p) {
  if (p.preventDefault(), !c) return;
  a(i.id, c);
  const re = nx(s, i.id, c),
   next = n ? x : od === A.length ? D : re;
  t(next, {
   replace: !!n
  })
 }
 return e.jsxs("section", {
  className: "page-stack",
  children: [e.jsxs("div", {
   className: "progress-box",
   children: [e.jsxs("p", {
    className: "progress-label",
    children: [n ? "내 답 수정" : u ? "사전진단 1단계 · 사업장 기본 확인" : "사전진단 2단계 · 근로자와 신고 방법 확인", " · 문항 ", od, " / ", S.length]
   }), e.jsx("div", {
    className: "progress-track",
    role: "progressbar",
    "aria-label": "현재 문항 진행률",
    "aria-valuemin": 0,
    "aria-valuemax": S.length,
    "aria-valuenow": od,
    children: e.jsx("div", {
     className: "progress-fill",
     style: {
      width: od / S.length * 100 + "%"
     }
    })
   })]
  }), e.jsxs("form", {
   className: "card quiz-card",
   onSubmit: b,
   children: [e.jsx("h1", {
    id: "question-title",
    className: "quiz-legend",
    ref: d,
    tabIndex: -1,
    children: i.title
   }), e.jsxs("fieldset", {
    className: "quiz-fieldset",
    "aria-labelledby": "question-title",
    "aria-describedby": "question-help",
    children: [e.jsx("p", {
     className: "quiz-help",
     id: "question-help",
     children: i.help
    }), e.jsx("div", {
     className: "option-list",
     children: i.options.map(p => e.jsxs("label", {
      className: c === p.value ? "option-item selected" : "option-item",
      children: [e.jsx("input", {
       type: "radio",
       name: i.id,
       value: p.value,
       checked: c === p.value,
       onChange: () => r(p.value)
      }), e.jsx("span", {
       className: "option-text",
       children: p.label
      })]
     }, p.value))
    })]
   }), e.jsxs("div", {
    className: "quiz-actions",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => t(x, {
      replace: !!n
     }),
     children: n ? "수정 취소" : st ? "이전으로" : "처음으로"
    }), e.jsx("button", {
     type: "submit",
     className: "btn btn-primary",
     disabled: !c,
     children: n ? "수정한 답 적용" : o ? "전체 결과 보기" : od === A.length ? "결과 보기" : "다음 문항"
    })]
   })]
  })]
 })
}

function ne({
 ids: s,
 answers: a,
 from: i
}) {
 return e.jsxs("details", {
  className: "card no-print answer-review",
  children: [e.jsxs("summary", {
   children: ["내 답 확인·수정 (", s.length, "개)"]
  }), e.jsx("dl", {
   children: s.map(n => {
    const t = V.find(c => c.id === n),
     d = t.options.find(c => c.value === a[n]);
    return e.jsxs("div", {
     className: "answer-row",
     children: [e.jsx("dt", {
      children: t.title
     }), e.jsxs("dd", {
      children: [d == null ? void 0 : d.label, e.jsx(h, {
       to: "/quiz/edit/" + i + "/" + (S.indexOf(n) + 1),
       replace: !0,
       "aria-label": t.title + " 답 수정",
       children: "수정"
      })]
     })]
    }, n)
   })
  })]
 })
}

function ts({
 answers: s
}) {
 const a = m.useRef(null);
 if (m.useEffect(() => {
   var n;
   (n = a.current) == null || n.focus()
  }, []), !A.every(n => s[n])) return e.jsx(T, {
  to: z(s),
  replace: !0
 });
 const i = U.filter(n => !s[n]);
 return e.jsxs("section", {
  className: "page-stack",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: "사전진단 중간 안내 · 9문항 중 4문항 확인"
   }), e.jsx("h1", {
    className: "page-title",
    tabIndex: -1,
    ref: a,
    children: "우리 사업장이 먼저 확인할 일"
   }), e.jsx("ol", {
    className: "changes-list",
    children: ns(s).map(n => e.jsx("li", {
     children: n.text
    }, n.id))
   }), e.jsxs("p", {
    className: "body-text",
    children: ["위 내용은 기본 4문항에 대한 안내입니다. ", i.length ? "추가 질문은 선택입니다. 근로자 적용대상과 신고 방법을 포함한 전체 맞춤 안내가 필요하면 남은 문항을 확인하세요." : "전체 맞춤 안내를 확인하세요."]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: "이 안내에 나오는 월 보수 80만 원은 시행령안 기준(미공포)입니다. 확정 시행령이 공포되면 금액이 달라질 수 있습니다."
   }), e.jsx(h, {
    className: "btn btn-primary",
    to: i.length ? "/quiz/" + (S.indexOf(i[0]) + 1) : "/result",
    children: i.length ? `전체 안내까지 계속 (${i.length}문항)` : "전체 안내 보기"
   }), e.jsx("p", {
    children: e.jsx(h, {
     to: "/guide",
     children: "안내문·신고 서식 보기"
    })
   })]
  }), e.jsx(ne, {
   ids: A,
   answers: s,
   from: "guide"
  })]
 })
}
const ie = JSON.parse(`[{"id":"R-ALWAYS-2026-FINAL","when":{},"task":"2026년에 지급한 근로자 보수총액 신고(마지막 1회, 법 부칙 제2조 특례)","deadline":"2027년 3월 15일까지","calendar":[{"date":"2027-03-15","title":"2026년 보수총액 신고 마감"}],"howTo":"2027.1.1.부터 연 1회 보수총액 신고는 월 보수 신고로 바뀌지만, 2026년에 지급한 보수총액은 고용산재보험료징수법(법률 제21472호) 부칙 제2조에 따라 2027년 3월 15일까지 공단에 신고해야 합니다. 개산·확정 보험료 대상(건설업·벌목업 등)은 해당 체계의 서식·기한을 따로 확인하세요.","mistake":"2027년부터 보수총액 신고가 폐지된다고 보고 2026년에 지급한 근로자 보수총액 신고를 누락하는 경우","sourceId":"LAW-COL","basisDate":"2026-11-25","status":"confirmed"},{"id":"R-ALWAYS-2027-PREMIUM","when":{},"task":"2027년 보험료 산정 안내","deadline":"근로복지공단 별도 안내","howTo":"2027년부터 고용·산재보험료는 매월 실제 보수를 기준으로 산정됩니다. 자세한 산정 방식은 근로복지공단이 안내할 예정입니다.","mistake":"공단 안내 전에 보험료 계산 방식을 단정하거나, 산정 방식이 바뀐다는 이유로 신고를 하지 않아도 된다고 오해하는 경우","sourceId":"LAW-COL","basisDate":"2026-11-25","status":"confirmed","kind":"notice"},{"id":"R-Q6-AGENCY","when":{"Q6":["예"]},"task":"보험사무대행기관 위탁 범위에 ‘월 보수 신고’ 포함 여부 확인","deadline":"2027년 1월 시행 전 (확정 시행령·계약 확인) — 시행령안 기준(미공포)","howTo":"시행령안 제46조는 위임 대상 보험사무에 월 보수 등의 신고를 넣도록 하고 있습니다. 다만 확정 시행령과 기존 위탁 계약이 자동으로 월 보수 신고를 포함하는지는 대행기관에 직접 확인하고, 월별 급여자료 전달 일정을 미리 협의하세요.","mistake":"기존 위탁 계약만으로 매월 보수 신고가 자동 처리될 것으로 보고 급여자료 전달을 지연하는 경우","sourceId":"DEC-46","basisDate":"2026-11-25","status":"tbd"},{"id":"R-Q8-TOTAL","when":{"Q8":["토탈서비스"]},"task":"고용·산재보험 토탈서비스 인증서·권한을 월 보수 신고기한 전에 확인","deadline":"월 보수 신고기한에 맞춰 사전 확인. 기한은 시행령안 기준(미공포) 보수지급일이 속하는 달의 다음달 말일","howTo":"토탈서비스(https://total.comwel.or.kr)에서 로그인 인증서 유효기간과 사업장 관리 권한을 미리 확인하세요. 고용노동부 보도자료(2026.7.10.)는 토탈서비스 개편을 추진한다고 밝혔으나, 인증서 점검의 별도 법정 기한은 없습니다. 토탈서비스 등 정보통신망으로 월 보수를 신고하거나, 간이지급명세서를 소득세법상 기한까지 국세청에 내서 월 보수 신고로 보는 경우에는 보험료 경감 대상이 됩니다. 경감액은 고용노동부장관이 정합니다(현행 고용·산재보험료 각 5천 원, 징수법 시행령안 제30조의3, 미공포).","mistake":"신고 마감일에 인증서 만료나 권한 미등록으로 기한 내 제출을 놓치는 경우","sourceId":"DEC-19-7","basisDate":"2026-11-27","status":"tbd"},{"id":"R-Q8-SW","when":{"Q8":["세무 프로그램"]},"task":"세무·회계 프로그램의 2027년 월 보수 신고 서식·연계 업데이트 확인","deadline":"2027년 1월 시행 전 (공급사·공단 안내 확인)","howTo":"사용 중인 세무·급여 프로그램 공급사에 2027.1.1. 시행 월 보수 신고 서식 및 전자신고 연계 업데이트 일정을 확인하세요. 고용노동부 보도자료(2026.7.10.)는 세무사랑·위하고 등과 토탈서비스 연계를 계획한다고 밝혔으나, 공급사별 일정은 확정 전입니다. 토탈서비스 등 정보통신망으로 월 보수를 신고하거나, 간이지급명세서를 소득세법상 기한까지 국세청에 내서 월 보수 신고로 보는 경우에는 보험료 경감 대상이 됩니다. 경감액은 고용노동부장관이 정합니다(현행 고용·산재보험료 각 5천 원, 징수법 시행령안 제30조의3, 미공포).","mistake":"종전 보수총액 서식 버전으로 급여 프로그램을 유지해 월 보수 전송 오류가 발생하는 경우","sourceId":"DEC-19-7","basisDate":"2026-11-27","status":"tbd"},{"id":"R-Q8-PAPER","when":{"Q8":["서면"]},"task":"월 보수 서면 신고 서식 확인 및 토탈서비스 전자신고 전환 검토","deadline":"월 보수 신고기한에 맞춰 서식 확인. 기한은 시행령안 기준(미공포) 보수지급일이 속하는 달의 다음달 말일","howTo":"징수법 제16조의10제8항은 월 보수 등의 신고를 정보통신망이나 전자적 기록매체로 하도록 정하고, 대통령령으로 정하는 작은 사업만 문서(서면)로 신고할 수 있게 합니다. 시행령안 제19조의8은 그 기준을 '월 보수 등을 신고해야 하는 근로자가 10명 미만인 사업'으로 정했습니다(미공포). 신고 대상 근로자가 10명 이상이면 서면 대신 토탈서비스 등 전자신고를 준비하세요. 10명 미만이라도 매월 서면 제출 부담이 크므로 개정 서식을 확인하거나 전자신고 전환을 검토하세요. 토탈서비스 등 정보통신망으로 월 보수를 신고하거나, 간이지급명세서를 소득세법상 기한까지 국세청에 내서 월 보수 신고로 보는 경우에는 보험료 경감 대상이 됩니다. 경감액은 고용노동부장관이 정합니다(현행 고용·산재보험료 각 5천 원, 징수법 시행령안 제30조의3, 미공포).","mistake":"신고 대상 근로자가 10명 이상인데도 매월 서면으로 월 보수를 신고할 수 있다고 보고 전자신고 준비를 미루는 경우","sourceId":"LAW-COL, DEC-19-7","basisDate":"2026-11-27","status":"tbd"},{"id":"R-Q3-KEEP","when":{"Q3":["예"]},"task":"월 보수 80만 원 미만 기존 가입자 피보험자격 유지 확인","deadline":"2027년 1월 1일 시행일 기준 확인 (최초 이직 전까지 유지)","howTo":"고용보험법(법률 제21473호) 부칙 제2조에 따라, 2027.1.1. 전에 피보험자격을 취득한 근로자는 새 소득기준을 충족하지 못하게 되어도 최초로 이직하기 전까지 종전 규정에 따라 자격이 유지됩니다. 임의로 상실신고하지 않도록 명단을 구분해 관리하세요. 소득기준 금액(월 80만 원)은 시행령안 기준(미공포)입니다. 일용근로자와 3개월 이상 계속 근로자는 소득기준 미만이어도 제10조제2항에 따라 적용됩니다. 실제 이직 등 변경 사유가 생기면 적용되는 상실일과 신고 방법을 공단에 확인하세요.","mistake":"2027.1.1. 시행과 동시에 월 보수 80만 원 미만 기존 가입자를 일괄 상실신고하는 경우","sourceId":"LAW-EI-ADD2","basisDate":"2026-11-25","status":"confirmed"},{"id":"R-Q2-ACQUIRE","when":{"Q2":["예"]},"task":"주 15시간 미만·월 보수 80만 원 이상 근로자 피보험자격 취득신고","deadline":"취득 사유 발생일이 속하는 달의 다음 달 15일까지(고용보험법 시행령 제7조). 2027.1.1. 전환 시점의 취득일 해석은 공단 안내 확인","howTo":"적용 제외 기준이 소정근로시간에서 소득기준으로 바뀝니다. 월 보수 80만 원은 시행령안 기준(미공포)입니다. 주 15시간 미만이어도 월 보수가 그 기준 이상이면 취득신고 대상이 될 수 있습니다. 다만 일용근로자와 해당 사업에서 3개월 이상 계속 근로하는 사람은 소득기준 미만이어도 고용보험법 제10조제2항에 따라 적용되므로, 80만 원 미만이라고 모두 제외로 보지 마세요. 취득일은 근로 시작일과 계약 변경 내용, 적용 사유를 함께 확인해 공단 안내를 따르세요. 2027년 전환일 해석은 공단 안내를 따로 확인하세요.","mistake":"주 15시간 미만이라는 이유만으로, 또는 월 보수 80만 원 미만이라는 이유만으로 일용·3개월 이상 계속 근로자까지 적용 제외로 처리하는 경우","sourceId":"LAW-EI-10","basisDate":"2026-11-25","status":"tbd"},{"id":"R-Q1-MONTHLY","when":{"Q1":["미제출"]},"task":"국세청 월별 근로소득 자료 제출로 갈음되지 않으면, 매월 공단에 월 보수 신고","deadline":"시행령안 기준(미공포) 보수지급일이 속하는 달의 다음달 말일까지 (확정 시행령 재확인)","howTo":"징수법 제16조의10제1항에 따라 사업주는 월 보수 등을 매월 공단에 신고해야 합니다. 국세청에 월별 간이지급명세서(또는 해당 시 지급명세서)를 내지 않으면 갈음되지 않으므로 공단에 직접 신고해야 합니다. 세무대리인이 매월 자료를 제출하는 경우는 이 경로가 아니라 갈음 확인 경로입니다. 월 보수를 신고하지 않으면 과태료 부과 대상이 됩니다(시행령안 별표2 개정, 미공포. 금액은 확정 시행령 확인).","mistake":"종전처럼 다음 해 3월 보수총액 신고만 기다리다 매월 보수 신고 기한을 놓치는 경우","sourceId":"LAW-COL, DEC-19-7","basisDate":"2026-11-27","status":"tbd"},{"id":"R-Q1-DIRECT","when":{"Q1":["매월 제출"]},"task":"국세청 근로소득 간이지급명세서 월별 제출로 공단 월 보수 신고가 갈음되는지 확인","deadline":"간이지급명세서는 소득세법상 지급일이 속하는 달의 다음 달 말일(2027.1.1. 이후 지급분). 갈음 범위는 시행령안 기준(미공포)이므로 확정 시행령 재확인","howTo":"징수법 제16조의10제2항은 대통령령으로 정하는 근로자에 대해 소득세법상 소득자료를 국세 당국에 제출하면 공단 월 보수 신고를 한 것으로 본다고 정합니다. 시행령안은 그 근로자를 ‘일용근로자를 제외한 근로자’, 소득자료를 ‘근로소득 간이지급명세서(해당 시 지급명세서)’로 적었습니다. 본인이 내든 세무대리인이 내든, 월별 자료가 제출되면 갈음 대상이 될 수 있습니다. 다만 자료 누락·오류로 공단이 월 보수를 확인할 수 없으면 공단에 신고해야 하고, 피보험자격 취득·상실 등 다른 신고는 갈음되지 않습니다.","mistake":"국세청 제출만으로 취득·상실·휴직 등 모든 공단 신고가 자동 갈음된다고 오해하거나, 기재 누락·오류가 있는데도 공단 신고를 하지 않는 경우","sourceId":"LAW-COL, DEC-19-7","basisDate":"2026-11-25","status":"tbd"},{"id":"R-Q9-CURR","when":{"Q9":["당월"]},"task":"당월 지급: 매월 보수 신고 일정 고정 (첫 신고는 1월 지급분)","deadline":"시행령안 기준(미공포) 보수를 지급한 달의 다음달 말일까지 — 첫 신고 2027년 2월 말일(1월 지급분) (확정 시행령 재확인)","calendar":[{"date":"2027-02-28","title":"월 보수 신고 마감 (전월 지급분)","repeat":"monthly-last-day","until":"2027-12-31"}],"howTo":"신고기한의 기준점은 근로한 달이 아니라 보수를 지급한 날입니다. 1월에 지급한 급여는 2월 말일까지, 2월 지급분은 3월 말일까지 신고하는 식으로 매월 일정을 고정하세요. 2027년 2월 28일은 일요일이라 기한이 다음 날로 늦춰지는지는 근로복지공단(1588-0075)에 확인하세요.","mistake":"당월 급여 지급 후 수당 정산 변경분을 반영하지 않고 월 보수를 신고하는 경우","sourceId":"DEC-19-7","basisDate":"2026-11-25","status":"tbd"},{"id":"R-Q9-NEXT","when":{"Q9":["익월"]},"task":"익월 지급: 실제 지급한 달 기준으로 매월 보수 신고 (12월 근로분 처리 확인)","deadline":"시행령안 기준(미공포) 보수를 지급한 달의 다음달 말일까지 — 2월 지급분은 3월 말일 (1월 지급분 처리는 공단 확인, 확정 시행령 재확인)","calendar":[{"date":"2027-03-31","title":"월 보수 신고 마감 (전월 지급분)","repeat":"monthly-last-day","until":"2027-12-31"}],"howTo":"전월 근로분을 다음 달에 주는 경우, 기한은 근로한 달이 아니라 실제 지급한 달의 다음달 말일입니다(2월 지급분 → 3월 말일). 2026년에 지급한 근로자 보수와 2027년 1월에 지급하는 2026년 12월 근로분을 구분하세요. 1월 지급분의 첫 월 보수 신고 방법은 근로복지공단(1588-0075)에 먼저 확인하세요. 확인 전에는 2월 말일을 기준으로 준비하는 것이 안전합니다.","mistake":"근로 제공월과 실제 보수 지급월을 혼동해 신고 월을 잘못 입력하거나 누락하는 경우","sourceId":"DEC-19-7","basisDate":"2026-11-25","status":"tbd"},{"id":"R-Q4-MULTI","when":{"Q4":["예"]},"task":"복수 사업장 근로자에게 본인 보수 합산 신청 제도 안내","deadline":"2027년 1월 1일 이후 상시 안내","howTo":"고용보험법 제10조제2항제3호에 따라, 여러 사업장에서 일하는 근로자는 개별 사업장 보수가 소득기준 미만이어도 합산 월 보수가 소득기준 이상이면 근로자 본인이 공단에 보수 합산을 신청할 수 있습니다. 합산 기준 금액(월 80만 원)은 시행령안 기준(미공포)입니다. 사업주와 대행기관은 본인 신청 제도를 안내하는 역할입니다.","mistake":"사업주가 타 사업장 보수를 임의로 합산 신고하려 하거나 근로자에게 본인 신청 절차를 안내하지 않는 경우","sourceId":"LAW-EI-10","basisDate":"2026-11-25","status":"confirmed"},{"id":"R-Q5-DAILY","when":{"Q5":["예"]},"task":"일용근로자는 소득기준과 관계없이 적용되며, 상용과 다른 신고 경로(근로내용 확인신고 등)를 확인","deadline":"근로내용 확인신고: 해당 월의 다음 달 15일까지(현행 고용보험법 시행령 제7조). 월 보수 의제 세부 절차는 확정 시행령 확인","calendar":[{"date":"2027-02-15","title":"일용근로자 근로내용 확인신고 마감 (전월 고용분)","repeat":"monthly","until":"2027-12-31"}],"howTo":"고용보험법 제10조제2항제1호에 따라 일용근로자에게는 소득기준과 관계없이 법을 적용합니다. 현행 시행령 제7조는 그달 고용한 일용근로자의 근로내용 확인신고서를 다음 달 15일까지 내면 취득·상실 신고를 한 것으로 봅니다. 징수법 시행령안은 일용근로자를 지급명세서 갈음 대상에서 제외하고, 법 제16조의10제3항 사항을 공단에 신고한 때에 월 보수를 신고한 것으로 본다고 적었습니다(시행령안 기준(미공포)). 상용 월 보수 신고 절차에 합산하지 마세요. 이미 신고한 근로내용을 고치거나 취소할 때에는 변경 전·후 신고내역과 확인자료를 준비하고, 적용되는 서식과 제출 방법을 공단에 확인하세요.","mistake":"일용근로자를 상용 월 보수 신고·지급명세서 갈음 절차에 섞거나, 월 보수 80만 원 미만이라는 이유로 적용 제외 처리하는 경우","sourceId":"LAW-EI-10, LAW-COL","basisDate":"2026-11-25","status":"tbd"},{"id":"R-Q7-CONST","when":{"Q7":["예"]},"task":"건설업은 기존 신고와 동일합니다 — 개산·확정 보험료 신고 그대로 진행","deadline":"기존 신고와 동일 — 개산보험료는 원칙적으로 해당 보험연도 3월 31일까지(징수법 제17조제1항), 세부 안내는 공단 확인","calendar":[{"date":"2027-03-31","title":"개산보험료 신고 마감 (원칙)"}],"howTo":"건설업은 기존 신고와 동일합니다. 징수법 제16조의2제2항, 제17조, 제19조에 따라 대통령령으로 정하는 건설업 등은 월별 부과 대신 개산·확정 보험료를 신고·납부하며, 이 체계는 2027년 전환 후에도 그대로 유지됩니다. 현행 시행령 제19조의2 대상은 건설업(건설장비운영업 제외)과 임업 중 벌목업이고, 2026.7.10. 입법예고안에서 이 조문을 고치는 문구는 확인되지 않았습니다. 지금 쓰던 서식과 절차로 진행하시고, 확정 시행령과 공단 안내로 한 번 더 확인하세요.","mistake":"건설업·벌목업 현장에 일반 사업장 월별 부과·월 보수 신고 절차를 그대로 적용하는 경우","sourceId":"LAW-COL","basisDate":"2026-11-25","status":"tbd"}]`),
 ls = "우리사업장_신고일정.ics",
 te = "woori-workplace",
 cs = "-P3D";

function le(s) {
 return s.flatMap(a => (a.calendar ?? []).map((i, n) => ({
  uid: `${a.id}-${n}@${te}`,
  rule: a,
  entry: i
 })))
}

function C(s) {
 return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n")
}
const rs = new TextEncoder;

function ds(s) {
 const a = [];
 let i = "",
  n = 0;
 for (const t of s) {
  const d = rs.encode(t).length,
   c = a.length ? 74 : 75;
  n + d > c && (a.push(i), i = "", n = 0), i += t, n += d
 }
 return a.push(i), a.join(`\r
 `)
}
const ce = s => s.replace(/-/g, "");

function os(s) {
 const [a, i, n] = s.split("-").map(Number);
 return new Date(Date.UTC(a, i - 1, n + 1)).toISOString().slice(0, 10).replace(/-/g, "")
}

function hs(s) {
 return s.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")
}

function us(s) {
 if (!s.repeat) return null;
 const a = s.repeat === "monthly-last-day" ? -1 : Number(s.date.slice(8, 10)),
  i = s.until ? `;UNTIL=${ce(s.until)}` : "";
 return `RRULE:FREQ=MONTHLY;BYMONTHDAY=${a}${i}`
}

function xs(s) {
 return [s.task, `마감일: ${s.deadline}`, s.status === "tbd" ? "상태: 시행령안 기준 — 확정 시행령·근로복지공단 안내로 날짜를 다시 확인하세요." : "상태: 근거 확인", `근거: ${w(s.sourceId,s.sourceRefs)}`, "마감일이 토·일요일이나 공휴일이면 실제 기한을 근로복지공단에 확인하세요.", `문의: 근로복지공단 ${N}`, `${g} · ${I}`].join(`
`)
}

function ms(s, a = new Date) {
 const i = hs(a),
  n = ["BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${te}//KO`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${C("우리 사업장 신고 일정")}`];
 for (const {
   uid: t,
   rule: d,
   entry: c
  }
  of le(s)) {
  const r = d.status === "tbd" ? `[시행령안] ${c.title}` : c.title,
   u = us(c);
  n.push("BEGIN:VEVENT", `UID:${t}`, `DTSTAMP:${i}`, `DTSTART;VALUE=DATE:${ce(c.date)}`, `DTEND;VALUE=DATE:${os(c.date)}`, ...u ? [u] : [], `SUMMARY:${C(r)}`, `DESCRIPTION:${C(xs(d))}`, "TRANSP:TRANSPARENT", "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${C(r)}`, `TRIGGER:${cs}`, "END:VALARM", "END:VEVENT")
 }
 return n.push("END:VCALENDAR"), n.map(ds).join(`\r
`) + `\r
`
}

function js(s) {
 const a = new Blob([ms(s)], {
   type: "text/calendar;charset=utf-8"
  }),
  i = URL.createObjectURL(a),
  n = document.createElement("a");
 n.href = i, n.download = ls, document.body.appendChild(n), n.click(), n.remove(), setTimeout(() => URL.revokeObjectURL(i), 1e3)
}
const R = V,
 ps = ie;

function bs({
 answers: s,
 onRestart: a
}) {
 const i = $(),
  cons = s.Q7 === "예",
  n = R.filter(l => !!s[l.id]).length,
  t = cons || n === R.length,
  d = () => {
   a(), i("/quiz")
  };
 if (cons) return e.jsx(Cs, {
  answers: s,
  onRestart: d
 });
 if (!t) return e.jsx("section", {
  className: "page-stack",
  "aria-labelledby": "empty-result-heading",
  children: e.jsxs("div", {
   className: "card",
   children: [e.jsx("h1", {
    id: "empty-result-heading",
    className: "page-title",
    children: n ? "아직 답하지 않은 문항이 있습니다" : "진단 응답이 없습니다"
   }), e.jsx("p", {
    className: "lead-text",
    children: "개인정보 보호를 위해 응답 내용은 저장되지 않습니다. 9개 문항에 모두 답하시면 우리 사업장 할 일을 확인할 수 있습니다."
   }), e.jsx("div", {
    className: "button-group",
    children: e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => i(z(s)),
     children: n ? "사전진단 이어서 하기" : "사전진단 시작하기"
    })
   })]
  })
 });
 const c = new Map(R.map(l => [l.id, l])),
  r = Pe(s, R.map(l => l.id), ps),
  u = le(r.tasks).length,
  j = s.Q4 === "예" && r.tasks.some(l => l.id === "R-Q4-MULTI");
 return e.jsxs("section", {
  className: "page-stack",
  "aria-labelledby": "result-heading",
  children: [e.jsxs("div", {
   className: "card result-header-card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "result-heading",
    className: "page-title",
    children: "우리 사업장 사전진단 안내"
   }), e.jsx("p", {
    className: "lead-text no-print",
    children: "답변을 바탕으로 달라지는 제도와 미리 확인할 일을 안내합니다."
   }), s.Q7 === "예" && e.jsx("p", {
    className: "body-text result-const-note",
    children: "건설업은 기존 신고와 동일합니다. 건설업(건설장비운영업 제외)·벌목업은 지금처럼 개산·확정 보험료 신고(개산보험료는 원칙적으로 3월 31일까지)를 이어가면 되고, 일반 사업장 월 보수 신고 절차는 적용되지 않습니다."
   }), e.jsx("p", {
    className: "disclaimer-inline",
    children: M
   }), e.jsx("p", {
    className: "disclaimer-inline",
    children: "이 안내의 월 보수 80만 원 소득기준은 시행령안 기준(미공포)입니다. 확정 시행령이 공포되기 전에는 적용 대상과 금액을 단정하지 마세요."
   }), e.jsxs("details", {
    className: "result-scope no-print",
    children: [e.jsx("summary", {
     children: "안내 범위와 기준 보기"
    }), e.jsx("p", {
     children: I
    })]
   })]
  }), r.tasks.length > 0 && e.jsxs("section", {
   className: "card result-priorities no-print",
   "aria-labelledby": "priorities-heading",
   children: [e.jsx("h2", {
    id: "priorities-heading",
    className: "section-heading",
    children: "먼저 확인할 일"
   }), r.needsConsultation && e.jsx("p", {
    className: "body-text",
    children: "확인이 필요한 응답은 아래 상담 안내에서 먼저 살펴보세요."
   }), e.jsx("ol", {
    children: r.tasks.slice(0, 3).map(l => e.jsxs("li", {
     children: [e.jsx("a", {
      href: `#task-${l.id}`,
      children: l.task
     }), e.jsx("span", {
      children: l.deadline
     })]
    }, l.id))
   }), e.jsxs("a", {
    href: "#tasks-heading",
    children: ["전체 준비사항 ", r.tasks.length, "건 보기"]
   })]
  }), r.needsConsultation && e.jsxs("section", {
   className: "card card-consult",
   "aria-labelledby": "consult-heading",
   role: "status",
   children: [e.jsx("span", {
    className: "badge badge-tbd",
    children: "상담 필요"
   }), e.jsx("h2", {
    id: "consult-heading",
    className: "section-heading",
    children: r.consultationReason === "unknown" ? "일부 문항은 상담이 필요합니다" : "정확한 안내를 위해 상담이 필요합니다"
   }), r.consultationReason === "unknown" ? e.jsxs(e.Fragment, {
    children: [e.jsxs("p", {
     className: "body-text",
     children: ["‘모름’으로 선택한 문항과 관련된 할 일은 추정하지 않습니다. 아래 항목을 세무대리인·보험사무대행기관 또는 근로복지공단에 확인하신 뒤 다시 진단해 주세요.", r.tasks.length > 0 ? " 나머지 문항으로 안내할 수 있는 할 일은 아래에 함께 적었습니다." : ""]
    }), e.jsx("ul", {
     className: "unknown-list",
     children: r.unknownQuestionIds.map(l => {
      const o = c.get(l);
      return e.jsxs("li", {
       children: [o ? o.title : "확인이 필요한 응답", l === "Q1" && " 세무대리인 또는 국세청 제출 내역에서 월별 제출 여부를 확인한 뒤 이 답만 수정하세요."]
      }, l)
     })
    }), r.unknownQuestionIds.includes("Q2") && e.jsxs("div", {
     className: "consult-preparation",
     children: [e.jsx("h3", {
      className: "task-title",
      children: v.title
     }), e.jsx("p", {
      className: "body-text",
      children: v.body
     }), e.jsx("p", {
      className: "disclaimer-small",
      children: v.note
     }), e.jsxs("p", {
      className: "faq-source",
      children: ["확인자료 근거: ", w(v.sourceId, v.sourceRefs)]
     })]
    })]
   }) : r.consultationReason === "no_match" ? e.jsx("p", {
    className: "body-text",
    children: "현재 응답만으로 정확한 안내가 어렵습니다. 필요한 신고와 준비사항은 아래 문의처에서 확인해 주세요."
   }) : null, (r.inactiveAlways || r.inactiveQuestionIds.length > 0) && e.jsxs("div", {
    "data-testid": "inactive-consultation",
    children: [e.jsx("h3", {
     className: "task-title",
     children: "안내가 중지된 항목 — 상담 필요"
    }), e.jsx("p", {
     className: "body-text",
     children: "아래 항목은 현재 안내를 확정할 수 없습니다. 신고 여부나 기한을 추정하지 말고 공단 또는 대행기관에 확인해 주세요. 다른 안내는 그대로 제공됩니다."
    }), e.jsxs("ul", {
     className: "unknown-list",
     children: [r.inactiveAlways && e.jsx("li", {
      children: "공통 안내 중 확인이 필요한 사항"
     }), r.inactiveQuestionIds.map(l => {
      var o;
      return e.jsx("li", {
       children: ((o = c.get(l)) == null ? void 0 : o.title) ?? l
      }, l)
     })]
    })]
   }), e.jsx("p", {
    className: "no-print",
    children: e.jsx(h, {
     to: "/consult",
     children: "상담 안내 페이지에서 문의처를 확인하세요"
    })
   })]
  }), r.notices.map(l => e.jsxs("section", {
   className: "card notice-guide-card",
   "aria-labelledby": `notice-${l.id}`,
   children: [e.jsx("span", {
    className: "badge badge-confirmed",
    children: "안내"
   }), e.jsx("h2", {
    id: `notice-${l.id}`,
    className: "section-heading",
    children: l.task
   }), e.jsx("p", {
    className: "body-text",
    children: l.howTo
   }), e.jsxs("ul", {
    className: "contact-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로복지공단 콜센터:"
     }), " ", e.jsx("a", {
      href: `tel:${N}`,
      children: N
     }), " (유료, 평일 09:00~18:00)"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용노동부 고객상담센터:"
     }), " ", e.jsx("a", {
      href: `tel:${L}`,
      children: L
     }), " (유료, 평일 09:00~18:00)"]
    })]
   }), e.jsxs("p", {
    className: "faq-source",
    children: ["근거: ", w(l.sourceId, l.sourceRefs), " · 기준일: ", l.basisDate]
   })]
  }, l.id)), r.tasks.length > 0 && e.jsxs("section", {
   className: "page-stack",
   "aria-labelledby": "tasks-heading",
   children: [e.jsxs("h2", {
    id: "tasks-heading",
    className: "section-title",
    children: ["할 일 목록 (", r.tasks.length, "건 · 마감일 순)"]
   }), r.tasks.map((l, o) => e.jsxs("article", {
    id: `task-${l.id}`,
    className: "card task-card",
    children: [s.Q7 !== "아니오" && (l.id === "R-ALWAYS-2026-FINAL" || ["Q1", "Q8", "Q9"].some(x => x in l.when)) && e.jsx("p", {
     className: "eyebrow",
     children: "일반 사업장 기준 · 우리 업종의 별도 절차와 기한을 공단에 먼저 확인하세요."
    }), e.jsxs("div", {
     className: "task-card-header",
     children: [e.jsxs("h3", {
      className: "task-title",
      children: [o + 1, ". ", l.task]
     }), l.status === "tbd" && e.jsx("span", {
      className: "badge badge-tbd",
      children: "시행령안 기준"
     })]
    }), e.jsxs("dl", {
     className: "task-meta",
     children: [e.jsxs("div", {
      className: "meta-row meta-row-deadline",
      children: [e.jsx("dt", {
       children: "마감일"
      }), e.jsx("dd", {
       className: "deadline-text",
       children: l.deadline
      })]
     }), e.jsxs("div", {
      className: "meta-row meta-row-howto",
      children: [e.jsx("dt", {
       children: "실행 방법"
      }), e.jsx("dd", {
       children: l.howTo
      })]
     })]
    }), e.jsxs("details", {
     className: "task-source-details no-print",
     children: [e.jsx("summary", {
      children: "법적 근거와 기준일"
     }), e.jsxs("dl", {
      className: "task-meta",
      children: [e.jsxs("div", {
       className: "meta-row",
       children: [e.jsx("dt", {
        children: "법적 근거"
       }), e.jsx("dd", {
        children: w(l.sourceId, l.sourceRefs)
       })]
      }), e.jsxs("div", {
       className: "meta-row",
       children: [e.jsx("dt", {
        children: "기준일"
       }), e.jsx("dd", {
        children: l.basisDate
       })]
      })]
     })]
    }), e.jsxs("dl", {
     className: "task-meta print-only",
     children: [e.jsxs("div", {
      className: "meta-row",
      children: [e.jsx("dt", {
       children: "법적 근거"
      }), e.jsx("dd", {
       children: w(l.sourceId, l.sourceRefs)
      })]
     }), e.jsxs("div", {
      className: "meta-row",
      children: [e.jsx("dt", {
       children: "기준일"
      }), e.jsx("dd", {
       children: l.basisDate
      })]
     })]
    })]
   }, l.id))]
  }), r.mistakes.length > 0 && e.jsxs("section", {
   className: "card",
   "aria-labelledby": "mistakes-heading",
   children: [e.jsx("h2", {
    id: "mistakes-heading",
    className: "section-heading",
    children: "자주 하는 실수"
   }), e.jsx("ul", {
    className: "mistake-list",
    children: r.mistakes.map(l => e.jsx("li", {
     children: l
    }, l))
   })]
  }), e.jsxs("section", {
   className: "card no-print",
   "aria-labelledby": "related-faq-heading",
   children: [e.jsx("h2", {
    id: "related-faq-heading",
    className: "section-heading",
    children: "궁금한 내용도 확인하세요"
   }), e.jsx("p", {
    className: "body-text",
    children: "가입·자격, 보수·신고, 정정·실무 Q&A를 주제별로 볼 수 있습니다."
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "결과 관련 자료",
    children: [e.jsx(h, {
     to: "/agency#faq-heading",
     children: "자주 묻는 질문 보기"
    }), e.jsx(h, {
     to: "/agency#agency-resources-heading",
     children: "대행기관 실무자료"
    })]
   })]
  }), e.jsxs("section", {
   className: "card no-print",
   "aria-labelledby": "save-heading",
   children: [e.jsx("h2", {
    id: "save-heading",
    className: "section-heading",
    children: "안내를 저장하고 활용하세요"
   }), e.jsxs("div", {
    className: "button-group print-action-row no-print",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => window.print(),
     children: "인쇄하기 (A4)"
    }), u > 0 && e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => js(r.tasks),
     "aria-describedby": "calendar-hint",
     children: "달력에 기한 저장 (.ics)"
    }), j && e.jsx(h, {
     to: "/worker",
     state: {
      from: "result"
     },
     className: "btn btn-secondary",
     children: "보수 합산 신청 안내 출력"
    }), e.jsx(h, {
     to: "/guide",
     className: "btn btn-secondary",
     children: "안내문·신고 서식 보기"
    }), e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: d,
     children: "처음부터 다시 보기"
    }), u > 0 && e.jsxs("p", {
     className: "print-hint",
     id: "calendar-hint",
     children: ["날짜가 정해진 기한 ", u, "건을 휴대폰·PC 달력에 넣습니다(3일 전 알림). 파일은 이 기기에서만 만들어지며 서버로 보내지 않습니다. ‘시행령안 기준’ 기한은 확정 시행령이 공포되면 다시 내려받으세요."]
    }), e.jsx("p", {
     className: "print-hint",
     children: "인쇄 창 ‘설정 더보기’에서 머리글과 바닥글을 끄면 깔끔하게 출력됩니다."
    })]
   })]
  }), e.jsx(ne, {
   ids: S,
   answers: s,
   from: "result"
  }), e.jsxs("section", {
   className: "card contact-card",
   "aria-labelledby": "contact-heading",
   children: [e.jsx("h2", {
    id: "contact-heading",
    className: "section-heading",
    children: "문의처"
   }), e.jsxs("ul", {
    className: "contact-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로복지공단 콜센터:"
     }), " ", N, " (유료, 평일 09:00~18:00) — 고용보험료 납부·사업장 문의, 피보험자격, 산재보험"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용노동부 고객상담센터:"
     }), " ", L, " (유료, 평일 09:00~18:00) — 고용·노동 제도 상담"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용·산재보험 토탈서비스:"
     }), " ", e.jsx("a", {
      href: k,
      target: "_blank",
      rel: "noreferrer",
      children: k
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "보험사무대행기관·세무대리인:"
     }), " 위탁 범위 및 월별 급여자료 전달 일정 확인"]
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: I
   })]
  })]
 })
}

function fs() {
 var a;
 const s = ((a = P().state) == null ? void 0 : a.from) === "result";
 return ie.some(i => i.id === "R-Q4-MULTI" && i.status !== "inactive") ? e.jsxs("section", {
  className: "page-stack worker-guide",
  "aria-labelledby": "worker-heading",
  children: [e.jsxs("div", {
   className: "card no-print",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "worker-heading",
    className: "page-title",
    children: "근로자용 보수 합산 신청 안내"
   }), e.jsx("p", {
    className: "lead-text",
    children: "여러 사업장에서 동시에 일하는 근로자가 본인 보수를 합산해 고용보험 가입을 신청하는 제도 안내입니다. 한 장으로 인쇄해 전달할 수 있습니다."
   }), e.jsxs("div", {
    className: "button-group print-action-row",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => window.print(),
     children: "안내문 인쇄 (A4 1쪽)"
    }), e.jsx(h, {
     to: s ? "/result" : "/guide",
     className: "btn btn-secondary",
     children: s ? "맞춤 결과로 돌아가기" : "안내문·서식으로 돌아가기"
    })]
   })]
  }), e.jsxs("article", {
   className: "card print-section",
   "aria-labelledby": "worker-print-heading",
   children: [e.jsx("h2", {
    id: "worker-print-heading",
    className: "section-heading",
    children: "복수 사업장 근로자의 보수 합산 신청 안내"
   }), e.jsx("p", {
    className: "checklist-sub",
    children: g
   }), e.jsxs("p", {
    children: ["2027.1.1.부터 고용보험 적용은 원칙적으로 월 보수 소득기준을 따릅니다. 한 사업장만 보면 소득기준에 미치지 못해도, 둘 이상 사업에서 받는 보수를 합산하면 기준 이상이 되는 근로자는", e.jsx("strong", {
     children: " 본인이 신청"
    }), "해 고용보험에 가입할 수 있습니다(고용보험법 제10조제2항제3호)."]
   }), e.jsxs("ul", {
    className: "mistake-list",
    children: [e.jsxs("li", {
     children: ["합산 기준 금액(월 80만 원)은 ", Q, "입니다. 확정 시행령을 다시 확인해 주세요."]
    }), e.jsx("li", {
     children: "신청 주체는 사업주나 보험사무대행기관이 아니라 근로자 본인입니다."
    }), e.jsx("li", {
     children: "일용근로자와 해당 사업에서 3개월 이상 계속 근로하는 사람은, 소득기준 미만이어도 합산 신청 없이 적용될 수 있습니다(같은 조 제2항제1호·제2호)."
    })]
   }), e.jsxs("p", {
    children: ["신청 방법·서식은 근로복지공단(", N, ") 또는 고용노동부 고객상담센터(", L, ")에 확인해 주세요. 토탈서비스 화면과 확정 서식은 시행 전 공단 안내를 따릅니다."]
   }), e.jsx("table", {
    className: "meta-table",
    "aria-label": "전달용 기입란",
    children: e.jsxs("tbody", {
     children: [e.jsxs("tr", {
      children: [e.jsx("th", {
       scope: "row",
       children: "안내일"
      }), e.jsx("td", {
       children: "202   년     월     일"
      })]
     }), e.jsxs("tr", {
      children: [e.jsx("th", {
       scope: "row",
       children: "사업장 (직접 기입)"
      }), e.jsx("td", {
       className: "blank-cell",
       "aria-label": "빈칸 (인쇄 후 직접 기입)",
       children: " "
      })]
     })]
    })
   }), e.jsxs("p", {
    className: "disclaimer-small",
    children: [I, " 성명 등 개인정보는 이 화면에 입력하지 마세요."]
   })]
  })]
 }) : e.jsxs("section", {
  className: "card card-consult",
  role: "status",
  children: [e.jsx("h1", {
   className: "page-title",
   children: "보수 합산 안내 — 상담 필요"
  }), e.jsxs("p", {
   children: ["현재 이 안내는 중지되어 있습니다. 근로복지공단(", N, ")에 확인해 주세요."]
  }), e.jsx(h, {
   to: "/consult",
   children: "상담 안내 보기"
  })]
 })
}

function Ns() {
 const {
  hash: s
 } = P();
 return m.useEffect(() => {
  const a = document.getElementById(s.slice(1));
  a && (a.scrollIntoView(), a.focus({
   preventScroll: !0
  }))
 }, [s]), e.jsxs("article", {
  className: "page-stack service-info",
  "aria-labelledby": "info-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: "우리 사업장 바로알기"
   }), e.jsx("h1", {
    id: "info-heading",
    className: "page-title",
    children: "이용 안내와 입력정보 처리"
   }), e.jsx("p", {
    className: "lead-text",
    children: "이용 범위, 정보가 처리되는 방식과 서식 근거를 확인하세요."
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "안내 항목",
    children: [e.jsx("a", {
     href: "#usage",
     children: "이용 안내"
    }), e.jsx("a", {
     href: "#filing",
     children: "공식 접수방법"
    }), e.jsx("a", {
     href: "#privacy",
     children: "입력정보 처리"
    }), e.jsx("a", {
     href: "#sources",
     children: "법령·서식 근거"
    })]
   })]
  }), e.jsxs("section", {
   className: "card info-section",
   id: "usage",
   tabIndex: -1,
   "aria-labelledby": "usage-heading",
   children: [e.jsx("h2", {
    id: "usage-heading",
    className: "section-title",
    children: "이용 안내"
   }), e.jsx("p", {
    children: "제도 홍보·교육을 위한 사업장 사전진단 서비스입니다. 총 9문항 중 기본 4문항으로 중간 안내를 제공합니다. 추가 5문항은 선택이며, 모두 답하면 근로자 적용대상과 신고 방법을 포함한 전체 맞춤 안내를 제공합니다. 표준서식 작성은 서식을 고르고 값을 입력해 미리보기와 저장 준비까지 돕는 보조 도구입니다."
   }), e.jsx("p", {
    children: M
   }), e.jsxs("p", {
    children: [I, " 적용 여부와 기한은 관할 기관의 최신 안내를 함께 확인하세요."]
   }), e.jsxs("p", {
    children: ["고용·산재보험 신고는 ", e.jsx("a", {
     href: k,
     target: "_blank",
     rel: "noreferrer",
     children: "고용·산재보험 토탈서비스"
    }), " 등 공식 창구에서, 국세청 소득자료 제출은 홈택스에서 진행하세요. 아래에서 서식별 접수방법을 확인할 수 있습니다."]
   })]
  }), e.jsxs("section", {
   className: "card info-section",
   id: "filing",
   tabIndex: -1,
   "aria-labelledby": "filing-heading",
   children: [e.jsx("h2", {
    id: "filing-heading",
    className: "section-title",
    children: "서식별 공식 접수방법"
   }), e.jsx("p", {
    children: "작성내용을 확인하고 필요한 PDF를 저장한 뒤, 해당 신고의 공식 절차에 따라 제출하세요. 접수번호와 처리결과는 공식 창구에서 확인합니다."
   }), e.jsx("p", {
    children: "전자신고는 공식 화면의 입력·첨부 방법을 따릅니다. 이 앱에서 파일을 저장하면 서식 준비가 끝나며, 실제 접수는 공식 창구에서 진행합니다."
   }), he.map(a => e.jsxs("details", {
    className: "info-details",
    children: [e.jsx("summary", {
     children: a.title
    }), e.jsxs("p", {
     children: [e.jsx("strong", {
      children: a.authority
     }), " · ", a.method]
    }), e.jsx("ol", {
     className: "filing-steps",
     children: a.steps.map(i => e.jsx("li", {
      children: i
     }, i))
    }), e.jsx("p", {
     children: a.notice
    }), a.alternatives && e.jsx("p", {
     children: a.alternatives
    }), e.jsxs("nav", {
     className: "quick-links",
     "aria-label": a.title + " 공식 안내",
     children: [e.jsxs("a", {
      href: a.portalUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      children: [a.portalLabel, " (새 탭)"]
     }), e.jsxs("a", {
      href: a.sourceUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      children: [a.sourceLabel, " (새 탭)"]
     })]
    })]
   }, a.id)), e.jsxs("p", {
    className: "disclaimer-small",
    children: ["접수방법 확인일 ", ue, " 제출 시점의 공식 안내에서 최신 서식과 접수 요건을 확인하세요."]
   })]
  }), e.jsxs("section", {
   className: "card info-section",
   id: "privacy",
   tabIndex: -1,
   "aria-labelledby": "privacy-heading",
   children: [e.jsx("h2", {
    id: "privacy-heading",
    className: "section-title",
    children: "입력정보·저장 안내"
   }), e.jsxs("dl", {
    className: "info-list",
    children: [e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "맞춤 안내 응답"
     }), e.jsx("dd", {
      children: "성명·사업장명 없이 질문에 답합니다. 응답은 열린 화면의 메모리에서 사용하며 새로고침하면 초기화됩니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "표준서식 작성 정보"
     }), e.jsx("dd", {
      children: "표준서식 작성 화면에서 입력한 사업장명·주소·근로자 정보는 이 기기의 브라우저에서만 처리하며 서버에 저장하지 않습니다. 화면을 닫거나 새로고침하면 입력값이 사라집니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "사업장 공통정보"
     }), e.jsx("dd", {
      children: "같은 탭에서 서식을 바꿀 때 사업장 명칭·소재지·전화번호·사업장관리번호·사업자등록번호를 재사용합니다. 열린 화면의 메모리에서 사용하며 새로고침하면 지워집니다. 공통정보 비우기로 지울 수도 있습니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "PDF 저장"
     }), e.jsx("dd", {
      children: "내려받기를 선택하면 작성한 내용이 포함된 PDF가 기기에 저장됩니다. 보관 위치를 확인하고 필요한 기간 동안 안전하게 보관하세요."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "공식 접수창구 이동"
     }), e.jsx("dd", {
      children: "외부의 공식 사이트를 열면 그 기관의 로그인·입력·제출 절차를 이용합니다. 작성한 내용과 PDF는 자동으로 전송되지 않습니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "방문 통계"
     }), e.jsxs("dd", {
      children: ["안내 페이지는 쿠키 없이 방문 수·기기·유입 경로 등을 집계합니다. 질문 응답·서식 작성 내용과 페이지 주소에 붙은 추가 정보는 통계에 넣지 않습니다. ", e.jsx("a", {
       href: "https://vercel.com/docs/analytics/privacy-policy",
       target: "_blank",
       rel: "noreferrer",
       children: "통계 서비스의 처리 안내"
      })]
     })]
    })]
   })]
  }), e.jsxs("section", {
   className: "card info-section",
   id: "sources",
   tabIndex: -1,
   "aria-labelledby": "sources-heading",
   children: [e.jsx("h2", {
    id: "sources-heading",
    className: "section-title",
    children: "법령·서식 근거"
   }), e.jsx("p", {
    children: g
   }), e.jsx("p", {
    children: "확정 법률과 시행령안·입법예고 서식안은 구분해 표시합니다. 월 보수 신고서는 화면에 표시된 입법예고 서식안을 사용하며, 정식 제출 전 공포된 서식을 확인하세요."
   }), e.jsxs("ul", {
    className: "source-links",
    children: [e.jsxs("li", {
     children: [e.jsx("a", {
      href: "https://www.law.go.kr/LSW/lsInfoP.do?lsId=001761",
      target: "_blank",
      rel: "noreferrer",
      children: "고용보험법"
     }), " · 적용대상과 보수 합산 근거"]
    }), e.jsxs("li", {
     children: [e.jsx("a", {
      href: "https://www.law.go.kr/lsInfoP.do?efYd=20270101&lsiSeq=284441",
      target: "_blank",
      rel: "noreferrer",
      children: "고용산재보험료징수법"
     }), " · 월 보수 신고 등"]
    }), e.jsxs("li", {
     children: [e.jsx("a", {
      href: "https://www.moleg.go.kr/lawinfo/makingInfo.mo?lawSeq=87536&mid=a10104010000",
      target: "_blank",
      rel: "noreferrer",
      children: "월 보수 신고서 입법예고 공고"
     }), " · 서식안과 작성방법"]
    }), xe.map(a => e.jsxs("li", {
     children: [e.jsxs("a", {
      href: a.source,
      target: "_blank",
      rel: "noreferrer",
      children: [a.title, " 원문"]
     }), e.jsx("small", {
      children: a.version
     })]
    }, a.id))]
   }), e.jsxs("details", {
    className: "info-details",
    children: [e.jsx("summary", {
     children: "적용 예외의 법령 근거"
    }), e.jsx("ul", {
     className: "exception-list",
     children: se.map(a => e.jsxs("li", {
      children: [a.label, e.jsx("small", {
       className: "exception-basis",
       children: a.basis
      })]
     }, a.id))
    })]
   })]
  }), e.jsx(h, {
   className: "btn btn-secondary no-print",
   to: "/",
   children: "처음 화면으로 돌아가기"
  })]
 })
}


const MD = "월 보수 신고서는 입법예고 서식안으로 준비합니다(시행령안·미공포).",
 FD = [{
  id: "monthly",
  name: "근로자 월 보수 신고서",
  code: "별지 제22호의24서식안",
  state: "서식안(미공포)",
  when: "매월 지급한 근로자 보수를 신고할 때",
  point: "보수 귀속년월과 실제 지급년월을 나눠 적고, 지급총액과 보험별 월 보수를 구분해 적습니다.",
  source: "징수법 시행규칙 개정안(공고 2026-360). 현행 시행규칙에는 없는 서식입니다."
 }, {
  id: "acquire",
  name: "피보험자격 취득신고서",
  code: "현행 서식 · 월 보수 항목 개편 예정",
  state: "현행 서식 사용",
  when: "근로자를 새로 고용했거나 적용 대상이 바뀌었을 때",
  point: "취득 사유 발생일과 월 보수를 적습니다. 신고기한은 사유가 발생한 달의 다음 달 15일까지입니다.",
  source: "고용보험법 시행령 제7조, 시행규칙 개정안(공고 2026-358)."
 }, {
  id: "loss",
  name: "피보험자격 상실신고서",
  code: "현행 서식 · 월 보수 항목 개편 예정",
  state: "현행 서식 사용",
  when: "퇴사·계약 종료 등으로 자격이 끝났을 때",
  point: "상실일과 사유를 사실대로 적습니다. 2027.1.1. 전 가입자는 소득기준 미달만으로 상실신고하지 않습니다.",
  source: "고용보험법 부칙 제2조, 시행규칙 개정안(공고 2026-358)."
 }, {
  id: "daily",
  name: "근로내용 확인신고서",
  code: "현행 서식",
  state: "현행 서식 사용",
  when: "일용근로자를 고용한 달의 근로내용을 신고할 때",
  point: "해당 달에 고용한 일용근로자의 근로일과 임금을 적어 다음 달 15일까지 냅니다.",
  source: "고용보험법 시행령 제7조. 상용 월 보수 신고와 합치지 않습니다."
 }, {
  id: "sum",
  name: "보수 합산 신청서",
  code: "별지 제1호의6서식안",
  state: "서식안(미공포)",
  when: "둘 이상 사업장에서 일하는 근로자가 본인이 합산 가입을 신청할 때",
  point: "근로자 본인이 신청합니다. 사업주·대행기관은 안내만 하고 대신 신청하지 않습니다.",
  source: "고용보험법 제10조제2항제3호, 시행규칙 개정안(공고 2026-358)."
 }],
 PD = [{
  id: "pay",
  doc: "급여대장",
  check: "근로자별 보수 귀속월, 실제 지급일, 지급총액, 비과세(식대·교통비 등) 항목",
  why: "월 보수 신고는 근로한 달이 아니라 보수를 지급한 달을 기준으로 합니다."
 }, {
  id: "tax",
  doc: "국세청 간이지급명세서(근로소득) 제출 내역",
  check: "매월 제출 여부, 제출한 달과 누락·정정 내역",
  why: "월별 제출이면 공단 월 보수 신고를 갈음할 수 있습니다(시행령안 기준·미공포)."
 }, {
  id: "contract",
  doc: "근로계약서·근무표",
  check: "근로 시작일, 주당 약정 근로시간, 계약 변경일",
  why: "주 15시간 미만 여부와 취득일을 확인합니다."
 }, {
  id: "roster",
  doc: "입·퇴사자 명단",
  check: "취득·상실 사유와 발생일",
  why: "취득신고는 사유가 발생한 달의 다음 달 15일까지입니다."
 }, {
  id: "receipt",
  doc: "원천징수영수증(연말정산 자료)",
  check: "연간 보수 합계와 비과세 합계",
  why: "월별 급여대장과 숫자가 맞는지 대조하는 참고자료입니다."
 }];

function Cs({
 answers: s,
 onRestart: a
}) {
 const i = $(),
  n = () => {
   a(), i("/quiz")
  };
 return e.jsxs("section", {
  className: "page-stack",
  "aria-labelledby": "const-heading",
  children: [e.jsxs("div", {
   className: "card result-header-card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("span", {
    className: "badge badge-confirmed",
    children: "건설업·벌목업"
   }), e.jsx("h1", {
    id: "const-heading",
    className: "page-title",
    children: "건설업은 기존 신고와 동일합니다 — 개산·확정 보험료 신고 그대로 진행"
   }), e.jsx("p", {
    className: "lead-text",
    children: "건설업·벌목업은 월별 부과가 아니라 개산·확정 보험료 체계입니다. 2027년 전환 후에도 이 체계가 그대로 유지되므로, 일반 사업장의 월 보수 신고 문항은 더 확인하지 않아도 됩니다."
   }), e.jsx("p", {
    className: "body-text result-const-note",
    children: "지금 쓰던 서식과 절차로 개산보험료(원칙적으로 보험연도 3월 31일까지)·확정보험료 신고를 이어가세요. 다만 일용근로자를 고용했다면 근로내용 확인신고 등 별도 절차가 있으니 공단에 함께 확인하세요."
   }), e.jsx("p", {
    className: "disclaimer-inline",
    children: M
   })]}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "const-list-heading",
   children: [e.jsx("h2", {
    id: "const-list-heading",
    className: "section-heading",
    children: "지금 하시던 대로 이어가면 되는 일"
   }), e.jsxs("ul", {
    className: "mistake-list",
    children: [e.jsx("li", {
     children: "개산보험료 신고·납부 — 원칙적으로 해당 보험연도 3월 31일까지(징수법 제17조제1항)"
    }), e.jsx("li", {
     children: "확정보험료 신고 — 보험연도가 끝난 뒤 확정 절차에 따라 신고"
    }), e.jsx("li", {
     children: "2026년에 지급한 보수총액 신고 — 2027년 3월 15일까지 한 번 더(징수법 부칙 제2조)"
    }), e.jsx("li", {
     children: "일용근로자 근로내용 확인신고 — 해당 달 다음 달 15일까지(고용보험법 시행령 제7조)"
    })]
   }), e.jsxs("p", {
    className: "faq-source",
    children: ["근거: ", w("LAW-COL"), " · 건설업(건설장비운영업 제외)·벌목업은 현행 시행령 제19조의2 대상입니다. 2026.7.10. 입법예고안에서 이 조문을 고치는 문구는 확인되지 않았습니다."]
   })]}), e.jsxs("section", {
   className: "card contact-card",
   "aria-labelledby": "const-contact-heading",
   children: [e.jsx("h2", {
    id: "const-contact-heading",
    className: "section-heading",
    children: "확인·문의처"
   }), e.jsxs("ul", {
    className: "contact-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로복지공단 콜센터:"
     }), " ", e.jsx("a", {
      href: `tel:${N}`,
      children: N
     }), " (유료, 평일 09:00~18:00) — 개산·확정 보험료, 일용 신고"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용·산재보험 토탈서비스:"
     }), " ", e.jsx("a", {
      href: k,
      target: "_blank",
      rel: "noreferrer",
      children: k
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용노동부 고객상담센터:"
     }), " ", L, " (유료, 평일 09:00~18:00)"]
    })]
   })]}), e.jsxs("div", {
   className: "button-group print-action-row",
   children: [e.jsx("button", {
    type: "button",
    className: "btn btn-primary",
    onClick: () => window.print(),
    children: "이 안내 인쇄 (A4)"
   }), e.jsx(h, {
    to: "/guide",
    className: "btn btn-secondary",
    children: "안내문·서식 보기"
   }), e.jsx("a", {
    href: "/basis",
    className: "btn btn-secondary",
    children: "12.09 개정내용"
   }), e.jsx("button", {
    type: "button",
    className: "btn btn-secondary",
    onClick: n,
    children: "다시 진단하기"
   })]
  }), e.jsx("p", {
   className: "disclaimer-small",
   children: "건설업이 아니거나 업종이 불분명하면 다시 진단해 주세요. 업종 판단이 어려우면 공단에 사업장 업종을 먼저 확인하세요."
  })]
 });
}

function Qs() {
 return e.jsxs("section", {
  className: "page-stack",
  "aria-labelledby": "nf-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "nf-heading",
    className: "page-title",
    children: "요청하신 페이지를 찾을 수 없습니다"
   }), e.jsx("p", {
    className: "lead-text",
    children: "주소가 바뀌었거나 아직 준비되지 않은 화면입니다. 아래에서 원하는 화면으로 이동해 주세요."
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "주요 화면",
    children: [e.jsx(h, {
     to: "/",
     children: "처음 화면"
    }), e.jsx(h, {
     to: "/quiz",
     children: "사전진단"
    }), e.jsx(h, {
     to: "/guide",
     children: "안내문·서식"
    }), e.jsx(h, {
     to: "/agency",
     children: "사무대행기관"
    }), e.jsx("a", {
     href: "/calc",
     children: "모의계산"
    }), e.jsx("a", {
     href: "/basis",
     children: "12.09 개정"
    }), e.jsx("a", {
     href: "/video",
     children: "교육영상"
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: "찾는 화면이 계속 열리지 않으면 근로복지공단 1588-0075로 문의하세요."
   })]})]
 });
}

const SF_DISCLAIMER =
  "월 보수 신고서는 입법예고 서식안 기준(시행령안·미공포)이며, 실제 신고 전 공단 토탈서비스 공식 서식을 확인하세요.",
 SF_PRIVACY =
  "입력한 값은 브라우저 내에서만 처리되며 서버에 저장되지 않습니다. 화면을 닫거나 새로고침하면 입력값이 사라집니다.",
 SF_COMMON = [{
  k: "bizName",
  label: "사업장명",
  ph: "○○제조",
  col: 2
 }, {
  k: "bizNo",
  label: "사업장관리번호",
  ph: "000-00-00000"
 }, {
  k: "corpNo",
  label: "사업자등록번호",
  ph: "000-00-00000"
 }, {
  k: "worker",
  label: "근로자 성명",
  ph: "김땡땡"
 }, {
  k: "rrn",
  label: "주민등록번호",
  ph: "000000-0000000",
  col: 2
 }, {
  k: "join",
  label: "입사일",
  ph: "2027-01-02"
 }],
 SF = [{
  id: "monthly",
  name: "근로자 월 보수 신고서",
  code: "별지 제22호의24서식안",
  state: "서식안(미공포)",
  when: "매월 지급한 근로자 보수를 신고할 때",
  fields: [{
   k: "year",
   label: "보수 귀속년월",
   ph: "2027-01"
  }, {
   k: "payMonth",
   label: "보수 지급년월",
   ph: "2027-01"
  }, {
   k: "gross",
   label: "지급총액",
   ph: "3,000,000",
   money: !0
  }, {
   k: "taxfree",
   label: "비과세 금액",
   ph: "200,000",
   money: !0
  }, {
   k: "eiWage",
   label: "고용보험 월 보수",
   ph: "2,800,000",
   money: !0
  }, {
   k: "iaWage",
   label: "산재보험 월 보수",
   ph: "2,800,000",
   money: !0
  }]
 }, {
  id: "acquire",
  name: "피보험자격 취득신고서",
  code: "현행 서식 · 월 보수 항목 개편 예정",
  state: "현행 서식",
  when: "근로자를 새로 고용했거나 적용 대상이 바뀌었을 때",
  fields: [{
   k: "acquireDate",
   label: "취득일",
   ph: "2027-01-02"
  }, {
   k: "acquireWhy",
   label: "취득 사유",
   ph: "신규 채용"
  }, {
   k: "hours",
   label: "주당 소정근로시간",
   ph: "12시간"
  }, {
   k: "eiWage",
   label: "월 보수",
   ph: "900,000",
   money: !0
  }]
 }, {
  id: "loss",
  name: "피보험자격 상실신고서",
  code: "현행 서식 · 월 보수 항목 개편 예정",
  state: "현행 서식",
  when: "퇴사·계약 종료로 자격이 끝났을 때",
  fields: [{
   k: "lossDate",
   label: "상실일",
   ph: "2027-03-31"
  }, {
   k: "lossWhy",
   label: "상실 사유",
   ph: "계약 기간 만료"
  }, {
   k: "eiWage",
   label: "월 보수",
   ph: "2,800,000",
   money: !0
  }]
 }, {
  id: "daily",
  name: "근로내용 확인신고서",
  code: "현행 서식",
  state: "현행 서식",
  when: "일용근로자를 고용한 달의 근로내용을 신고할 때",
  fields: [{
   k: "workMonth",
   label: "근로 월",
   ph: "2027-01"
  }, {
   k: "workDays",
   label: "근로일수",
   ph: "12일"
  }, {
   k: "payDate",
   label: "임금 지급일",
   ph: "2027-01-31"
  }, {
   k: "gross",
   label: "임금총액",
   ph: "1,200,000",
   money: !0
  }]
 }, {
  id: "sum",
  name: "보수 합산 신청서",
  code: "별지 제1호의6서식안",
  state: "서식안(미공포)",
  when: "둘 이상 사업장 근로자가 본인이 합산 가입을 신청할 때",
  fields: [{
   k: "otherBiz",
   label: "합산할 다른 사업장명",
   ph: "△△물류",
   col: 2
  }, {
   k: "sumMonth",
   label: "합산 기준년월",
   ph: "2027-01"
  }, {
   k: "sumWage",
   label: "합산 월 보수",
   ph: "950,000",
   money: !0
  }, {
   k: "applyDate",
   label: "신청일",
   ph: "2027-01-10"
  }]
 }],
 SF_STEPS = ["서식 선택", "값 입력", "미리보기 확인", "파일 저장·제출 준비"];

function Fs() {
 const [a, i] = m.useState(1),
  [n, t] = m.useState("monthly"),
  [d, c] = m.useState({}),
  r = SF.find(o => o.id === n) || SF[0],
  u = (o, x) => c(b => ({
   ...b,
   [o]: x
  })),
  j = o => d[o] || "",
  l = o => ({
   name: o.label,
   value: j(o.k),
   ph: o.ph
  }),
  x = [...SF_COMMON, ...r.fields];
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "forms-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "forms-heading",
    className: "page-title",
    children: "표준서식 작성"
   }), e.jsx("p", {
    className: "lead-text",
    children: "서식을 고르고 값을 입력하면 미리보기와 저장 준비까지 한 화면에서 끝납니다. 실제 신고는 공식 창구에서 진행합니다."
   }), e.jsx("p", {
    className: "draft-note",
    children: SF_DISCLAIMER
   }), e.jsx("ol", {
    className: "sf-steps",
    "aria-label": "작성 단계",
    children: SF_STEPS.map((o, b) => e.jsxs("li", {
     className: "sf-step" + (a === b + 1 ? " is-current" : "") + (a > b + 1 ? " is-done" : ""),
     "aria-current": a === b + 1 ? "step" : void 0,
     children: [e.jsx("span", {
      className: "sf-step-n",
      children: b + 1
     }), e.jsx("span", {
      className: "sf-step-t",
      children: o
     })]
    }, o))
   }), e.jsxs("div", {
    className: "button-group",
    children: [e.jsx(h, {
     to: "/handouts",
     className: "btn btn-secondary",
     children: "안내문·점검표 내려받기"
    }), e.jsx(h, {
     to: "/info#filing",
     className: "btn btn-secondary",
     children: "공식 접수방법"
    })]
   })]}), a === 1 && e.jsxs("section", {
   className: "card",
   "aria-labelledby": "sf-pick-heading",
   children: [e.jsx("h2", {
    id: "sf-pick-heading",
    className: "section-heading",
    children: "1단계 · 서식 선택"
   }), e.jsx("div", {
    className: "sf-form-list",
    children: SF.map(o => e.jsxs("button", {
     type: "button",
     className: "sf-form-card" + (n === o.id ? " is-selected" : ""),
     "aria-pressed": n === o.id,
     onClick: () => t(o.id),
     children: [e.jsxs("span", {
      className: "sf-form-name",
      children: [o.name, e.jsx("small", {
       className: "form-code",
       children: o.code
      })]
     }), e.jsx("span", {
      className: "sf-form-when",
      children: o.when
     }), e.jsx("span", {
      className: "badge " + (o.state === "서식안(미공포)" ? "badge-tbd" : "badge-confirmed"),
      children: o.state
     })]
    }, o.id))
   }), e.jsxs("div", {
    className: "button-group",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => i(2),
     children: "이 서식으로 값 입력하기"
    }), e.jsx(h, {
     to: "/forms",
     className: "btn btn-secondary",
     children: "서식 안내 읽기"
    })]
   })]}), a === 2 && e.jsxs("section", {
   className: "card",
   "aria-labelledby": "sf-input-heading",
   children: [e.jsx("h2", {
    id: "sf-input-heading",
    className: "section-heading",
    children: ["2단계 · 값 입력 — ", r.name]
   }), e.jsx("p", {
    className: "calc-hint",
    children: "입력 예시는 모두 비식별 값입니다(김땡땡 · 000000-0000000). 실제 개인정보는 넣지 말고 확인용으로만 쓰세요."
   }), e.jsx("div", {
    className: "sf-grid",
    children: x.map(o => e.jsxs("div", {
     className: "sf-field" + (o.col === 2 ? " sf-field-wide" : ""),
     children: [e.jsxs("label", {
      for: "sf-" + o.k,
      children: [o.label, e.jsx("small", {
       children: "예: " + o.ph
      })]
     }), e.jsx("input", {
      id: "sf-" + o.k,
      type: "text",
      inputMode: o.money ? "numeric" : "text",
      autocomplete: "off",
      placeholder: o.ph,
      value: j(o.k),
      onChange: b => {
       const p = b.currentTarget.value;
       u(o.k, o.money ? p.replace(/[^0-9]/g, "").replace(/\B(?=(\d{3})+(?!\d))/g, ",") : p)
      }
     })]
    }, o.k))
   }), e.jsxs("div", {
    className: "button-group",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => i(3),
     children: "미리보기 확인"
    }), e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => i(1),
     children: "서식 다시 고르기"
    }), e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => c({}),
     children: "입력값 지우기"
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: SF_PRIVACY
   })]}), a === 3 && e.jsxs("section", {
   className: "card",
   "aria-labelledby": "sf-preview-heading",
   children: [e.jsx("h2", {
    id: "sf-preview-heading",
    className: "section-heading",
    children: "3단계 · 미리보기 확인"
   }), e.jsx("p", {
    className: "draft-note",
    children: SF_DISCLAIMER
   }), e.jsxs("article", {
    className: "form-doc",
    id: "form-doc",
    "aria-label": r.name + " 미리보기",
    children: [e.jsxs("div", {
     className: "form-doc-head",
     children: [e.jsxs("div", {
      className: "form-doc-side",
      children: ["접수번호 ", e.jsx("span", {
       className: "form-doc-box",
       children: " "
      })]
     }), e.jsx("h3", {
      children: r.name
     }), e.jsx("div", {
      className: "form-doc-side",
      children: e.jsx("span", {
       className: "form-doc-tag",
       children: r.state
      })
     })]
    }), e.jsx("table", {
     className: "form-doc-table",
     children: e.jsx("tbody", {
      children: [...SF_COMMON, ...r.fields].map(g2 => e.jsxs("tr", {
       children: [e.jsx("th", {
        scope: "row",
        children: g2.label
       }), e.jsx("td", {
        children: j(g2.k) ? j(g2.k) : e.jsx("span", {
         className: "form-doc-empty",
         children: "—"
        })
       })]
      }, g2.k))
     })
    }), e.jsxs("p", {
     className: "form-doc-note",
     children: ["위와 같이 신고합니다. ", e.jsxs("span", {
      children: ["신고인 ", j("bizName") || "○○제조", " (서명 또는 인)"]
     })]
    }), e.jsx("p", {
     className: "form-doc-foot",
     children: SF_DISCLAIMER
    })]
   }), e.jsxs("div", {
    className: "button-group",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => i(4),
     children: "저장·제출 준비로"
    }), e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => i(2),
     children: "값 수정하기"
    })]
   })]}), a === 4 && e.jsxs("section", {
   className: "card",
   "aria-labelledby": "sf-save-heading",
   children: [e.jsx("h2", {
    id: "sf-save-heading",
    className: "section-heading",
    children: "4단계 · 파일 저장·제출 준비"
   }), e.jsx("p", {
    className: "draft-note",
    children: SF_DISCLAIMER
   }), e.jsxs("ol", {
    className: "changes-list",
    children: [e.jsx("li", {
     children: "‘미리보기 인쇄·PDF 저장’을 누르면 인쇄 창이 열립니다. 프린터 대신 ‘PDF로 저장’을 고르면 작성한 서식이 파일로 남습니다."
    }), e.jsx("li", {
     children: "제출 전에 근로복지공단 토탈서비스에서 공포된 공식 서식과 입력 항목을 다시 확인하세요."
    }), e.jsx("li", {
     children: "전자신고는 토탈서비스에서, 국세청 소득자료는 홈택스에서 접수합니다. 이 화면은 준비까지만 돕습니다."
    })]
   }), e.jsxs("div", {
    className: "button-group no-print",
    children: [e.jsx("button", {
     type: "button",
     className: "btn btn-primary",
     onClick: () => window.print(),
     children: "미리보기 인쇄·PDF 저장"
    }), e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => i(3),
     children: "미리보기로 돌아가기"
    }), e.jsx("button", {
     type: "button",
     className: "btn btn-secondary",
     onClick: () => {
      c({}), i(1)
     },
     children: "처음부터 다시 작성"
    }), e.jsx("a", {
     className: "btn btn-secondary",
     href: k,
     target: "_blank",
     rel: "noreferrer",
     children: "토탈서비스 공식 서식"
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: SF_PRIVACY
   }), e.jsxs("div", {
    className: "form-doc form-doc-print",
    children: [e.jsxs("div", {
     className: "form-doc-head",
     children: [e.jsx("h3", {
      children: r.name
     }), e.jsx("div", {
      className: "form-doc-side",
      children: e.jsx("span", {
       className: "form-doc-tag",
       children: r.state
      })
     })]
    }), e.jsx("table", {
     className: "form-doc-table",
     children: e.jsx("tbody", {
      children: [...SF_COMMON, ...r.fields].map(g2 => e.jsxs("tr", {
       children: [e.jsx("th", {
        scope: "row",
        children: g2.label
       }), e.jsx("td", {
        children: j(g2.k) || " "
       })]
      }, g2.k))
     })
    }), e.jsxs("p", {
     className: "form-doc-note",
     children: ["위와 같이 신고합니다. ", e.jsxs("span", {
      children: ["신고인 ", j("bizName") || "○○제조", " (서명 또는 인) · ", j("applyDate") || j("payMonth") || "2027-01", "."]
     })]
    }), e.jsx("p", {
     className: "form-doc-foot",
     children: SF_DISCLAIMER
    })]
   })]}), e.jsxs("section", {
   className: "card no-print",
   "aria-labelledby": "sf-forms-heading",
   children: [e.jsx("h2", {
    id: "sf-forms-heading",
    className: "section-heading",
    children: "서식 5종 안내"
   }), e.jsx("div", {
    className: "faq-list",
    children: SF.map(o => e.jsxs("details", {
     className: "faq-item",
     id: "form-" + o.id,
     children: [e.jsxs("summary", {
      className: "faq-summary",
      children: [e.jsxs("span", {
       className: "faq-question",
       children: [o.name, " ", e.jsx("small", {
        className: "form-code",
        children: o.code
       })]
      }), e.jsx("span", {
       className: "badge " + (o.state === "서식안(미공포)" ? "badge-tbd" : "badge-confirmed"),
       children: o.state
      })]
     }), e.jsxs("div", {
      className: "faq-body",
      children: [e.jsxs("p", {
       children: [e.jsx("strong", {
        children: "쓰는 때:"
       }), " ", o.when]
      }), e.jsxs("p", {
       className: "faq-source",
       children: ["입력 칸: ", [...SF_COMMON, ...o.fields].map(g2 => g2.label).join(" · ")]
      })]
     })]
    }, o.id))
   })]})]
 });
}

function Ps() {
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "merged-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("span", {
    className: "badge badge-confirmed",
    children: "통합 안내"
   }), e.jsx("h1", {
    id: "merged-heading",
    className: "page-title",
    children: "사진 준비 기능은 ‘표준서식 작성’으로 통합되었습니다"
   }), e.jsx("p", {
    className: "lead-text",
    children: "급여대장을 사진으로 찍어 읽던 기능은 표준서식 작성 화면으로 합쳤습니다. 서식을 고르고 값을 직접 입력하면 미리보기와 저장 준비까지 한 흐름에서 끝납니다."
   }), e.jsxs("div", {
    className: "button-group",
    children: [e.jsx(h, {
     to: "/forms",
     className: "btn btn-primary",
     children: "표준서식 작성으로 이동"
    }), e.jsx(h, {
     to: "/handouts",
     className: "btn btn-secondary",
     children: "안내문·점검표 내려받기"
    }), e.jsx(h, {
     to: "/guide",
     className: "btn btn-secondary",
     children: "안내문·서식 안내로 이동"
    })]
   })]}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "merged-why-heading",
   children: [e.jsx("h2", {
    id: "merged-why-heading",
    className: "section-heading",
    children: "표준서식 작성에서 하는 일"
   }), e.jsxs("ol", {
    className: "changes-list",
    children: [e.jsx("li", {
     children: "서식 선택 — 월 보수 신고서(서식안)·취득·상실·근로내용 확인·보수 합산 신청 중 고르기"
    }), e.jsx("li", {
     children: "값 입력 — 사업장·근로자 정보와 귀속년월·지급년월·보수 금액 입력"
    }), e.jsx("li", {
     children: "미리보기 확인 — 서식안 그대로의 배치로 값을 확인하고 빈칸 점검"
    }), e.jsx("li", {
     children: "파일 저장·제출 준비 — 인쇄 창에서 PDF로 저장하고 공식 창구에서 접수"
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: "월 보수 신고서는 입법예고 서식안 기준(시행령안·미공포)이며, 실제 신고 전 공단 토탈서비스 공식 서식을 확인하세요."
   })]})]
 });
}

function Us() {
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "faq-page-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "faq-page-heading",
    className: "page-title",
    children: "자주 묻는 질문"
   }), e.jsx("p", {
    className: "lead-text",
    children: "가입·자격, 보수·신고, 정정·실무, 대행기관 실무 순으로 정리했습니다. 답의 근거와 한정어를 함께 표시합니다."
   }), e.jsxs("nav", {
    className: "quick-links",
    "aria-label": "질문 주제",
    children: J.map(n => e.jsx("a", {
     href: "#" + n.id,
     children: n.title
    }, n.id))
   })]}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "faq-page-list-heading",
   children: [e.jsx("h2", {
    id: "faq-page-list-heading",
    className: "visually-hidden",
    children: "질문 목록"
   }), J.map(n => e.jsxs("section", {
    className: "faq-group",
    "aria-labelledby": n.id,
    children: [e.jsx("h3", {
     id: n.id,
     className: "task-title",
     children: n.title
    }), e.jsx("div", {
     className: "faq-list",
     children: X.filter(t => t.status !== "inactive" && n.ids.includes(t.id)).map(t => e.jsxs("details", {
      id: "all-" + t.id.toLowerCase(),
      className: "faq-item",
      children: [e.jsx("summary", {
       className: "faq-summary",
       children: e.jsx("span", {
        className: "faq-question",
        children: t.question
       })
      }), e.jsxs("div", {
       className: "faq-body",
       children: [e.jsx("p", {
        children: t.answer
       }), e.jsx("p", {
        className: "faq-next",
        children: "확정 시행령이 공포되면 근로복지공단 안내로 이 답을 갱신합니다. 그 전에는 고용·산재보험 토탈서비스 공지와 근로복지공단 1588-0075에서 확인하세요."
       }), e.jsxs("p", {
        className: "faq-source",
        children: ["근거: ", w(t.sourceId, t.sourceRefs)]
       })]
      })]
     }, t.id))
    })]
   }, n.id))]}), e.jsxs("section", {
   className: "card contact-card",
   children: [e.jsx("h2", {
    className: "section-heading",
    children: "더 확인할 곳"
   }), e.jsxs("ul", {
    className: "contact-list",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "근로복지공단 콜센터:"
     }), " ", e.jsx("a", {
      href: `tel:${N}`,
      children: N
     }), " (유료, 평일 09:00~18:00)"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용노동부 고객상담센터:"
     }), " ", L, " (유료, 평일 09:00~18:00)"]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "고용·산재보험 토탈서비스:"
     }), " ", e.jsx("a", {
      href: k,
      target: "_blank",
      rel: "noreferrer",
      children: k
     })]
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: I
   })]})]
 });
}

function Hs() {
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "how-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "how-heading",
    className: "page-title",
    children: "이용방법"
   }), e.jsx("p", {
    className: "lead-text",
    children: "사전진단으로 우리 사업장 할 일을 확인하고, 안내문·서식과 점검표로 준비한 뒤, 공식 창구에서 신고하세요. 화면마다 1분 안에 끝납니다."
   }), e.jsxs("ol", {
    className: "diagnosis-flow",
    "aria-label": "이용 순서",
    children: [e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "1. 사전진단"
     }), e.jsx("span", {
      children: "9문항 · 1번(건설업)에서 ‘예’면 바로 결과"
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "2. 결과 확인"
     }), e.jsx("span", {
      children: "할 일·마감일·근거를 확인하고 인쇄"
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "3. 서식·점검표"
     }), e.jsx("span", {
      children: "안내문·서식 5종 안내와 점검표 내려받기"
     })]
    }), e.jsxs("li", {
     children: [e.jsx("strong", {
      children: "4. 공식 신고"
     }), e.jsx("span", {
      children: "토탈서비스·국세청 등 공식 창구에서 접수"
     })]
    })]
   }), e.jsx("p", {
    className: "draft-note",
    children: MD
   })]}), e.jsx(Sv, {}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "how-link-heading",
   children: [e.jsx("h2", {
    id: "how-link-heading",
    className: "section-heading",
    children: "바로 가기"
   }), e.jsxs("ul", {
    className: "resource-grid",
    children: [e.jsx("li", {
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/quiz",
      children: [e.jsx("strong", {
       children: "사전진단 시작"
      }), e.jsx("span", {
       children: "9문항 · 기본 4문항 먼저"
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/forms",
      children: [e.jsx("strong", {
       children: "서식 안내"
      }), e.jsx("span", {
       children: "서식 5종 · 작성 순서 · 내려받기"
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/tools/photo-prep/",
      children: [e.jsx("strong", {
       children: "준비자료 체크리스트"
      }), e.jsx("span", {
       children: "급여대장·국세청 내역 확인"
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs("a", {
      className: "resource-link",
      href: "/video",
      children: [e.jsx("strong", {
       children: "7분 8초 직원 교육영상"
      }), e.jsx("span", {
       children: "자막 기본 표시 · 대본 보기 · 13쪽"
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs("a", {
      className: "resource-link",
      href: "/calc",
      children: [e.jsx("strong", {
       children: "보험료 모의계산"
      }), e.jsx("span", {
       children: "1.8% vs 2.0%(시행예정)"
      })]
     })
    }), e.jsx("li", {
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/agency",
      children: [e.jsx("strong", {
       children: "사무대행기관 자료실"
      }), e.jsx("span", {
       children: "위탁 점검표 · 실무 Q&A"
      })]
     })
    })]
   })]})]
 });
}

function Ws() {
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "privacy-page-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "privacy-page-heading",
    className: "page-title",
    children: "입력정보 처리 안내"
   }), e.jsx("p", {
    className: "lead-text",
    children: "이 서비스가 어떤 정보를 받고 어디에 두는지 정리했습니다. 맞춤 안내 응답은 저장하지 않습니다."
   })]}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "privacy-list-heading",
   children: [e.jsx("h2", {
    id: "privacy-list-heading",
    className: "section-heading",
    children: "항목별 안내"
   }), e.jsxs("dl", {
    className: "info-list",
    children: [e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "맞춤 안내 응답"
     }), e.jsx("dd", {
      children: "성명·사업장명 없이 질문에 답합니다. 응답은 열린 화면의 메모리에서만 쓰고 새로고침하면 초기화되며 서버로 보내지 않습니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "준비자료 체크리스트"
     }), e.jsx("dd", {
      children: "체크 표시는 현재 화면에만 남습니다. 자료를 올리거나 사진을 보내는 기능은 없습니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "내려받은 파일"
     }), e.jsx("dd", {
      children: "안내문·점검표·서식 안내 PDF와 엑셀은 내 기기에 저장됩니다. 공유 전에 내용을 확인하세요."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "방문 통계"
     }), e.jsx("dd", {
      children: "쿠키 없이 방문 수·기기·유입 경로만 집계합니다. 질문 응답과 작성 내용, 주소에 붙은 추가 정보는 통계에 넣지 않습니다."
     })]
    }), e.jsxs("div", {
     children: [e.jsx("dt", {
      children: "공식 사이트로 이동할 때"
     }), e.jsx("dd", {
      children: "토탈서비스·정부24 등 외부 사이트를 열면 그 기관의 절차를 따릅니다. 이 화면의 내용이 자동으로 전송되지는 않습니다."
     })]
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: [I, " 개인정보 처리와 관련한 자세한 내용은 ", e.jsx(h, {
     to: "/info#privacy",
     children: "이용 안내의 입력정보 처리"
    }), " 항목에서도 확인할 수 있습니다."]
   })]})]
 });
}

const HD = [{
 id: "guide",
 name: "사업주 안내문",
 file: "/handouts/workplace-guide.pdf",
 meta: "PDF 1쪽",
 desc: "제도 변화와 준비사항 요약. 사업주에게 나눠 주는 1장 안내문"
}, {
 id: "checklist-pdf",
 name: "전환 점검표",
 file: "/handouts/checklist.pdf",
 meta: "PDF · A4",
 desc: "인쇄해 함께 확인하는 10항목 점검표"
}, {
 id: "checklist-xlsx",
 name: "전환 점검표",
 file: "/checklist.xlsx",
 meta: "엑셀",
 desc: "항목별 완료·확인 필요 표시"
}];

function Ls() {
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "handouts-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "handouts-heading",
    className: "page-title",
    children: "안내문·점검표 내려받기"
   }), e.jsx("p", {
    className: "lead-text",
    children: "사업장에 배포할 안내문과 점검표를 파일로 받으세요. 파일은 내 기기에 저장되며 서버에 남지 않습니다."
   }), e.jsx("p", {
    className: "draft-note",
    children: "월 보수 신고서는 입법예고 서식안 기준(시행령안·미공포)이며, 실제 신고 전 공단 토탈서비스 공식 서식을 확인하세요."
   })]}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "handouts-list-heading",
   children: [e.jsx("h2", {
    id: "handouts-list-heading",
    className: "section-heading",
    children: "내려받을 파일"
   }), e.jsxs("ul", {
    className: "resource-grid",
    children: [HD.map(o => e.jsx("li", {
     children: e.jsxs("a", {
      className: "resource-link",
      href: o.file,
      download: o.id === "captions" ? void 0 : o.name + (o.meta === "엑셀" ? ".xlsx" : ".pdf"),
      children: [e.jsxs("strong", {
       children: [o.name, " ", e.jsx("small", {
        children: o.meta
       })]
      }), e.jsx("span", {
       children: o.desc
      })]
     })
    }, o.id)), e.jsx("li", {
     children: e.jsxs(h, {
      className: "resource-link",
      to: "/forms",
      children: [e.jsx("strong", {
       children: "표준서식 작성"
      }), e.jsx("span", {
       children: "서식 선택 · 값 입력 · 미리보기 · 저장"
      })]
     })
    })]
   }), e.jsx("p", {
    className: "disclaimer-small",
    children: "내려받은 파일은 개인정보가 없는 안내자료입니다. 사업장명·담당자 이름을 직접 적어 배포해도 되지만, 외부에 공유할 때는 담당자 개인정보를 가린 뒤 사용하세요."
   })]}), e.jsxs("div", {
   className: "button-group",
   children: [e.jsx(h, {
    to: "/forms",
    className: "btn btn-primary",
    children: "표준서식 작성으로"
   }), e.jsx(h, {
    to: "/guide",
    className: "btn btn-secondary",
    children: "안내문·서식 안내"
   }), e.jsx(h, {
    to: "/agency",
    className: "btn btn-secondary",
    children: "사무대행기관 자료실"
   })]
  })]
 });
}

const ND = [{
 id: "N-20261211-1",
 date: "2026.12.11.",
 title: "직원 교육영상을 7분 8초로 교체했습니다",
 body: "교육영상을 공단 직원 교육용 7분 8초(13쪽) 영상으로 바꿨습니다. 다섯 가지 변화, 확정과 미확정의 구분, 상황별 안내, 민원 응대 문답을 사례·퀴즈와 함께 담았고 자막과 전체 대본도 새 영상에 맞췄습니다."
}, {
 id: "N-20261210",
 date: "2026.12.10.",
 title: "안내 기준일을 2026.12.10.로 통일했습니다",
 body: "홈·안내문·서식·사무대행기관·모의계산·개정내용·교육영상의 기준일을 2026.12.10.로 맞췄습니다. 이전 화면의 11.27.·12.9. 표기는 기준일이 아니었습니다."
}, {
 id: "N-20261210-2",
 date: "2026.12.10.",
 title: "표준서식 작성 화면을 열었습니다",
 body: "서식 선택 → 값 입력 → 미리보기 확인 → 파일 저장·제출 준비 4단계로 서식을 작성합니다. 월 보수 신고서는 입법예고 서식안(시행령안·미공포)이며 확정 시행규칙 공포 전입니다."
}, {
 id: "N-20261210-6",
 date: "2026.12.10.",
 title: "사진 준비 기능을 표준서식 작성으로 통합했습니다",
 body: "급여대장을 사진으로 찍어 읽던 기능은 표준서식 작성 화면으로 합쳤습니다. 기존 주소(/tools/photo-prep/)로 들어오면 통합 안내와 함께 표준서식 작성으로 이동할 수 있습니다."
}, {
 id: "N-20261210-3",
 date: "2026.12.10.",
 title: "사전진단을 건설업 문항부터 시작하도록 바꿨습니다",
 body: "1번 문항에서 건설업·벌목업에 해당한다고 답하면 기존 개산·확정 보험료 신고 안내 결과로 바로 이동하고 진단을 마칩니다. 해당하지 않으면 나머지 8문항을 이어서 확인합니다."
}, {
 id: "N-20261210-4",
 date: "2026.12.10.",
 title: "교육영상에 자막과 전체 대본을 넣었습니다",
 body: "교육영상에 구간별 자막(WebVTT)과 전체 대본 보기를 추가했습니다. 소리 없이도 장면별 설명을 읽을 수 있습니다."
}, {
 id: "N-20261210-5",
 date: "2026.12.10.",
 title: "사무대행기관 실무 Q&A를 보강했습니다",
 body: "위탁 시 월 보수 신고 처리, 매월 보내야 하는 자료, 누락 시 과태료·보험료 산정, 대행 수수료와 문의처를 새로 정리했습니다."
}, {
 id: "N-20261209",
 date: "2026.12.09.",
 title: "12.09. 개정내용을 반영했습니다",
 body: "확정 법률 3건과 시행예정(공포 전) 8건, 공단 내부 규정개정(안) 6항목을 확정과 시행예정으로 나눠 정리했습니다."
}];

function Ks() {
 return e.jsxs("article", {
  className: "page-stack",
  "aria-labelledby": "notice-heading",
  children: [e.jsxs("div", {
   className: "card",
   children: [e.jsx("p", {
    className: "eyebrow",
    children: g
   }), e.jsx("h1", {
    id: "notice-heading",
    className: "page-title",
    children: "공지사항"
   }), e.jsx("p", {
    className: "lead-text",
    children: "화면과 안내가 바뀐 내용을 날짜순으로 적었습니다. 시행령안은 아직 공포 전이므로 금액·기한은 확정본으로 다시 확인하세요."
   }), e.jsx("p", {
    className: "draft-note",
    children: "월 보수 신고서는 입법예고 서식안으로 준비합니다(시행령안·미공포)."
   })]}), e.jsxs("section", {
   className: "card",
   "aria-labelledby": "notice-list-heading",
   children: [e.jsx("h2", {
    id: "notice-list-heading",
    className: "visually-hidden",
    children: "공지 목록"
   }), e.jsx("ul", {
    className: "changelog-list",
    children: ND.map(n => e.jsxs("li", {
     id: n.id,
     className: "notice-card",
     children: [e.jsx("span", {
      className: "changelog-date",
      children: n.date
     }), e.jsx("strong", {
      children: n.title
     }), e.jsx("p", {
      children: n.body
     })]
    }, n.id))
   })]})]
 });
}

function gs() {
 const {
  pathname: s,
  hash: a
 } = P();
 return m.useEffect(() => {
  const i = requestAnimationFrame(() => {
   const n = a ? document.getElementById(decodeURIComponent(a.slice(1))) : null;
   if (n) {
    const t = n.closest("details");
    t && (t.open = !0), n.scrollIntoView({
     block: "start"
    })
   } else {
    window.scrollTo({
     top: 0,
     left: 0,
     behavior: "instant"
    });
    const t = document.querySelector("main h1");
    t && (t.tabIndex = -1, t.focus({
     preventScroll: !0
    }))
   }
  });
  return () => cancelAnimationFrame(i)
 }, [s, a]), null
}

function vs({
 onEnter: s
}) {
 const [a, i] = m.useState(!1);
 return e.jsxs("main", {
  className: "intro-screen no-print",
  "aria-labelledby": "intro-heading",
  children: [e.jsxs("header", {
   className: "intro-heading",
   children: [e.jsx("h1", {
    id: "intro-heading",
    tabIndex: -1,
    children: "우리 사업장 바로알기"
   }), e.jsx("p", {
    children: "34초 소개영상"
   })]
  }), e.jsx("div", {
   className: "intro-media",
   children: e.jsxs("video", {
    playsInline: !0,
    controls: !0,
    preload: "none",
    width: "1280",
    height: "720",
    poster: "/assets/intro/workplace-intro-prep-cover.webp",
    "aria-label": "우리 사업장 소개영상, 34초",
    onEnded: s,
    onError: () => i(!0),
    children: [e.jsx("source", {
     src: "/assets/intro/workplace-intro-mascots-natural.mp4",
     type: "video/mp4"
    }), "이 브라우저에서는 영상을 재생할 수 없습니다."]
   })
  }), e.jsx("div", {
   className: "intro-actions",
   children: e.jsx("button", {
    type: "button",
    className: "btn btn-primary",
    onClick: s,
    children: "바로 이용하기"
   })
  }), e.jsx("p", {
   className: "intro-hint",
   role: a ? "status" : void 0,
   children: a ? "영상을 불러오지 못했습니다. 바로 이용하기로 진행하세요." : "영상이 끝나면 이용화면으로 이동합니다."
  })]
 })
}

function ks() {
 const {
  pathname: s,
  hash: a
 } = P(), [i, n] = m.useState(() => s !== "/" || !!a), t = s === "/" && !a && !i, [d, c] = m.useState({}), r = () => {
  n(!0), requestAnimationFrame(() => {
   var l;
   return (l = document.getElementById("home-heading")) == null ? void 0 : l.focus()
  })
 }, u = (l, o) => {
  c(x => ({
   ...x,
   [l]: o
  }))
 }, j = () => {
  c({})
 };
 return e.jsxs(e.Fragment, {
  children: [t && e.jsx(vs, {
   onEnter: r
  }), e.jsxs("div", {
   className: "app-shell",
   hidden: t,
   children: [e.jsx(gs, {}), e.jsx("a", {
    href: "#main-content",
    className: "skip-link no-print",
    children: "본문으로 바로가기"
   }), e.jsx("header", {
    className: "site-header no-print",
    children: e.jsxs("div", {
     className: "container header-inner",
     children: [e.jsx(h, {
      to: "/",
      className: "brand-link",
      children: "우리 사업장 바로알기"
     }), e.jsxs("nav", {
      "aria-label": "주요 메뉴",
      className: "site-nav",
      children: [e.jsx(F, {
       to: "/quiz",
       className: ({
        isActive: l
       }) => l ? "nav-link active" : "nav-link",
       children: "사전진단"
      }), e.jsx(F, {
       to: "/guide",
       className: ({
        isActive: l
       }) => l ? "nav-link active" : "nav-link",
       children: "안내문·서식"
      }), e.jsx(F, {
       to: "/agency",
       className: ({
        isActive: l
       }) => l ? "nav-link active" : "nav-link",
       children: "사무대행기관"
      }), e.jsx("a", {
       href: "/calc",
       className: "nav-link",
       children: "모의계산"
      }), e.jsx("a", {
       href: "/basis",
       className: "nav-link",
       children: "12.09 개정"
      }), e.jsx("a", {
       href: "/video",
       className: "nav-link",
       children: "교육영상"
      })]
     })]
    })
   }), e.jsx("main", {
    id: "main-content",
    className: "container main-content",
    children: e.jsxs(me, {
     children: [e.jsx(f, {
      path: "/",
      element: e.jsx(Je, {
       onStart: j
      })
     }), e.jsx(f, {
      path: "/quiz",
      element: e.jsx(B, {
       answers: d,
       onSelectAnswer: u
      })
     }), e.jsx(f, {
      path: "/quiz/guide",
      element: e.jsx(ts, {
       answers: d
      })
     }), e.jsx(f, {
      path: "/quiz/:id",
      element: e.jsx(B, {
       answers: d,
       onSelectAnswer: u
      })
     }), e.jsx(f, {
      path: "/quiz/edit/:from/:id",
      element: e.jsx(B, {
       answers: d,
       onSelectAnswer: u
      })
     }), e.jsx(f, {
      path: "/result",
      element: e.jsx(bs, {
       answers: d,
       onRestart: j
      })
     }), e.jsx(f, {
      path: "/guide",
      element: e.jsx(as, {})
     }), e.jsx(f, {
      path: "/agency",
      element: e.jsx(Be, {})
     }), e.jsx(f, {
      path: "/consult",
      element: e.jsx($e, {})
     }), e.jsx(f, {
      path: "/worker",
      element: e.jsx(fs, {})
     }), e.jsx(f, {
      path: "/info",
      element: e.jsx(Ns, {})
     }), e.jsx(f, {
      path: "/forms",
      element: e.jsx(Fs, {})
     }), e.jsx(f, {
      path: "/handouts",
      element: e.jsx(Ls, {})
     }), e.jsx(f, {
      path: "/tools/photo-prep",
      element: e.jsx(Ps, {})
     }), e.jsx(f, {
      path: "/tools/photo-prep/",
      element: e.jsx(Ps, {})
     }), e.jsx(f, {
      path: "/faq",
      element: e.jsx(Us, {})
     }), e.jsx(f, {
      path: "/how",
      element: e.jsx(Hs, {})
     }), e.jsx(f, {
      path: "/privacy",
      element: e.jsx(Ws, {})
     }), e.jsx(f, {
      path: "/notice",
      element: e.jsx(Ks, {})
     }), e.jsx(f, {
      path: "*",
      element: e.jsx(Qs, {})
     })]
    })
   }), e.jsx("footer", {
    className: "site-footer",
    children: e.jsxs("div", {
     className: "container footer-inner",
     children: [e.jsxs("div", {
      className: "footer-heading",
      children: [e.jsx("strong", {
       children: "우리 사업장 바로알기"
      }), e.jsxs("p", {
       className: "footer-basis",
       children: ["안내 기준일 ", g.split(" 기준")[0]]
      })]
     }), e.jsx("p", {
      className: "footer-disclaimer",
      children: "제도 이해와 사업장별 사전 준비를 돕습니다. 최종 제출 전 공식 안내를 확인하세요."
     }), e.jsxs("nav", {
      className: "footer-links",
      "aria-label": "서비스 이용 안내",
      children: [e.jsx(h, {
       to: "/how",
       children: "이용방법"
      }), e.jsx(h, {
       to: "/forms",
       children: "표준서식 작성"
      }), e.jsx(h, {
       to: "/handouts",
       children: "내려받기"
      }), e.jsx(h, {
       to: "/faq",
       children: "자주 묻는 질문"
      }), e.jsx(h, {
       to: "/notice",
       children: "공지"
      }), e.jsx(h, {
       to: "/privacy",
       children: "입력정보 처리 안내"
      }), e.jsx(h, {
       to: "/info#sources",
       children: "법령·서식 근거"
      })]
     })]
    })
   })]
  })]
 })
}

function ys(s) {
 try {
  const a = new URL(s.url);
  return a.search = "", a.hash = "", {
   ...s,
   url: a.toString()
  }
 } catch {
  return {
   ...s,
   url: s.url.split(/[?#]/)[0]
  }
 }
}
je.createRoot(document.getElementById("root")).render(e.jsx(m.StrictMode, {
 children: e.jsxs(pe, {
  children: [e.jsx(ks, {}), e.jsx(Le, {
   beforeSend: ys
  })]
 })
}));
/* 내려받기 안내 토스트 — PDF·엑셀 등 파일 링크를 누르면 화면 오른쪽 아래에 안내를 띄운다.
   파일 자체는 브라우저가 그대로 내려받는다. 화면 이동은 막지 않는다. */
(function () {
  'use strict';

  var TOAST_ID = 'nuri-toast';
  var timer = null;

  function ensureToast() {
    var el = document.getElementById(TOAST_ID);
    if (el) return el;
    el = document.createElement('div');
    el.id = TOAST_ID;
    el.className = 'nuri-toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.hidden = true;
    document.body.appendChild(el);
    return el;
  }

  function show(text) {
    var el = ensureToast();
    el.textContent = text;
    el.hidden = false;
    /* 강제 리플로우로 전환 효과를 다시 시작한다. */
    void el.offsetWidth;
    el.classList.add('is-visible');
    if (timer) window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      el.classList.remove('is-visible');
      timer = window.setTimeout(function () {
        el.hidden = true;
      }, 260);
    }, 3400);
  }

  function fileName(link) {
    var name = link.getAttribute('download');
    if (name) return name;
    var path = link.getAttribute('href') || '';
    var last = path.split('?')[0].split('/').pop();
    return last || link.textContent.replace(/\s+/g, ' ').trim().slice(0, 40);
  }

  function isFile(link) {
    if (!link || link.tagName !== 'A') return false;
    if (link.hasAttribute('download')) return true;
    var href = link.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return false;
    if (/^(https?:)?\/\//i.test(href)) return /\.(pdf|xlsx|xls|csv|hwp|hwpx|zip|vtt|ics)(\?|$)/i.test(href);
    return /\.(pdf|xlsx|xls|csv|hwp|hwpx|zip|vtt|ics|mp4)(\?|$)/i.test(href);
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest('a') : null;
    if (!link || !isFile(link)) return;
    var name = fileName(link);
    var opensTab = link.getAttribute('target') === '_blank';
    show(opensTab ? '새 탭에서 파일을 엽니다 — ' + name : '다운로드가 시작되었습니다 — ' + name);
  });

  /* SPA에서 화면이 바뀌어도 토스트 노드가 사라지지 않도록 확인 */
  var observer = new MutationObserver(function () {
    if (!document.getElementById(TOAST_ID) && document.body) {
      var el = ensureToast();
      el.hidden = true;
    }
  });
  if (document.body) {
    observer.observe(document.body, { childList: true });
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      observer.observe(document.body, { childList: true });
    });
  }
})();

/* 홈 화면 바로가기 3개(보험료 모의계산 · 12.09. 개정내용 · 직원 교육영상)를 붙이는 보강 스크립트.
   - 11/29 V2의 React 화면을 다시 그리지 않고, 히어로 카드의 기능 목록 바로 아래에만 삽입한다.
   - 링크는 일반 <a href>라서 페이지 이동은 브라우저가 그대로 처리한다(SPA 상태를 건드리지 않음).
   - 화면 전환으로 노드가 사라지면 MutationObserver가 같은 자리에 다시 붙인다. */
(function () {
  'use strict';

  var MARK = 'data-nuri-shortcuts';
  var mounted = null;

  function build() {
    var wrap = document.createElement('div');
    wrap.className = 'nuri-shortcuts no-print';
    wrap.setAttribute(MARK, '');
    wrap.setAttribute('aria-label', '추가 바로가기');
    wrap.innerHTML =
      '<a class="nuri-shortcut" href="/calc" data-testid="calc-entry">' +
      '<span class="nuri-shortcut-text">' +
      '<strong>보험료 모의계산</strong>' +
      '<span>1.8% vs 2.0%(시행예정) · 두루누리 80%</span>' +
      '</span>' +
      '<span class="nuri-shortcut-arrow" aria-hidden="true">→</span>' +
      '</a>' +
      '<a class="nuri-shortcut" href="/basis" data-testid="basis-entry">' +
      '<span class="nuri-shortcut-text">' +
      '<strong>12.09. 개정내용</strong>' +
      '<span>확정 3건 · 시행예정(공포 전) 8건</span>' +
      '</span>' +
      '<span class="nuri-shortcut-arrow" aria-hidden="true">→</span>' +
      '</a>' +
      '<a class="nuri-shortcut nuri-shortcut-wide" href="/video" data-testid="video-entry">' +
      '<span class="nuri-shortcut-text">' +
      '<strong>직원 교육영상 · 7분 8초</strong>' +
      '<span>구간 이동 · 영상과 함께 보는 5단계 정리</span>' +
      '</span>' +
      '<span class="nuri-shortcut-arrow" aria-hidden="true">→</span>' +
      '</a>';
    var label = document.createElement('p');
    label.className = 'nuri-shortcuts-label no-print';
    label.setAttribute(MARK + '-label', '');
    label.textContent = '바로 확인할 자료';
    var frag = document.createDocumentFragment();
    frag.appendChild(label);
    frag.appendChild(wrap);
    return frag;
  }

  function remove() {
    var nodes = document.querySelectorAll('[' + MARK + '], [' + MARK + '-label]');
    for (var i = 0; i < nodes.length; i += 1) {
      if (nodes[i].parentNode) nodes[i].parentNode.removeChild(nodes[i]);
    }
    mounted = null;
  }

  function ensure() {
    var heading = document.getElementById('home-heading');
    var host = heading ? heading.closest('.hero-card') : null;
    if (!host) {
      if (document.querySelector('[' + MARK + ']')) remove();
      return;
    }
    if (host.querySelector('[' + MARK + ']')) return;
    var anchor = host.querySelector('.service-actions');
    if (anchor && anchor.parentNode === host) {
      anchor.after(build());
    } else {
      host.appendChild(build());
    }
    mounted = host.querySelector('[' + MARK + ']');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensure);
  } else {
    ensure();
  }

  var scheduled = false;
  var observer = new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(function () {
      scheduled = false;
      ensure();
    });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
})();

/* 개정내용 화면: 모두 펼치기·접기 (CSP 적용을 위해 basis.html 안에서 분리) */
(function () {
  var sections = document.querySelectorAll('details.basis-section');
  var toggle = document.getElementById('basis-toggle-all');

  function openAll(open) {
    for (var i = 0; i < sections.length; i += 1) sections[i].open = open;
    if (toggle) toggle.textContent = open ? '전체 접기' : '전체 펼치기';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var anyClosed = false;
      for (var i = 0; i < sections.length; i += 1) if (!sections[i].open) anyClosed = true;
      openAll(anyClosed);
    });
  }

  var chips = document.querySelectorAll('.chip[data-open]');
  for (var i = 0; i < chips.length; i += 1) {
    chips[i].addEventListener('click', function (event) {
      var id = event.currentTarget.getAttribute('data-open');
      var target = document.getElementById(id);
      if (target) {
        target.open = true;
        event.preventDefault();
        target.scrollIntoView({ block: 'start', behavior: 'smooth' });
        history.replaceState(null, '', '#' + id);
      }
    });
  }
})();

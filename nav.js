// スマホ幅のハンバーガーメニュー
(function () {
  var header = document.querySelector('.nav');
  var button = header && header.querySelector('.nav__toggle');
  if (!button) return;

  function setOpen(open) {
    header.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
  }

  button.addEventListener('click', function () {
    setOpen(!header.classList.contains('is-open'));
  });
  header.querySelector('.nav__links').addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && header.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });
})();

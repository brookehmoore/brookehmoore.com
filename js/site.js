// brookehmoore.com: mobile menu, Instagram tap captions, protected email links.
(function () {
  // Email: assembled here so the address isn't in the HTML for scrapers.
  document.querySelectorAll('[data-email]').forEach(function (a) {
    var p = a.getAttribute('data-email').split('|');
    a.href = 'mailto:' + p[0] + '@' + p[1];
  });

  // Mobile menu
  var openBtn = document.querySelector('.menu-open');
  var menu = document.getElementById('mobile-menu');
  if (openBtn && menu) {
    var closeBtn = menu.querySelector('.menu-close');
    var setOpen = function (open, restoreFocus) {
      menu.hidden = !open;
      openBtn.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('menu-is-open', open);
      if (open) closeBtn.focus();
      else if (restoreFocus) openBtn.focus();
    };
    openBtn.addEventListener('click', function () { setOpen(true); });
    closeBtn.addEventListener('click', function () { setOpen(false, true); });
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a[href^="#"]')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') { setOpen(false, true); return; }
      if (e.key === 'Tab') { // keep focus inside the open menu
        var f = menu.querySelectorAll('a[href], button');
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
        else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
      }
    });
    window.matchMedia('(min-width: 768px)').addEventListener('change', function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  // Instagram cards: on touch screens, the first tap shows the caption,
  // a second tap opens the post.
  if (window.matchMedia('(hover: none)').matches) {
    var cards = document.querySelectorAll('.ig');
    cards.forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (card.classList.contains('is-tapped')) return;
        e.preventDefault();
        cards.forEach(function (c) { c.classList.remove('is-tapped'); });
        card.classList.add('is-tapped');
      });
    });
  }
})();

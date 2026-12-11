// Image viewer and active nav highlighting. The page works without this file.
(function () {
  // gentle fade in on scroll
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js');
    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { rootMargin: '0px 0px 15% 0px' });
    reveals.forEach(function (el) { ro.observe(el); });
  }
  var viewer = document.getElementById('viewer');
  var vimg = viewer.querySelector('img');
  document.querySelectorAll('.zoom').forEach(function (btn) {
    btn.addEventListener('click', function () {
      vimg.src = btn.dataset.full;
      vimg.alt = btn.querySelector('img').alt;
      viewer.classList.remove('actual');
      if (viewer.showModal) viewer.showModal(); else window.open(btn.dataset.full, '_blank');
    });
  });
  vimg.addEventListener('click', function () { viewer.classList.toggle('actual'); });
  viewer.querySelector('.close').addEventListener('click', function () { viewer.close(); });
  viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target.classList.contains('stage')) viewer.close(); });

  var links = Array.prototype.slice.call(document.querySelectorAll('.topbar nav a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var i = targets.indexOf(en.target);
      links.forEach(function (a, j) { a.classList.toggle('active', i === j); });
      // keep the active tab visible on phones by scrolling only the nav bar, never the page
      if (links[i]) {
        var nav = links[i].parentNode, l = links[i].offsetLeft, r = l + links[i].offsetWidth;
        if (l < nav.scrollLeft || r > nav.scrollLeft + nav.clientWidth) nav.scrollLeft = l - 16;
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  targets.forEach(function (t) { if (t) io.observe(t); });
})();

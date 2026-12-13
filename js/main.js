/* Saffron Social — light interactions, no libraries */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Hero video: portrait file on phones, landscape on desktop */
  var hero = document.querySelector('.hero__video');
  if (hero) {
    var portrait = window.matchMedia('(max-aspect-ratio: 1/1)').matches;
    if (portrait) hero.poster = hero.dataset.posterMobile;
    hero.src = portrait ? hero.dataset.srcMobile : hero.dataset.srcDesktop;
    var p = hero.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* 2. Header background after scrolling */
  var header = document.getElementById('header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 24); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!('IntersectionObserver' in window)) {
    document.documentElement.classList.add('no-js');
    return;
  }

  /* 3. Reveal on scroll (with a small stagger for siblings) */
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var sibs = el.parentElement ? Array.prototype.filter.call(el.parentElement.children, function (c) { return c.classList.contains('reveal'); }) : [];
      var i = Math.max(0, sibs.indexOf(el));
      el.style.transitionDelay = Math.min(i, 5) * 70 + 'ms';
      el.classList.add('is-in');
      revealIO.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(function (el) { revealIO.observe(el); });

  /* 4. Lazy videos: load when near, play only while visible */
  var vidIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src && v.dataset.src) v.src = v.dataset.src;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  }, { rootMargin: '150px 0px', threshold: 0.15 });
  document.querySelectorAll('video[data-src]').forEach(function (v) { vidIO.observe(v); });

  /* 5. Count-up numbers in the hero */
  function countUp(el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = null, dur = 1400;
    function step(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if (!reduce) {
    setTimeout(function () { document.querySelectorAll('[data-count]').forEach(countUp); }, 600);
  }
})();

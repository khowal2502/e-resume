(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var spine = document.getElementById('spine');

  function countUp(el) {
    var target = +el.dataset.count;
    if (reduce) { el.textContent = target; return; }
    var start = null, dur = 1200;
    el.textContent = '0';
    function tick(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (e) { e.classList.add('in'); });
    if (spine) spine.classList.add('in');
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      entry.target.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(function (e) { io.observe(e); });
  if (spine) io.observe(spine);
})();

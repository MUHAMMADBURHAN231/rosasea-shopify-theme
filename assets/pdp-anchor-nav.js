(function () {
  'use strict';

  var links = document.querySelectorAll('[data-anchor-link]');
  if (!links.length) return;

  var ids = [];
  links.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href && href.charAt(0) === '#') {
      ids.push(href.slice(1));
    }
  });

  if (!ids.length) return;

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setActive(id) {
    links.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === '#' + id) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (!('IntersectionObserver' in window)) {
    setActive(ids[0]);
    return;
  }

  var headerHeight = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--header-group-height') || '60',
    10
  );

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-' + (headerHeight + 80) + 'px 0px -60% 0px',
      threshold: 0
    }
  );

  ids.forEach(function (id) {
    var target = document.getElementById(id);
    if (target) observer.observe(target);
  });

  links.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;

      var target = document.getElementById(href.slice(1));
      if (!target) return;

      e.preventDefault();

      var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
      window.scrollTo({
        top: top,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      setActive(href.slice(1));
    });
  });
})();

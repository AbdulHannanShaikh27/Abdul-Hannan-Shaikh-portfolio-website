/* =============================================
   ANIMATIONS.JS — Abdul Hannan Shaikh Portfolio
   Loader, cursor, particles, scroll reveal, 3D tilt
============================================= */

(function () {
  'use strict';

  /* ── 1. LOADER ──────────────────────────────── */
  function initLoader() {
    const loader = document.getElementById('loader');
    if (!loader) return;

    // Hide loader after progress bar completes (~2s)
    setTimeout(function () {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 2200);
  }

  /* ── 2. CUSTOM CURSOR ───────────────────────── */
  function initCursor() {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    var dot  = document.querySelector('.cursor-dot');
    var ring = document.querySelector('.cursor-ring');
    if (!dot || !ring) return;

    var mx = 0, my = 0;
    var rx = 0, ry = 0;

    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left  = mx + 'px';
      dot.style.top   = my + 'px';
    });

    // Ring lags behind for smooth feel
    (function animateRing() {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
      requestAnimationFrame(animateRing);
    })();

    // Expand ring on interactive elements
    var hoverables = document.querySelectorAll('a, button, .project-card, .cert-card-new, .contact-card, .about-card');
    hoverables.forEach(function (el) {
      el.addEventListener('mouseenter', function () { ring.classList.add('hovered'); });
      el.addEventListener('mouseleave', function () { ring.classList.remove('hovered'); });
    });

    document.addEventListener('mouseleave', function () {
      dot.style.opacity  = '0';
      ring.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      dot.style.opacity  = '1';
      ring.style.opacity = '1';
    });
  }

  /* ── 3. FLOATING PARTICLES ──────────────────── */
  function initParticles() {
    if (window.matchMedia('(max-width: 768px)').matches) return;

    var count = 18;
    var container = document.body;

    for (var i = 0; i < count; i++) {
      (function (i) {
        var p = document.createElement('div');
        p.className = 'particle';
        var size = Math.random() * 3 + 1;
        p.style.cssText = [
          'width:'  + size + 'px',
          'height:' + size + 'px',
          'left:'   + Math.random() * 100 + 'vw',
          'animation-duration:' + (Math.random() * 14 + 10) + 's',
          'animation-delay:'    + (Math.random() * 10) + 's',
          'opacity:' + (Math.random() * 0.5 + 0.15),
        ].join(';');
        container.appendChild(p);
      })(i);
    }
  }

  /* ── 4. SCROLL REVEAL ───────────────────────── */
  function initScrollReveal() {
    // Tag elements to reveal
    var selectors = [
      '.about-card', '.project-card', '.cert-card-new',
      '.contact-card', '.timeline-item', '.stat-item',
      '.section-header', '.linkedin-card', '.cv-cta'
    ];

    selectors.forEach(function (sel, si) {
      document.querySelectorAll(sel).forEach(function (el, i) {
        el.classList.add('reveal');
        el.classList.add('reveal-delay-' + Math.min(i + 1, 4));
      });
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ── 5. 3D CARD TILT ────────────────────────── */
  function initTilt() {
    var cards = document.querySelectorAll('.project-card, .cert-card-new');
    var MAX_TILT = 6;

    cards.forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var cx = rect.width  / 2;
        var cy = rect.height / 2;
        var rotX = ((y - cy) / cy) * -MAX_TILT;
        var rotY = ((x - cx) / cx) *  MAX_TILT;
        card.style.transform = 'perspective(600px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-6px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
        setTimeout(function () { card.style.transition = ''; }, 500);
      });
    });
  }

  /* ── 6. BUTTON RIPPLE ───────────────────────── */
  function initButtonRipple() {
    document.querySelectorAll('.btn, .project-link-primary, .cert-view-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var rect = btn.getBoundingClientRect();
        var ripple = document.createElement('span');
        ripple.className = 'ripple-wave';
        var size = Math.max(rect.width, rect.height) * 2;
        ripple.style.cssText = [
          'width:'  + size + 'px',
          'height:' + size + 'px',
          'left:'   + (e.clientX - rect.left - size / 2) + 'px',
          'top:'    + (e.clientY - rect.top  - size / 2) + 'px',
        ].join(';');
        btn.appendChild(ripple);
        setTimeout(function () { ripple.remove(); }, 700);
      });
    });
  }

  /* ── 7. STAT COUNTER ANIMATION ──────────────── */
  function initCounters() {
    var stats = document.querySelectorAll('.stat-num');
    var observed = false;

    var observer = new IntersectionObserver(function (entries) {
      if (observed) return;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          observed = true;
          stats.forEach(function (el) {
            var text  = el.textContent.trim();
            var match = text.match(/^(\d+)(.*)$/);
            if (!match) return;
            var target = parseInt(match[1]);
            var suffix = match[2];
            var start  = 0;
            var dur    = 1200;
            var step   = 16;
            var inc    = target / (dur / step);
            var timer  = setInterval(function () {
              start += inc;
              if (start >= target) { start = target; clearInterval(timer); }
              el.textContent = Math.floor(start) + suffix;
            }, step);
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.5 });

    var strip = document.querySelector('.stats-strip');
    if (strip) observer.observe(strip);
  }

  /* ── 8. ACTIVE NAV LINK ON SCROLL ──────────── */
  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-links a');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (a) {
            a.style.color = a.getAttribute('href') === '#' + id ? 'var(--gold)' : '';
          });
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ── 9. SMOOTH ANCHOR SCROLL ─────────────────  */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  /* ── 10. TYPING TITLE EFFECT ─────────────────  */
  function initTypingTitle() {
    var el = document.querySelector('.hero-title');
    if (!el) return;
    var full = el.textContent.trim();
    el.textContent = '';
    el.style.borderRight = 'none'; // css handles cursor via ::after

    var i = 0;
    var delay = 2300; // start after loader
    setTimeout(function type() {
      if (i < full.length) {
        el.textContent = full.slice(0, ++i);
        setTimeout(type, 55);
      }
    }, delay);
  }

  /* ── 11. TAB SWITCH WITH RIPPLE ─────────────── */
  var originalSwitchTab = window.switchTab;
  window.switchTab = function (id) {
    if (originalSwitchTab) originalSwitchTab(id);
    // Re-observe newly visible cards
    setTimeout(function () {
      document.querySelectorAll('#tab-' + id + ' .reveal:not(.visible)').forEach(function (el) {
        el.classList.add('visible');
      });
      // Re-tilt new cards
      initTilt();
    }, 50);
  };

  /* ── 12. PARALLAX ORBS ON MOUSE ─────────────── */
  function initParallaxOrbs() {
    if (window.matchMedia('(max-width: 768px)').matches) return;
    var orbs = document.querySelectorAll('.orb');
    document.addEventListener('mousemove', function (e) {
      var xf = (e.clientX / window.innerWidth  - 0.5) * 2;
      var yf = (e.clientY / window.innerHeight - 0.5) * 2;
      orbs.forEach(function (orb, i) {
        var depth = (i + 1) * 10;
        orb.style.transform = 'translate(' + xf * depth + 'px, ' + yf * depth + 'px)';
      });
    });
  }

  /* ── INIT ALL ────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    document.body.style.overflow = 'hidden'; // lock scroll during loader

    initLoader();
    initCursor();
    initParticles();
    initScrollReveal();
    initButtonRipple();
    initCounters();
    initActiveNav();
    initSmoothScroll();
    initTypingTitle();
    initParallaxOrbs();

    // Tilt after a tick so cards exist
    setTimeout(initTilt, 100);
  });

})();

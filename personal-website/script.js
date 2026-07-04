/**
 * Personal Website — Main Script
 */

(function () {
  'use strict';

  /* ==========================================
     DOM References
     ========================================== */
  const header    = document.getElementById('header');
  const menuBtn   = document.getElementById('menu-btn');
  const navLinks  = document.getElementById('nav-links');
  const allNavAnchors = navLinks.querySelectorAll('a');

  /* ==========================================
     Mobile Menu
     ========================================== */

  // Create overlay element
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  overlay.setAttribute('aria-hidden', 'true');
  document.body.appendChild(overlay);

  /**
   * Open the mobile menu
   */
  function openMenu() {
    navLinks.classList.add('open');
    overlay.classList.add('visible');
    overlay.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', '关闭菜单');
    document.body.style.overflow = 'hidden';
    menuBtn.focus();
  }

  /**
   * Close the mobile menu
   */
  function closeMenu() {
    navLinks.classList.remove('open');
    overlay.classList.remove('visible');
    overlay.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', '打开菜单');
    document.body.style.overflow = '';
  }

  /**
   * Toggle menu open/closed
   */
  function toggleMenu() {
    const isOpen = navLinks.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  // Event listeners
  menuBtn.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', closeMenu);

  // Close menu when a nav link is clicked
  allNavAnchors.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  });

  // Close menu on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      menuBtn.focus(); // Return focus to the toggle button
    }
  });

  /* ==========================================
     Header Shadow on Scroll
     ========================================== */
  function updateHeaderShadow() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderShadow, { passive: true });
  // Initial check
  updateHeaderShadow();

  /* ==========================================
     Active Nav Link (Scroll Spy)
     ========================================== */
  var sectionIds = [];
  allNavAnchors.forEach(function (a) {
    var href = a.getAttribute('href');
    if (href && href.startsWith('#')) {
      sectionIds.push(href.slice(1));
    }
  });

  function updateActiveLink() {
    var scrollPos = window.scrollY + 120; // offset for header height

    var currentId = '';
    for (var i = 0; i < sectionIds.length; i++) {
      var section = document.getElementById(sectionIds[i]);
      if (!section) continue;
      var top = section.offsetTop;
      var bottom = top + section.offsetHeight;
      if (scrollPos >= top && scrollPos < bottom) {
        currentId = sectionIds[i];
        break;
      }
    }

    allNavAnchors.forEach(function (a) {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + currentId) {
        a.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });

  /* ==========================================
     Intersection Observer — Scroll Reveal
     ========================================== */

  // Reveal single elements
  var revealEls = document.querySelectorAll(
    '.about-card, .timeline-item, .contact-card, .hero-content'
  );
  revealEls.forEach(function (el) {
    el.classList.add('reveal');
  });

  // Reveal staggered groups
  var staggerContainers = document.querySelectorAll('.skills-grid');
  staggerContainers.forEach(function (el) {
    el.classList.add('reveal-stagger');
  });

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  // Observe all reveal elements
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ==========================================
     Intersection Observer — Skill Bar Animation
     ========================================== */
  var skillFills = document.querySelectorAll('.skill-fill');

  var skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillFills.forEach(function (el) {
    skillObserver.observe(el);
  });

  /* ==========================================
     Smooth Scroll (fallback for older browsers)
     ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return; // Logo / top link
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

})();

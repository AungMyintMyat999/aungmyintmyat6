(() => {
  'use strict';

  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const desktopMedia = window.matchMedia('(min-width: 768px)');
  const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setMenuOpen(isOpen) {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    siteNav.classList.toggle('is-open', isOpen);
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!currentlyOpen);
    });

    // Close mobile menu when a nav link is selected
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (event) => {
      if (navToggle.getAttribute('aria-expanded') !== 'true') return;
      const target = event.target;
      if (target instanceof Node && !siteNav.contains(target) && !navToggle.contains(target)) {
        setMenuOpen(false);
      }
    });

    // Reset menu state when crossing to desktop viewport
    desktopMedia.addEventListener('change', (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    });
  }

  // Smooth anchor scrolling with sticky header offset & reduced-motion support
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      event.preventDefault();
      targetElement.scrollIntoView({
        behavior: reducedMotionMedia.matches ? 'auto' : 'smooth',
        block: 'start',
      });

      if (history.pushState) {
        history.pushState(null, '', targetId);
      }
    });
  });

  // Active navigation link highlighting via IntersectionObserver
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id ? document.querySelector(id) : null;
    })
    .filter((section) => section !== null);

  function setActiveLink(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveLink(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    observedSections.forEach((section) => observer.observe(section));
  }
})();

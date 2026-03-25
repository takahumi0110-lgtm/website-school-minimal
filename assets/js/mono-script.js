/**
 * mono-script.js — アニメーション・インタラクション制御
 * サッカースクール モノクローム・モダン デモサイト
 */

(function () {
  'use strict';

  /* ============================================================
     MOBILE NAV TOGGLE
     ============================================================ */
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks  = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('is-open');
      const isOpen = navLinks.classList.contains('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  /* ============================================================
     ACTIVE NAV LINK
     ============================================================ */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) link.classList.add('active');
  });

  /* ============================================================
     SCROLL REVEAL (Intersection Observer)
     ============================================================ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ============================================================
     NAV SCROLL STYLE
     ============================================================ */
  const siteNav = document.querySelector('.site-nav');
  if (siteNav) {
    const onScroll = () => {
      if (window.scrollY > 10) {
        siteNav.style.boxShadow = '0 2px 0 #111';
      } else {
        siteNav.style.boxShadow = 'none';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ============================================================
     MARQUEE DUPLICATE (seamless loop)
     Each .marquee-track should contain items once;
     we clone the inner content to create seamless loop.
     ============================================================ */
  document.querySelectorAll('.marquee-track').forEach(track => {
    const clone = track.innerHTML;
    track.innerHTML = clone + clone; // duplicate for seamless loop
  });

  /* ============================================================
     HERO: Subtle parallax on scroll
     ============================================================ */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBg.style.transform = `translateY(${y * 0.3}px)`;
    }, { passive: true });
  }

  /* ============================================================
     CONTACT FORM: basic validation UI
     ============================================================ */
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.form-submit');
      const origText = btn.textContent;

      btn.textContent = 'SENDING...';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = 'SENT ✓';
        setTimeout(() => {
          btn.textContent = origText;
          btn.disabled = false;
          contactForm.reset();
        }, 2500);
      }, 1200);
    });

    // Floating label effect (visual only)
    contactForm.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('focus', () => {
        const label = field.previousElementSibling;
        if (label && label.tagName === 'LABEL') {
          label.style.color = 'var(--color-text)';
        }
      });
      field.addEventListener('blur', () => {
        const label = field.previousElementSibling;
        if (label && label.tagName === 'LABEL') {
          label.style.color = '';
        }
      });
    });
  }

  /* ============================================================
     BENTO CELLS: stagger animation on load
     ============================================================ */
  document.querySelectorAll('.bento-cell').forEach((cell, i) => {
    cell.style.transitionDelay = `${i * 0.04}s`;
    // Add reveal class for intersection observer
    cell.classList.add('reveal');
    revealObserver.observe(cell);
  });

  /* ============================================================
     TABLE ROWS: add reveal class
     ============================================================ */
  document.querySelectorAll('.programs-table tbody tr, .news-item').forEach((row, i) => {
    row.classList.add('reveal');
    row.style.transitionDelay = `${i * 0.05}s`;
    revealObserver.observe(row);
  });

  /* ============================================================
     CURSOR: No custom cursor (monochrome = clean system cursor)
     ============================================================ */

})();

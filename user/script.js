/* ============================================================
   SCRIPT.JS — Shared JavaScript
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. HAMBURGER MENU — Mobile Navigation
  // =============================================================

  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    // Toggle menu on hamburger click
    hamburger.addEventListener('click', function() {
      const isOpen = navMenu.classList.contains('open');
      navMenu.classList.toggle('open');
      this.setAttribute('aria-expanded', !isOpen);
      // Change icon
      this.textContent = isOpen ? '☰' : '✕';
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function() {
        navMenu.classList.remove('open');
        hamburger.textContent = '☰';
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        navMenu.classList.remove('open');
        hamburger.textContent = '☰';
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

})();
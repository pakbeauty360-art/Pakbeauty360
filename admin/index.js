/* ============================================================
   ADMIN/INDEX.JS — Admin Dashboard Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // MOBILE MENU TOGGLE
  // =============================================================

  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('adminSidebar');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', function() {
      sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
      if (window.innerWidth <= 992) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      }
    });
  }

  // =============================================================
  // STATS COUNTER ANIMATION
  // =============================================================

  const statValues = document.querySelectorAll('.stat-value');

  if (statValues.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const text = target.textContent;
          const numericMatch = text.match(/[\d,]+/);

          if (numericMatch) {
            const cleanNumber = numericMatch[0].replace(/,/g, '');
            const targetNumber = parseInt(cleanNumber);
            const suffix = text.replace(/[\d,]+/, '');

            if (!isNaN(targetNumber) && targetNumber > 0) {
              let current = 0;
              const increment = Math.ceil(targetNumber / 40);
              const timer = setInterval(() => {
                current += increment;
                if (current >= targetNumber) {
                  current = targetNumber;
                  clearInterval(timer);
                }
                target.textContent = current.toLocaleString() + suffix;
              }, 30);
            }
          }
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.3 });

    statValues.forEach(stat => observer.observe(stat));
  }

})();
/* ============================================================
   BOTTOM-NAV.JS — Bottom Navigation Logic
   ============================================================ */

(function() {
  'use strict';

  const bottomNavItems = document.querySelectorAll('.bottom-nav-item');
  const currentPage = window.location.pathname;

  // Set active state based on current page
  bottomNavItems.forEach(item => {
    const href = item.getAttribute('href');

    // Check if it's a hash link (like #search-section)
    if (href && href.startsWith('#')) {
      // For hash links, check if the element exists on the page
      const targetElement = document.querySelector(href);
      if (targetElement) {
        // It's a valid hash link on the current page
        item.addEventListener('click', function(e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          // Update active state
          bottomNavItems.forEach(i => i.classList.remove('active'));
          this.classList.add('active');
        });
        // Don't mark as active by default for hash links
      }
      return;
    }

    // For regular links, check if the href matches current page
    if (href && currentPage.includes(href)) {
      item.classList.add('active');
    } else {
      // Check if it's the home page
      if (href && href.includes('index.html') && (currentPage.includes('index.html') || currentPage.endsWith('/'))) {
        item.classList.add('active');
      }
    }
  });

  // Handle search link click (smooth scroll to search)
  const searchLink = document.querySelector('.bottom-nav-item[data-page="search"]');
  if (searchLink) {
    searchLink.addEventListener('click', function(e) {
      e.preventDefault();
      const searchSection = document.getElementById('search-section');
      if (searchSection) {
        searchSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Focus on search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
          setTimeout(() => {
            searchInput.focus();
          }, 500);
        }
      }
      // Update active state
      bottomNavItems.forEach(i => i.classList.remove('active'));
      this.classList.add('active');
    });
  }

})();
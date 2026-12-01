/* ============================================================
   NEWSLETTER-POPUP.JS — Newsletter Popup Logic
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DOM ELEMENTS
  // =============================================================

  const overlay = document.getElementById('newsletterOverlay');
  const closeBtn = document.getElementById('newsletterClose');
  const form = document.getElementById('newsletterForm');
  const emailInput = document.getElementById('newsletterEmail');
  const subscribeBtn = document.getElementById('newsletterSubscribe');
  const successMsg = document.getElementById('newsletterSuccess');

  // =============================================================
  // 2. CHECK IF POPUP WAS ALREADY SHOWN (PERMANENT)
  // =============================================================

  const POPUP_KEY = 'pakbeauty360_newsletter_shown';
  const POPUP_TIME_KEY = 'pakbeauty360_newsletter_time';

  function shouldShowPopup() {
    const shown = localStorage.getItem(POPUP_KEY);
    const lastShown = localStorage.getItem(POPUP_TIME_KEY);

    // If never shown, show it
    if (!shown) {
      console.log('🔍 Newsletter: Never shown before, showing popup');
      return true;
    }

    // If shown within the last 1 day, don't show again
    if (lastShown) {
      const daysSince = (Date.now() - parseInt(lastShown)) / (1000 * 60 * 60 * 24);
      if (daysSince < 1) {
        console.log(`🔍 Newsletter: Shown ${Math.round(daysSince * 24)} hours ago, not showing`);
        return false;
      }
    }

    // If shown more than 1 day ago, show again
    console.log('🔍 Newsletter: Shown more than 1 day ago, showing again');
    return true;
  }

  // Mark as permanently shown (only for Subscribe and X button)
  function markPopupShown() {
    localStorage.setItem(POPUP_KEY, 'true');
    localStorage.setItem(POPUP_TIME_KEY, String(Date.now()));
    console.log('🔍 Newsletter: Marked as permanently shown');
  }

  // =============================================================
  // 3. SHOW/HIDE POPUP
  // =============================================================

  function showPopup() {
    console.log('🔍 Newsletter: showPopup() called');
    
    if (!shouldShowPopup()) {
      console.log('🔍 Newsletter: shouldShowPopup() returned false, not showing');
      return;
    }

    if (!overlay) {
      console.error('❌ Newsletter: overlay element not found!');
      return;
    }

    console.log('🔍 Newsletter: Showing popup');
    overlay.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function hidePopup() {
    console.log('🔍 Newsletter: hidePopup() called');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
  }

  // Close popup WITHOUT marking as shown (for overlay click & Escape)
  function hidePopupTemporarily() {
    console.log('🔍 Newsletter: hidePopupTemporarily() called');
    overlay.classList.remove('show');
    document.body.style.overflow = '';
    popupTriggered = false;
    window.addEventListener('scroll', checkScrollForPopup);
    setTimeout(function() {
      checkScrollForPopup();
    }, 300);
  }

  // =============================================================
  // 4. CLOSE EVENTS
  // =============================================================

  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      console.log('🔍 Newsletter: X button clicked');
      markPopupShown();
      hidePopup();
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        console.log('🔍 Newsletter: Clicked outside popup');
        hidePopupTemporarily();
      }
    });
  }

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && overlay.classList.contains('show')) {
      console.log('🔍 Newsletter: Escape key pressed');
      hidePopupTemporarily();
    }
  });

  // =============================================================
  // 5. FORM SUBMISSION — PERMANENT dismiss
  // =============================================================

  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();

      const email = emailInput.value.trim();

      const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !pattern.test(email)) {
        emailInput.classList.add('error');
        if (window.showToast) window.showToast('Please enter a valid email address');
        return;
      }

      emailInput.classList.remove('error');

      subscribeBtn.disabled = true;
      subscribeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

      setTimeout(function() {
        subscribeBtn.disabled = false;
        subscribeBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Subscribe Now';

        form.style.display = 'none';
        successMsg.classList.add('show');

        markPopupShown();

        if (window.showToast) {
          window.showToast('✅ You\'re subscribed! Check your inbox.');
        }

        setTimeout(function() {
          hidePopup();
        }, 4000);

      }, 1500);
    });
  }

  // =============================================================
  // 6. TRIGGER POPUP AT 50% SCROLL
  // =============================================================

  let popupTriggered = false;

  function checkScrollForPopup() {
    if (popupTriggered) {
      return;
    }

    if (!shouldShowPopup()) {
      window.removeEventListener('scroll', checkScrollForPopup);
      return;
    }

    const scrollHeight = document.documentElement.scrollHeight;
    const windowHeight = window.innerHeight;
    const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;

    const scrollPercent = (scrollTop / (scrollHeight - windowHeight)) * 100;

    if (scrollPercent >= 50) {
      console.log('🔍 Newsletter: 50% scroll reached! Triggering popup.');
      popupTriggered = true;
      setTimeout(function() {
        showPopup();
      }, 500);
      window.removeEventListener('scroll', checkScrollForPopup);
    }
  }

  // =============================================================
  // 7. INIT — Add scroll listener on page load
  // =============================================================

  console.log('🔍 Newsletter: Initializing...');

  if (!overlay) {
    console.error('❌ Newsletter: overlay element not found! Check your HTML.');
  } else {
    console.log('✅ Newsletter: overlay element found');
  }

  if (document.readyState === 'complete') {
    window.addEventListener('scroll', checkScrollForPopup);
    setTimeout(function() {
      checkScrollForPopup();
    }, 500);
  } else {
    window.addEventListener('load', function() {
      window.addEventListener('scroll', checkScrollForPopup);
      setTimeout(function() {
        checkScrollForPopup();
      }, 500);
    });
  }

})();
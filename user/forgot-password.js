/* ============================================================
   FORGOT-PASSWORD.JS — Forgot Password Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DOM ELEMENTS
  // =============================================================

  const form = document.getElementById('forgotPasswordForm');
  const emailInput = document.getElementById('forgotEmail');
  const emailError = document.getElementById('emailError');
  const resetBtn = document.getElementById('resetBtn');
  const successMessage = document.getElementById('successMessage');

  // =============================================================
  // 2. REAL-TIME VALIDATION
  // =============================================================

  emailInput.addEventListener('blur', function() {
    validateEmail(this.value);
  });

  emailInput.addEventListener('input', function() {
    if (this.value.length > 0) {
      validateEmail(this.value);
    } else {
      emailError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validateEmail(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value.length === 0) {
      emailError.textContent = 'Email address is required';
      emailError.classList.add('visible');
      emailInput.classList.add('error');
      return false;
    } else if (!pattern.test(value)) {
      emailError.textContent = 'Please enter a valid email address';
      emailError.classList.add('visible');
      emailInput.classList.add('error');
      return false;
    } else {
      emailError.classList.remove('visible');
      emailInput.classList.remove('error');
      return true;
    }
  }

  // =============================================================
  // 3. FORM SUBMISSION
  // =============================================================

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isEmailValid = validateEmail(emailInput.value);

    if (!isEmailValid) {
      emailInput.focus();
      return;
    }

    // Show loading state
    resetBtn.disabled = true;
    resetBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';

    // Simulate API call
    setTimeout(function() {
      resetBtn.disabled = false;
      resetBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Reset Link';

      // Hide form, show success message
      form.style.display = 'none';
      successMessage.style.display = 'block';

      // Show toast
      if (window.showToast) {
        window.showToast('📧 Reset link sent to your email!');
      }

    }, 1800);
  });

})();
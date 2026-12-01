/* ============================================================
   RESET-PASSWORD.JS — Reset Password Interactivity
   ============================================================ */

(function() {
  'use strict';

  // =============================================================
  // 1. DOM ELEMENTS
  // =============================================================

  const form = document.getElementById('resetPasswordForm');
  const emailInput = document.getElementById('resetEmail');
  const passwordInput = document.getElementById('resetPassword');
  const confirmPasswordInput = document.getElementById('resetConfirmPassword');
  const emailError = document.getElementById('resetEmailError');
  const passwordError = document.getElementById('resetPasswordError');
  const confirmError = document.getElementById('resetConfirmError');
  const resetSubmitBtn = document.getElementById('resetSubmitBtn');
  const successMessage = document.getElementById('resetSuccessMessage');

  // Password strength
  const strengthBars = document.querySelectorAll('.strength-bar');
  const strengthLabel = document.getElementById('strengthLabel');

  // Toggle buttons
  const toggleButtons = document.querySelectorAll('.toggle-password');

  // =============================================================
  // 2. TOGGLE PASSWORD VISIBILITY
  // =============================================================

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const input = this.closest('.password-wrapper').querySelector('input');
      if (input) {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        this.querySelector('i').classList.toggle('fa-eye');
        this.querySelector('i').classList.toggle('fa-eye-slash');
        this.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
      }
    });
  });

  // =============================================================
  // 3. REAL-TIME VALIDATION
  // =============================================================

  // Email (pre-filled, disabled)
  // Just validate on load

  // Password with strength
  passwordInput.addEventListener('input', function() {
    validatePassword(this.value);
    updatePasswordStrength(this.value);
  });

  passwordInput.addEventListener('blur', function() {
    if (this.value.length > 0) {
      validatePassword(this.value);
    } else {
      passwordError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validatePassword(value) {
    if (value.length === 0) {
      passwordError.textContent = 'Password is required';
      passwordError.classList.add('visible');
      passwordInput.classList.add('error');
      return false;
    } else if (value.length < 8) {
      passwordError.textContent = 'Password must be at least 8 characters';
      passwordError.classList.add('visible');
      passwordInput.classList.add('error');
      return false;
    } else {
      passwordError.classList.remove('visible');
      passwordInput.classList.remove('error');
      return true;
    }
  }

  // Password Strength Indicator
  function updatePasswordStrength(value) {
    let score = 0;
    let label = 'Weak';

    if (value.length === 0) {
      strengthBars.forEach(bar => bar.classList.remove('active', 'medium', 'strong'));
      strengthLabel.textContent = 'Weak';
      return;
    }

    if (value.length >= 8) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/\d/.test(value)) score++;
    if (/[^a-zA-Z0-9]/.test(value)) score++;

    strengthBars.forEach((bar, index) => {
      bar.classList.remove('active', 'medium', 'strong');
      if (index < score) {
        bar.classList.add('active');
        if (score >= 3) bar.classList.add('strong');
        else if (score >= 2) bar.classList.add('medium');
      }
    });

    if (score >= 3) label = 'Strong';
    else if (score >= 2) label = 'Medium';
    else label = 'Weak';

    strengthLabel.textContent = label;
  }

  // Confirm Password
  confirmPasswordInput.addEventListener('input', function() {
    if (this.value.length > 0 && passwordInput.value.length > 0) {
      validateConfirm(this.value);
    } else {
      confirmError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  confirmPasswordInput.addEventListener('blur', function() {
    if (this.value.length > 0) {
      validateConfirm(this.value);
    } else {
      confirmError.classList.remove('visible');
      this.classList.remove('error');
    }
  });

  function validateConfirm(value) {
    if (value !== passwordInput.value) {
      confirmError.textContent = 'Passwords do not match';
      confirmError.classList.add('visible');
      confirmPasswordInput.classList.add('error');
      return false;
    } else {
      confirmError.classList.remove('visible');
      confirmPasswordInput.classList.remove('error');
      return true;
    }
  }

  // =============================================================
  // 4. FORM SUBMISSION
  // =============================================================

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const isPasswordValid = validatePassword(passwordInput.value);
    const isConfirmValid = validateConfirm(confirmPasswordInput.value);

    if (!isPasswordValid || !isConfirmValid) {
      if (!isPasswordValid) passwordInput.focus();
      else if (!isConfirmValid) confirmPasswordInput.focus();
      return;
    }

    // Show loading state
    resetSubmitBtn.disabled = true;
    resetSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Resetting...';

    // Simulate API call
    setTimeout(function() {
      resetSubmitBtn.disabled = false;
      resetSubmitBtn.innerHTML = '<i class="fas fa-save"></i> Reset Password';

      // Hide form, show success message
      form.style.display = 'none';
      successMessage.style.display = 'block';

      // Show toast
      if (window.showToast) {
        window.showToast('✅ Password reset successfully!');
      }

    }, 2000);
  });

})();